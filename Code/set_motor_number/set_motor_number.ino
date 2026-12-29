const int PIN_RX = 16, PIN_TX = 17;
const byte REG_ID = 5, REG_LOCK = 55;

void writeByte(byte id, byte reg, byte value) {
  byte p[8] = {0xFF, 0xFF, id, 4, 3, reg, value, 0};
  p[7] = ~(id + 4 + 3 + reg + value);
  Serial2.write(p, 8);
  Serial2.flush();
  delay(20);
}

bool ping(byte id) {
  while (Serial2.available()) Serial2.read();
  byte p[6] = {0xFF, 0xFF, id, 2, 1, (byte)~(id + 2 + 1)};
  Serial2.write(p, 6);
  Serial2.flush();
  byte a[6];
  Serial2.setTimeout(10);
  return Serial2.readBytes(a, 6) == 6 && a[0] == 0xFF && a[1] == 0xFF && a[2] == id;
}

int findMotor() {
  int found = -1;
  for (int id = 0; id < 254; id++)
    if (ping(id)) {
      if (found >= 0) return -2;
      found = id;
    }
  return found;
}

void setup() {
  Serial.begin(115200);
  Serial2.begin(1000000, SERIAL_8N1, PIN_RX, PIN_TX);
  Serial.println("Connect only ONE motor, then type its new number (1 to 12)");
}

void loop() {
  if (!Serial.available()) return;
  Serial.setTimeout(50);
  int number = Serial.parseInt();
  while (Serial.available()) Serial.read();
  if (number < 1 || number > 12) return;
  int old = findMotor();
  if (old == -1) { Serial.println("No motor found"); return; }
  if (old == -2) { Serial.println("More than one motor is connected"); return; }
  writeByte(old, REG_LOCK, 0);
  writeByte(old, REG_ID, number);
  writeByte(number, REG_LOCK, 1);
  Serial.print("Old number "); Serial.print(old);
  Serial.println(ping(number) ? ", new number " + String(number) + " saved" : ", the new number did not work");
}
