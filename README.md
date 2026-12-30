# TWO HANDS

two robot arms on one table stand, with human like hands. every hand has 5 fingers. i move my own hands in front of a webcam and the arms copy them, and there are also buttons for tasks like holding a cup or folding a cloth

each arm has 5 joints and each hand has 6 small motors, so its 24 motors in total. the laptop finds my hands in the webcam picture and changes them into angles, and an esp32 moves the motors

everything is here, the cad, the stl files, the code, the website, the wiring diagram and a parts list with links.

nothing is printed or built yet. the tasks are only shown on the cad model and on the drawing in the website, and the code has only run on the laptop with a pretend robot. so some things will probably change on the real one.

![folding a cloth](cover.png)
![the full model](images/32-model.png)
![from one hand to the other](images/52-bottle.png)

## Features

- two arms with 5 joints each, on one stand
- two hands with 5 fingers, one motor for each finger and one more to swing the thumb
- strings close the fingers and elastic opens them
- a normal usb webcam follows both hands, no gloves or sensors
- 6 tasks with one button each
- record a movement and play it again
- plain website which also draws the arms, so it works without the robot
- all the joints start and stop together, not faster than 60 degrees per second
- the angles have limits in the website and again in the esp32
- if the laptop stops sending, the arms stop where they are
- emergency stop button cuts the power of all 24 motors
- 26 different printed parts, 59 pieces total

## What It Can Do

| task | time |
|------|-----:|
| hold a cup | 13 s |
| fold a cloth | 18 s |
| pour from a cup | 23 s |
| lift a box with both hands | 16 s |
| give a bottle to the other hand | 26 s |
| count to five | 15 s |

these times are from the simulation. for the tasks the things have to be kept at the same place every time, bcz the webcam only sees my hands and not the cup.

![pouring from a cup](images/50-pouring.png)
![lifting a box](images/51-box.png)

## BOM Bill of Materials

### Main Parts

