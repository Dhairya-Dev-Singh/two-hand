#include <Wire.h>
#include "motion.h"

const int PIN_RX = 16, PIN_TX = 17, PIN_SDA = 21, PIN_SCL = 22;
const byte RIGHT_BOARD = 0x41, LEFT_BOARD = 0x40;
const byte REG_TORQUE = 40, REG_GOAL = 42, REG_TORQUE_LIMIT = 48, REG_POSITION = 56;
const int TORQUE_LIMIT = 500;
const unsigned long STEP_TIME = 20;

Robot robot;
String line;
unsigned long lastStep = 0;

void sendPacket(byte id, byte command, const byte *data, byte n) {
  byte sum = id + n + 2 + command;
  byte head[5] = {0xFF, 0xFF, id, (byte)(n + 2), command};
  Serial2.write(head, 5);
  for (byte i = 0; i < n; i++) { Serial2.write(data[i]); sum += data[i]; }
  Serial2.write((byte)~sum);
}

void writeAll(byte reg, const int *values, byte size) {
  byte d[2 + 12 * 3];
  byte n = 0;
  d[n++] = reg; d[n++] = size;
  for (int i = 0; i < 12; i++) {
    d[n++] = MOTORS[i].id;
    d[n++] = values[i] & 0xFF;
    if (size == 2) d[n++] = values[i] >> 8;
  }
  sendPacket(0xFE, 0x83, d, n);
}

int readPosition(byte id) {
  while (Serial2.available()) Serial2.read();
  byte ask[2] = {REG_POSITION, 2};
  sendPacket(id, 2, ask, 2);
  Serial2.flush();
  byte a[8];
  if (Serial2.readBytes(a, 8) != 8) return -1;
  if (a[0] != 0xFF || a[1] != 0xFF || a[2] != id || a[4]) return -1;
  if ((byte)~(a[2] + a[3] + a[4] + a[5] + a[6]) != a[7]) return -1;
  return a[5] | a[6] << 8;
}

bool boardWrite(byte board, byte reg, const byte *d, byte n) {
  Wire.beginTransmission(board);
  Wire.write(reg);
  Wire.write(d, n);
  return Wire.endTransmission() == 0;
}

bool startBoard(byte board) {
  byte sleep = 0x10, speed = 121, wake = 0x20;
  if (!boardWrite(board, 0, &sleep, 1)) return false;
  boardWrite(board, 0xFE, &speed, 1);
  boardWrite(board, 0, &wake, 1);
  delay(1);
  return true;
}

void moveArms() {
  int steps[12];
  for (int i = 0; i < 12; i++) steps[i] = motorSteps(MOTORS[i], robot.now[MOTORS[i].joint]);
  writeAll(REG_GOAL, steps, 2);
}

void moveFingers() {
  for (int i = 0; i < FINGERS; i++) {
    int t = fingerTicks(robot.now[ARM_JOINTS + i]);
    byte d[4] = {0, 0, (byte)(t & 0xFF), (byte)(t >> 8)};
    boardWrite(i < 6 ? RIGHT_BOARD : LEFT_BOARD, 6 + 4 * FINGER_SLOT[i % 6], d, 4);
  }
}

void torque(bool on) {
  int v[12];
  for (int i = 0; i < 12; i++) v[i] = on;
  writeAll(REG_TORQUE, v, 1);
}

void sayPosition() {
  Serial.print("ok on");
  for (int i = 0; i < ARM_JOINTS; i++) { Serial.print(' '); Serial.print(robot.now[i], 1); }
  Serial.println();
}

void turnOn() {
  if (robot.on) { sayPosition(); return; }
  for (int i = 0; i < 12; i++) {
    int p = readPosition(MOTORS[i].id);
    if (p < 0) { Serial.printf("error motor %d is not answering\n", MOTORS[i].id); return; }
    float degrees = motorDegrees(MOTORS[i], p);
    int j = MOTORS[i].joint;
    if (degrees < LOWEST[j] - 5 || degrees > HIGHEST[j] + 5) { Serial.printf("error motor %d is outside its limit\n", MOTORS[i].id); return; }
    if (i && MOTORS[i - 1].joint == j && fabsf(robot.now[j] - degrees) > 5) { Serial.printf("error motors %d and %d do not agree\n", MOTORS[i - 1].id, MOTORS[i].id); return; }
    robot.now[j] = degrees;
  }
  if (!startBoard(RIGHT_BOARD)) { Serial.println("error right hand board is not answering"); return; }
  if (!startBoard(LEFT_BOARD)) { Serial.println("error left hand board is not answering"); return; }
  for (int i = 0; i < VALUES; i++) robot.goal[i] = robot.now[i];
  int limit[12];
  for (int i = 0; i < 12; i++) limit[i] = TORQUE_LIMIT;
  writeAll(REG_TORQUE_LIMIT, limit, 2);
  moveArms();
  torque(true);
  robot.on = true;
  sayPosition();
}

void turnOff() {
  robot.on = false;
  torque(false);
  Serial.println("ok off");
}

void handle(const String &s) {
  if (s == "ON") turnOn();
  else if (s == "OFF") turnOff();
  else if (s.startsWith("M ")) {
    if (!robot.on) Serial.println("error motors are off");
    else if (!readMove(s.c_str() + 2, robot, millis())) Serial.println("error bad line");
  }
  else if (s.length()) Serial.println("error unknown command");
}

void setup() {
  Serial.setRxBufferSize(1024);
  Serial.begin(115200);
  Serial2.begin(1000000, SERIAL_8N1, PIN_RX, PIN_TX);
  Serial2.setTimeout(10);
  Wire.begin(PIN_SDA, PIN_SCL, 400000);
  torque(false);
  Serial.println("ready");
}

void loop() {
  while (Serial.available()) {
    char c = Serial.read();
    if (c == '\n') { line.trim(); handle(line); line = ""; }
    else if (line.length() < 250) line += c;
  }
  if (robot.on && millis() - lastStep >= STEP_TIME) {
    lastStep = millis();
    step(robot, lastStep, STEP_TIME / 1000.0f);
    moveArms();
    moveFingers();
  }
}
