#pragma once
#include <math.h>
#include <stdlib.h>
#include <string.h>

const int ARM_JOINTS = 10, FINGERS = 12, VALUES = 22;

const float LOWEST[ARM_JOINTS]  = {-100, -25, -90, -115, -170, -100, -25, -90, -115, -170};
const float HIGHEST[ARM_JOINTS] = { 100, 100,  90,  115,  170,  100, 100,  90,  115,  170};
const float ARM_SPEED = 60, FINGER_SPEED = 200;
const unsigned long WAIT_LIMIT = 500;

struct Motor { int id, joint, direction; };
const Motor MOTORS[12] = {
  {1, 0,  1}, {2, 1, -1}, {3, 1,  1}, {4, 2,  1}, {5, 3, -1}, {6, 4, -1},
  {7, 5, -1}, {8, 6, -1}, {9, 6,  1}, {10, 7, -1}, {11, 8, 1}, {12, 9, 1}
};
const float MOST_CLOSED[6] = {100, 100, 100, 100, 100, 94};
const int FINGER_SLOT[6] = {0, 3, 6, 9, 12, 15};

struct Robot {
  float now[VALUES] = {0}, goal[VALUES] = {0};
  bool on = false;
  unsigned long heard = 0;
};

inline float inside(float v, float a, float b) { return v < a ? a : v > b ? b : v; }

inline int motorSteps(const Motor &m, float degrees) {
  return 2048 + (int)lroundf(m.direction * degrees * 4096.0f / 360.0f);
}

inline float motorDegrees(const Motor &m, int steps) {
  return m.direction * (steps - 2048) * 360.0f / 4096.0f;
}

inline int fingerTicks(float percent) {
  float us = 500 + inside(percent, 0, 100) * 19;
  return (int)lroundf(us * 4096 / 20000);
}

inline bool readMove(const char *s, Robot &r, unsigned long time) {
  float v[VALUES];
  for (int i = 0; i < VALUES; i++) {
    char *end;
    v[i] = strtof(s, &end);
    if (end == s || !isfinite(v[i])) return false;
    s = end;
    while (*s == ' ') s++;
  }
  if (*s) return false;
  for (int i = 0; i < VALUES; i++)
    r.goal[i] = i < ARM_JOINTS ? inside(v[i], LOWEST[i], HIGHEST[i]) : inside(v[i], 0, MOST_CLOSED[(i - ARM_JOINTS) % 6]);
  r.heard = time;
  return true;
}

inline void step(Robot &r, unsigned long time, float seconds) {
  if (!r.on) return;
  if (time - r.heard > WAIT_LIMIT) {
    for (int i = 0; i < VALUES; i++) r.goal[i] = r.now[i];
    return;
  }
  for (int arm = 0; arm < 2; arm++) {
    float far = 0;
    for (int i = arm * 5; i < arm * 5 + 5; i++) far = fmaxf(far, fabsf(r.goal[i] - r.now[i]));
    float part = far > ARM_SPEED * seconds ? ARM_SPEED * seconds / far : 1;
    for (int i = arm * 5; i < arm * 5 + 5; i++) r.now[i] += (r.goal[i] - r.now[i]) * part;
  }
  for (int i = ARM_JOINTS; i < VALUES; i++)
    r.now[i] += inside(r.goal[i] - r.now[i], -FINGER_SPEED * seconds, FINGER_SPEED * seconds);
}