| component | quantity | purpose | purchase link | price |
|-----------|:--------:|---------|:-------------:|------:|
| STS3215 C018 servo 12V 30kg | 12 | moves the arms, 6 in each arm | [buy here](https://mgsl.in/products/feetech-sts3215) | $309.98 ($25.83 each) |
| MG90S servo 180 degree | 12 | moves the fingers, 6 in each hand | [buy here](https://robocraze.com/products/mg90s-servo-motor) | $20.54 ($1.71 each) |
| ESP32 DevKit 30 pin | 1 | controls all 24 motors | [buy here](https://quartzcomponents.com/products/esp32-30-pin-development-board-with-wi-fi-and-bluetooth) | $4.04 |
| Serial bus servo adapter | 1 | connects the big motors to the esp32 | [buy here](https://hubtronics.in/bus-servo-adapter-a) | $4.83 |
| PCA9685 16 channel servo board | 2 | one for each hand | [buy here](https://quartzcomponents.com/products/16-channel-12-bit-pwm-servo-driver-i2c-interface-pca9685-for-arduino-raspberry-pi) | $5.13 ($2.56 each) |
| XL4016 step down converter with display | 2 | makes 5.2V for each hand | [buy here](https://quartzcomponents.com/products/xh-m404-xl4016-dc-dc-converter-with-display) | $4.74 ($2.37 each) |
| 12V 20A power supply | 1 | power for everything except the esp32 | [buy here](https://hubtronics.in/12v-240w-smps) | $8.22 |
| USB webcam Logitech C270 | 1 | sees my hands | [buy here](https://www.amazon.in/dp/B008QS9J6Y) | $21.48 |
| 12 way fuse box with minus bar | 1 | one fuse for every pair of motors | [buy here](https://www.amazon.in/dp/B083Q8DRJB) | $48.70 |
| 12V 40A car relay 4 pin with socket | 1 | switches the 12V | [buy here](https://www.amazon.in/dp/B0CC27L8H9) | not checked |
| Emergency stop button | 1 | cuts the power of all the motors | [buy here](https://robocraze.com/products/lay37-emergency-stop-push-button-switch-440v) | $1.13 |

the 24 motors alone are $330.52.

estimated cost of all the parts with a price: $486.25

thats more than the $400 i wanted to spend. the fuse box is a big part of it, a cheaper one without the minus bar and with a separate minus bar will also work.

all the parts and links are in [bom.csv](bom.csv).

the prices are from december 2026, changed from rupees at 1 USD = 92.87 INR, so they are not exact. the amazon prices are from search results and i didnt check them on the page. the relay, the aluminium tube, the M5 bolts and the M6 screws have no price in it, and delivery and the laptop are also not in the total.

check the motor before buying. it has to be the C018 one for 12V. the same motor is also sold for 7.4V and it looks the same, but 12V will damage it.

the emergency stop button needs a contact which opens when its pressed, its written as NC.

### Small Parts

| component | quantity | purpose |
|-----------|:--------:|---------|
| blade fuse 5A | 9 | in the fuse box |
| blade fuse 20A with holder | 1 | main fuse |
| glass fuse 1A with holder | 1 | for the relay and the stop button |
| 1N4007 diode | 1 | across the relay coil |
| capacitor 1000uF 25V | 2 | one for each hand |
| power socket with switch and fuse | 1 | 230V side |
| 3 pin power cord | 1 | 230V side |
| servo extension cable 30 cm | 12 | from the finger motors to their boards |
| 14AWG and 20AWG wire | about 2 m and 8 m of each colour | 12V and 5V |
| micro usb cable | 1 | esp32 to laptop |
| aluminium square tube 40x40x2, 430 mm long | 1 | holds both arms |
| steel rod 2 mm | 28 pins | finger joints |
| fishing line 0.4 mm | as required | closes the fingers |
| elastic cord 1 mm | as required | opens the fingers |
| PLA filament | 2 kg | printed parts |

all the printed parts are 1439 cubic cm, so around 1.8 kg if they are printed solid. with less infill it will be less.

### Screws

| size | quantity | where |
|------|:--------:|-------|
| M2 x 6 | 20 | cases of the big motors |
| M2 x 10 | 10 | back covers of the palms |
| M3 x 8 | 64 | horns of the big motors |
| M3 x 12 | 8 | hand to forearm and palm to motor plate |
| M5 x 60 with nut | 6 | through the aluminium tube |
| M6 | 4 | stand to the table, length depends on the table |

the screws are not in the cad. i counted them from the holes in the parts and the lengths are a guess, so try one of each before buying all. a M3 screw which is too long can touch the inside of the motor. the 4 holes between the palm and the motor plate are 2.9 mm, so they have to be opened a little for M3.

## Circuit Diagram

### Main Connections

![wiring diagram](Circuit/Two-Hands-wiring.png)

the cirkit designer file and all the tables are in [WIRING.md](Circuit/WIRING.md).

### Power

| part | power |
|------|-------|
| 12 big motors | 12V through the fuse box, 2 motors on each fuse |
| 12 finger motors | 5.2V, one converter for each hand |
| servo adapter | 12V from the fuse box |
| esp32 | usb cable from the laptop |

with the big motors at rated load and both hands gripping its 15.2 A from the 20 A supply. if everything gets stuck at the same time its 36.8 A and the supply will switch off.

### ESP32

| ESP32 pin | goes to |
|-----------|---------|
| RX2 (GPIO 16) | RX on the servo adapter |
| TX2 (GPIO 17) | TX on the servo adapter |
| D21 | SDA on both PCA9685 boards |
| D22 | SCL on both PCA9685 boards |
| 3V3 | VCC on both PCA9685 boards |
| GND | GND on the adapter and both boards |

### Motor Numbers

| joint | right arm | left arm |
|-------|:---------:|:--------:|
| shoulder turn | 1 | 7 |
| shoulder lift | 2 and 3 | 8 and 9 |
| upper arm turn | 4 | 10 |
| elbow | 5 | 11 |
| forearm turn | 6 | 12 |

the 230V side is dangerous, someone who knows it should check it before the first power on. also hold the arms when pressing the emergency stop, they drop bcz the motors lose power.

## How to Build This

i didnt do these steps yet, this is the order i will follow.

step 1 print one finger first with the `finger-` files and the test base. check that the joints move freely and the string closes it.

step 2 print the rest. the number at the end of each stl name is how many to print.

step 3 cut the aluminium tube to 430 mm and drill the 5.5 mm holes, the positions are in the cad file.

step 4 give every big motor its number with `set_motor_number`, only one motor connected at a time. all the new ones have the same number.

step 5 build the hands. put the pins, then the strings and the elastic, then the finger motors on the motor plates.

step 6 build the arms on the tube and screw the stand to the table.

step 7 set both converters to 5.2V before connecting any finger motor.

step 8 do the wiring from the diagram and check with a multimeter that no red wire is connected to a black one.

step 9 upload `two_hands_esp32` to the esp32.

step 10 hold the arms, press Motors on and try one small movement. if a joint goes the wrong way change its last number in `MOTORS` in `motion.h` from 1 to -1. motors 2 and 3 lift together and so do 8 and 9, so these pairs always need opposite signs.

## How to Use

1. start the page on the laptop

```bash
cd Code/website && python3 -m http.server 8000
```

2. open `http://localhost:8000` in chrome, it needs internet for finding the hands
3. press Start camera and allow the webcam
4. tick Arms follow my hands, or press one of the task buttons
5. for the real robot connect the esp32 by usb, press Connect robot and then Motors on
6. Stop moving stops the arms and they stay where they are

the webcam stands at the table edge in front of me and looks at my hands. from the side one hand hides the other.

without the robot everything still works on the drawing. more is in [HOW-TO-RUN.md](Code/HOW-TO-RUN.md).

![the website](images/46-website.png)

## Code

| file | where | work |
|------|-------|------|
| `Code/two_hands_esp32/two_hands_esp32.ino` | ESP32 | talks to the laptop and the motors |
| `Code/two_hands_esp32/motion.h` | ESP32 | limits, speed and motor directions |
| `Code/set_motor_number/set_motor_number.ino` | ESP32 | gives a number to each big motor |
| `Code/website/index.html` | laptop | the page |
| `Code/website/hands.js` | laptop | finds my hands and fingers |
| `Code/website/arm.js` | laptop | changes a hand position into 5 angles |
| `Code/website/tasks.js` | laptop | the 6 tasks |
| `Code/website/robot.js` | laptop | usb connection |
| `Code/website/main.js` | laptop | buttons and everything together |

the esp32 code needs no extra library.

### Commands

the esp32 takes these at 115200 baud

| command | work |
|---------|------|
| `ON` | reads where the arms are and switches the motors on |
| `OFF` | switches the big motors off, the arms drop |
| `M` and 22 numbers | 10 arm angles and 12 fingers from 0 to 100 percent |

### Limits of the Joints

| joint | from | to |
|-------|-----:|---:|
| shoulder turn | -100 | 100 |
| shoulder lift | -25 | 100 |
| upper arm turn | -90 | 90 |
| elbow | -115 | 115 |
| forearm turn | -170 | 170 |

these are in degrees.

## CAD Models

the cad is made in fusion. the big motors and the small motors are real step models from grabcad so the holes match them.

- `CAD/Two-Hands-robot.f3d` the fusion file of both arms and hands
- `CAD/Two-Hands-robot.step` the same for other cad software
- `CAD/Two-Hands-finger.f3d` the first test finger
- `CAD/STL/` all the printable parts
- `CAD/old-hand/` the first hand, its not used now

![one arm with the hand](images/18-arm-and-hand.png)

## Working Principle

```text
         MY HANDS
            |
          WEBCAM
            |
           USB
            |
     LAPTOP (website)
 (finds the hands, makes angles)
            |
           USB
            |
          ESP32
     (limits and speed)
            |
     +------+--------+
     |               |
SERVO ADAPTER   2 x PCA9685
     |               |
12 BIG MOTORS   12 FINGER MOTORS
     |               |
  2 ARMS          2 HANDS
```

the webcam is connected to the laptop and not to the esp32. the esp32 is too small for finding hands in a picture, so it only gets the 22 numbers.

the esp32 moves every joint a little every 20 ms. if there is no new line for half a second it stops the arms and holds them there.

## Known Issues

1. nothing is built yet, so the strength, the speed and the motor directions are not tested
2. one arm can hold only 150 g when its straight out, a full mug is too heavy
3. there is no wrist joint, so the hand cant point straight down and the palm cant lie flat. it cant open a bottle cap or wipe a table
4. a cloth which is fully flat on the table cant be picked up, and it can be 22 cm wide at most
5. one webcam only guesses how far the hand is, so front and back is less exact
6. the robot doesnt see the cup or the cloth, they have to be at the right place
7. the fingers have no sensors, so it doesnt know if it is holding something
8. the page has to stay in front, in a hidden tab the browser slows it down and the arms stop
9. the arms drop when the power is cut
10. the boards and the power supply have no place in the cad yet

## Final Result

right now its the full cad model, the wiring, the code and a website where the arms can be moved on the screen with my hands.

next would be printing one finger and one arm. one arm needs only half of the motors and it can still do the cup, the pouring and the counting.

how it was made is in [JOURNAL.md](JOURNAL.md).
