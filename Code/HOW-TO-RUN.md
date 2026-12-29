# how to run it

## the website

it has to be opened from the laptop and not by double clicking the file, bcz the browser only gives the webcam to a page from localhost

```bash
cd ~/Desktop/Two-Hands/Code/website && python3 -m http.server 8000
```

then open http://localhost:8000 in chrome. it needs internet, the hand finder is loaded from the web. without the robot everything still works on the drawing of the arms

## the robot

1. `set_motor_number` gives each big motor its number, only one motor connected at a time
2. `two_hands_esp32` goes on the ESP32, no extra library is needed
3. the ESP32 is connected to the laptop by USB. on the page press Connect robot, then Motors on
4. keep the page in front, in a hidden tab the browser slows it down and the arms will stop

if a joint turns the wrong way change its last number in `MOTORS` in `motion.h` from 1 to -1. motors 2 and 3 work on one joint and so do 8 and 9, so these must always have opposite signs

the code compiles and was tested on the laptop with a pretend robot, not on real motors
