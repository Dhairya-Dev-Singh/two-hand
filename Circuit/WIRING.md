# wiring

`Two-Hands-wiring.png` is the picture. `Two-Hands-wiring.ckt` is the same diagram for cirkit designer (File, Import, Import Local Cirkit File, Open As New File)

all the parts in it are from the cirkit library. the positions and the wires were placed with a script and then opened in cirkit, and the picture is taken from there. the names of the parts there can be a bit different, so follow the names printed on the real part

## power

| what | current |
| --- | --- |
| 12 big motors at rated load, 12 V | 10.8 A |
| both hands gripping, taken from 12 V | 4.4 A |
| together | 15.2 A of 20 A |
| everything stuck at the same time | 36.8 A, the supply will switch off |

## fuse box, 12 slots, 9 used, 5 A in every used slot

| slot | goes to |
| --- | --- |
| R1 | motor 1 and 2 |
| R2 | motor 3 and 4 |
| R3 | motor 5 and 6 |
| L1 | motor 7 and 8 |
| L2 | motor 9 and 10 |
| L3 | motor 11 and 12 |
| RH | right hand converter |
| LH | left hand converter |
| AD | servo adapter |

the colours of the fuses in the picture mean nothing, all are 5 A

## motor numbers

| joint | right arm | left arm |
| --- | --- | --- |
| shoulder turn | 1 | 7 |
| shoulder lift 1 | 2 | 8 |
| shoulder lift 2 | 3 | 9 |
| upper arm turn | 4 | 10 |
| elbow | 5 | 11 |
| forearm turn | 6 | 12 |

## ESP32

| ESP32 pin | goes to |
| --- | --- |
| RX2 (16) | RX on the servo adapter |
| TX2 (17) | TX on the servo adapter |
| D21 | SDA on both PCA9685 boards |
| D22 | SCL on both PCA9685 boards |
| 3V3 | VCC on both PCA9685 boards |
| GND | GND on the adapter and both boards |

the adapter is wired RX to RX and TX to TX, and its jumper is on A

## PCA9685 slots, same on both hands

0 thumb, 3 thumb swing, 6 index, 9 middle, 12 ring, 15 little. left board is 0x40, right board is 0x41

## before the first power on

- set both converters to 5.2 V with no motor connected
- check with a multimeter that no red wire is connected to a black one
- in each arm the red wire is cut after the 2nd and the 4th motor
- give each big motor its number one by one, new ones all have the same number
- let someone who knows 230 V check the plug side
- hold the arms when pushing the emergency stop, they drop

## prices found

power supply 763, two converters 446, two PCA9685 456, servo adapter 484. thats 2149 rupees or $23. the fuse box, fuses, relay, button, capacitors and wires are not in this
