---
title: 'two hands'
author: 'dhairyadevsingh1'
description: 'two robot hands fixed on a table which copy my hands to hold cups and fold cloth'
created_at: '2026-12-27'
---

# November 27: the idea
i was just scrolling linkedin and found a video of two robot arms on one stand, putting letters in order on a table. then it hit me, lets make something like this of my own

![screenshot from the linkedin video, two arms with claws](images/01-linkedin-video.png)

![the same video at the end, all the letters are in order](images/01-linkedin-video-2.png)

the arms in the video have claws at the end. a claw can only open and close, so i wanted a hand like structure instead, bcz its more versatile and can hold a lot more things

so the idea is two hands with working fingers, fixed on a table. they should hold cups and fold clothes and do other stuff the same way a human does it. there is no body and no head, only the hands. but if only the hands are fixed on the table then they can close on a cup and cant reach it or lift it, bcz nothing is moving them. so each hand gets an arm behind it with a shoulder, elbow and wrist

a camera will watch my hands and the robot will copy them live

**Total time spent: 1.5 hours**

# November 28: one motor is not enough for the shoulder
the worst position for the arm is when its straight out, then the shoulder has to hold everything. so i calculated that one first. upper arm is 12 cm, forearm is 12 cm and the middle of the hand is 8 cm after that, so 32 cm total. the hand weight is a guess for now, around 190 g with its 6 small motors

only the empty arm already needs 13 kgcm. the motor i want is the sts3215, it says 30 kgcm on it but thats when its stalled, the rated one is only 10. so with one motor the shoulder is overloaded without even holding a cup. so the shoulder gets 2 motors together, that makes it 20 rated. with 200 g in the hand it needs 19.5 so its just enough. the elbow comes to 10.4 with the same 200 g, a little over, so heavy things cant be held straight out for long

![arm straight out, the worst position for the shoulder](images/02-shoulder.png)

**Total time spent: 2.5 hours**

# November 28: how far the hands can reach
next was how far apart the two arms should be. i checked 24, 30 and 36 cm between the shoulders. at 16 cm high the area where both hands can reach is 417 square cm for 24, 345 for 30 and 265 for 36. i took 30 bcz 24 looks too tight for the elbows, but thats only by looking at it, its not checked yet

the bad part is the cloth. the biggest square both hands can hold from the corners is around 20 cm, so its a small towel and not a t shirt. longer arms would fix it but then the shoulder load goes up again

![top view, both hands over a 20 cm cloth](images/03-reach.png)

**Total time spent: 4 hours**

# December 1: choosing the motors
there are two types of motors. the big one is the sts3215 for the arms, 6 in each arm, and it also tells its position back. the small one is the mg90s for the fingers, 6 in each hand. for 12 of each its around $331 and my budget is $400, so the boards, power supply and filament all have to fit in $69. its going to be tight. both models are real ones from grabcad

![sts3215 on the left and mg90s on the right](images/04-motors.png)

**Total time spent: 3 hours**

# December 1: first finger in fusion
the finger is the first real part. 3 segments and a small base to test it alone, 88 mm from the first pin to the tip. every joint is a tongue in a slot with a 2 mm steel pin. a string goes through the bottom hole and pulls the finger closed, and an elastic in the top hole opens it back, so one motor is enough for the whole finger

![first finger with 3 segments and the test base](images/05-finger.png)

**Total time spent: 2.5 hours**

# December 1: bending the finger
then i added the 3 joints in fusion and bent the finger from 0 to 90 degrees in steps of 15, all the joints together. nothing hits anywhere. it should not bend backwards also, bcz the elastic is always pulling it open. so the top side of every joint has a flat stop. at 4 degrees backwards the parts are already pressing into each other so the stop is working

the string was the interesting part. to close all 3 joints fully it has to be pulled 21 mm. i was thinking of a 5 mm radius drum on the motor but in 180 degrees it only pulls 15.7 mm, so the finger will not close fully. with 7 mm radius it pulls 22 mm. but a bigger drum also means less force. its around 0.7 n at the tip when the finger is straight and i took half of it as lost in friction. so light cups only for now

![finger bent 45 degrees at every joint](images/06-finger-bent.png)

**Total time spent: 2 hours**

# December 1: the palm
now the palm. this is the right hand, the left one will be a mirror of it later. the 4 finger motors sit in one row just behind the fingers, so every string goes straight to its drum and does not rub on any corner. the fingers are 19 mm apart and the motor is 12.4 mm wide so they just fit

the motor bodies stick out on the back by around 21 mm. it looks a bit chunky from behind but the palm side stays flat, and thats the side which touches the cup. in the picture the cover is removed so the drums can be seen

![palm from the front without the cover, the 4 round ones are the string drums](images/07-palm.png)

**Total time spent: 3.5 hours**

# December 3: thumb and the real motors
the thumb was harder than the fingers. it needs two movements, one to swing it in front of the palm and one to close it. if the closing motor is in the palm then its string gets pulled every time the thumb swings, so that motor sits on the thumb base itself and moves with it

then the real mg90s models went in, 6 of them, with their horns. the horn is 18 mm long and the drum is only 17 mm wide, so the horn has to be cut to about 6 mm for the drums and 14 mm for the thumb. also the little finger was touching its own stopper after making it shorter, so its tip became 2 mm longer

![right hand from the back with the 6 motors](images/08-hand.png)

**Total time spent: 3 hours**

# December 3: holding a cup, only in cad
all the fingers were bent in steps of 15 degrees and the thumb was also swung in steps of 15 from the side to the front. nothing hits till 75. at 90 the tip of the little finger touches the palm, thats just a closed fist so its fine. but if the thumb and the fingers close fully together then they hit each other, so the code has to close the fingers first and then the thumb. then i put a 63 mm cup in the hand. all 5 fingers go around it and touch it, and the thumb comes from below

the bad news is the weight. i had guessed 190 g for the hand but the plastic alone is 161 cubic cm, thats 200 g if its printed solid. with the motors its around 290 g. so at 290 the shoulder can hold only about 110 g with the arm straight out, not 200. printing it with less infill will help, but it has to be weighed after printing

![right hand around a 63 mm cup](images/09-cup.png)

**Total time spent: 2 hours**

# December 4: changing the shape of the hand
the first hand worked in cad but it did not look like a hand, it was a box with fingers and all the motors on its back. so its made again from the start in a new file. the palm is wide at the fingers and narrow at the wrist, the edges are round and the fingers have different sizes. the hinges and strings are the same as before bcz that part was already working. also the arm is gone now, the project is only the hands

![the new hand with rounded fingers and palm](images/10-new-shape.png)

**Total time spent: 4.5 hours**

# December 4: motors out of the hand
the 5 finger motors are now below the wrist on a flat plate and only the thumb swing motor is still inside the palm. there was going to be a closed cover around them like a real forearm. it got removed bcz open is simpler, 2 less parts to print and everything can be reached

![back of the hand with the open motors](images/11-open-forearm.png)

**Total time spent: 3.5 hours**

# December 4: the cup test again
the bend test passed the first time but it was wrong. the first joint of the index and the ring finger was not moving at all, fusion had pinned those two segments in place by itself. after unpinning them the full test was done again. nothing hits now, but the little finger has to stop at 85 degrees and the thumb at 75, or they go into the palm

then the 63 mm cup, all 4 fingers and the thumb go around it. one problem is left, the hand is standing straight up so the cup is lying on its side. to hold a cup with water the forearm has to be sideways

![the new hand around a 63 mm cup](images/12-new-cup.png)

**Total time spent: 2 hours**

# December 6: the arm is back
the arm was removed when the hand got its new shape, and now its back. hands alone can close on a cup but they cant bring it anywhere, and folding a cloth needs the hands to travel

the new one is closer to the linkedin video from the first day, two arms on one post. only the claws are replaced by hands with 5 fingers. each arm has 5 joints. shoulder turn, shoulder lift, upper arm turn, elbow and forearm turn. there is no wrist joint bcz the finger strings go through the wrist, and bending it would pull all the fingers at the same time

![one arm with 5 joints, without the hand](images/13-arm.png)

**Total time spent: 3.5 hours**

# December 6: two motors in the shoulder
the shoulder lift carries everything, so it has two STS3215 motors next to each other on the same axis. one is rated for 10 kgcm so two of them give 20. below them is the shoulder turn, that motor sits inside the round base and turns the whole arm. so one arm has 6 big motors for 5 joints

![shoulder with the two lift motors](images/14-shoulder.png)

**Total time spent: 2.5 hours**

# December 6: the elbow
the upper arm is 160 mm long and it can turn around itself. that changes the direction in which the elbow bends, so the same elbow can put the hand down on the table or bring it in from the side

the elbow was planned to go 120 degrees both ways. at 120 the fork was cutting into the upper arm, at 118 it was still touching a little, and at 115 it was free. so the limit is 115 now

![the elbow bent by 50 degrees](images/15-elbow.png)

**Total time spent: 2 hours**

# December 7: the motor was thicker than i thought
the arm parts were drawn around the STS3215 with the back of the motor at 14.4 mm from the middle. then i checked it on the real model from grabcad and its 17.9 mm, and the screw heads come out even further, till 20.9. so in cad the motors were going inside the printed parts, and 4 parts had to be corrected. now all the numbers are taken from the model itself. nothing was printed yet, so the mistake only cost time and no plastic

![the STS3215 model from grabcad](images/16-motor-size.png)

**Total time spent: 2.5 hours**

# December 7: fixing the elbow fork
the elbow fork is one of the 4 parts which had to be corrected. with the real motor size its back side had to move out by a few mm and the rest stayed where it was, so the outside has a step now. its visible in the picture

![the elbow fork with the step](images/17-elbow-fork.png)

**Total time spent: 2 hours**

# December 7: how much the arm can lift
with the hand on it its 46 cm from the shoulder to where the fingers start, and then there are the fingers after that. so the weight matters a lot when its straight out

with nothing in the hand the shoulder needs 13.4 kgcm out of 20. with 100 g its 17.8 and with 150 g its exactly 20. the elbow is also at its limit there, 10.1 out of 10. so 150 g is the limit, for a cup with the water in it. a full mug is too heavy for this arm. these are calculated numbers. the weight of the plastic is a guess for now and it has to be checked with a printed arm on a scale

![the full right arm with the hand](images/18-arm-and-hand.png)

**Total time spent: 3 hours**

# December 9: the stand, and why its lower now
both arms are on one 40x40 mm aluminium tube, 43 cm long, and one printed stand holds it in the middle and gets screwed to the table. first the shoulders were 30 cm above the table. but to reach a cup down there the hand had to tilt it by 39 degrees and the water would come out. with the shoulders at 21 cm it was 19 degrees, so the stand got shorter

![the stand and the aluminium tube](images/19-stand.png)

**Total time spent: 1.5 hours**

# December 9: making the left hand
the left hand is a mirror of the right one, but only 4 parts are really different. palm front, palm back, thumb base and motor plate. the left arm uses the same printed parts as the right one, just turned over. when the mirrored parts were brought in they landed in the wrong place and the thumb base was the worst one, that is corrected now. in total its 59 printed pieces from 26 different files

![right and left hand next to each other](images/20-left-hand.png)

**Total time spent: 3 hours**

# December 10: the hands were not moving with the arm
the first cup and cloth tests with the arm passed and they were wrong. the arms were moving but the hands stayed floating in the air at the old place, so ofcourse they never hit anything. i noticed it with a test which has to fail. both arms were turned into each other so the hands must crash, and the result said no contact

the palm was still pinned in place from the old hand file. after unpinning it and joining the palm itself to the forearm the hands went along with the arms. the same crash test then showed the two hands inside each other, like in the picture. every older arm test was done again after this

![the crash test, both hands inside each other](images/21-hands-crash.png)

**Total time spent: 3 hours**

# December 11: lifting a cup standing up
in the last cup test the cup was lying on its side. now the arm can turn the forearm, so the hand comes from the side and the cup stands up. on the table it leans by 14 degrees and after lifting it 12 cm its only 1, so the cup should not be filled to the top. nothing hits in fusion, but cad doesnt know if the plastic fingers will slip on a cup

![right hand holding the cup upright](images/22-cup-lift.png)

**Total time spent: 2 hours**

# December 11: folding a cloth, the start
for folding both hands hold the two corners of one side of the cloth, between the thumb and the index finger, and carry that side over to the other side. the first try had a good position for every step, but between two steps one joint was jumping by up to 111 degrees. thats useless on a real arm. so now the biggest change is 15 degrees

one problem is not solved. the fingers are thick, so the pinch is 3 cm above the table and the hands cant pick up a cloth which is lying completely flat

![both hands at the edge of the cloth](images/23-cloth-start.png)

**Total time spent: 1.5 hours**

# December 11: folding a cloth, going over
the fold is made of 17 steps, the hands go up, over the middle and down on the other side. it works for a cloth of 22 cm, folded one time. with 26 cm the hands were already missing the position by some mm. all 17 steps were checked and nothing hits, only at the last step one finger goes 1 mm into the table so the end has to be a little higher. the cloth in the picture is only two flat sheets, a real one will hang and move

![the fold at the middle step](images/24-cloth-half.png)

**Total time spent: 2 hours**

# December 13: what needs power
before choosing a power supply i made a list of everything that takes current. its 12 big motors on 12 V, 12 small motors on 5 V and the ESP32

one STS3215 takes 0.9 A at its rated load and 2.7 A when its stuck, so 12 of them are 10.8 A normally and 32.4 A if all get stuck together. the MG90S takes around 0.75 A when stuck. that number is important here, bcz a finger holding a cup is always pushing against it. so for the hands i count 9 A for all 12

![list of what needs power](images/25-power-sheet.png)

**Total time spent: 2 hours**

# December 13: choosing the power supply
its one 12 V 20 A supply, the metal box type, 240 W. it was 647 rupees plus tax on one site, so around 8 dollars. the big motors at rated load and both hands gripping need 15.2 A from it. so there is almost 5 A left over. if all 24 motors get stuck at the same time it would be 36.8 A and the supply cant give that, it will just switch off. a supply for that case would be much bigger and it should never happen, so the code has to limit the force of the motors

after the supply there is a 20 A fuse and then a fuse box with 12 slots. 9 of them are used, 5 A in each one. the 230 V side needs earth, a cover and a proper plug with a switch. thats the dangerous part of this project

![socket, power supply, main fuse and relay](images/26-power-supply.png)

**Total time spent: 2.5 hours**

# December 14: separate 5 V for each hand
the small motors cant take 12 V so there is a buck converter in between. i took the XL4016 module bcz it can give 8 A all the time, the small common ones like the LM2596 are only for 3 A. each hand has its own one, bcz a hand needs 4.5 A when all 6 motors are stuck and both together would be too much for one module. its set to 5.2 V and not 5, around 0.15 V is lost in the wire till the hand

![the two converters, one for each hand](images/27-five-volt.png)

**Total time spent: 2 hours**

# December 14: wiring the 12 big motors
the STS3215 motors are connected one after the other, and all 12 share one data wire. a small bus servo adapter board sits between them and the ESP32. each motor gets its own number, 1 to 6 for the right arm and 7 to 12 for the left

the data can go through all the motors but the power should not. 6 motors in a row means 5.4 A through the first thin cable, and i couldnt find how much its plug can take. so in each arm the red wire is cut after motor 2 and after motor 4, and each pair gets 12 V from its own fuse. now one thin cable carries only 0.9 A for the next motor. the black wire and the data wire are not cut

![ESP32, adapter and the first motors of the right arm](images/28-big-motors.png)

**Total time spent: 3.5 hours**

# December 15: wiring the 12 small motors
the MG90S needs one signal wire for each motor, so 12 signals. one PCA9685 board has 16 slots and that would be enough, but then 18 wires go through every arm and all the joints. with a board on each forearm its only 6. so there are two boards and it costs around 2.5 dollars more. they have no place on the forearm in the cad yet

![the right hand board with its 6 motors and the capacitor](images/29-small-motors.png)

**Total time spent: 2.5 hours**

# December 15: the full circuit
the complete wiring is in one diagram now, its a cirkit designer file and it opens without any login. the first version had only simple boxes with pin names, bcz the search didnt show the STS3215 or the adapter board. but the search was only on the simulation parts. the diagramming list has all of them, even the same waveshare adapter, so the whole diagram was made again with the parts from cirkit

its 40 parts and 116 wires. a script placed the parts and the wires in the file and then it was opened in cirkit. 116 wires are too many to check only by looking, so another small script compares every wire with a list of what should be connected. to test the script i removed one wire at a time. the first time it missed 28 of them, mostly black wires which have a second path and the 230 V side. after fixing that it noticed all 116, and also on the new diagram

the wires are right on paper. the real check is with a multimeter before the power goes on for the first time

![the full wiring of both arms and hands](images/30-full-circuit.png)

**Total time spent: 3 hours**

# December 17: the emergency stop
two arms with 12 strong motors need one button which stops everything. if the code hangs then the code cant stop the arm, so this has to work without the code. a normal button cant switch 20 A, so it only switches a small current for a relay and the 40 A relay switches the motors. when the button is pushed or its wire breaks all 24 motors lose power, only the ESP32 stays on

one bad thing about it is that the arms will drop, bcz nothing holds them. so no hand under the arm, and no full cup on the first tests

![the button, the relay and the diode](images/31-emergency-stop.png)

**Total time spent: 1.5 hours**

# December 17: no printing for now
till here the plan was to print the parts next and build it. i changed that, printing and building will not happen now. the project stays as an idea with the full cad, the circuit, the code and a website

so when i write from here that something works it means it works on the cad model or in the code on the laptop, not on real motors. the tasks i want to show are holding a cup, folding a cloth, pouring, lifting a box, giving a bottle from one hand to the other and counting on the fingers

![the full model resting with both arms open](images/32-model.png)

**Total time spent: 1.5 hours**

# December 18: a number for every big motor
all 12 big motors are on one data wire and each one only listens to its own number. the problem is that new motors all come with the same number, so they would all move together. so the first code is a small separate one, only for giving numbers. one motor is connected alone, then i type the new number in the serial monitor and the code saves it inside the motor. if it finds two motors on the wire it does nothing. it compiles for the ESP32, but it wasnt tried with a real motor

![the code which gives a motor its number](images/33-motor-number.png)

**Total time spent: 3 hours**

# December 18: two motors which turn opposite
the motor doesnt understand degrees, it counts one full turn as 4096 steps. so the code has to change degrees into steps. 0 degrees is step 2048, the middle, so the joint can go to both sides without crossing the end. 90 degrees is 1024 steps more or less

the shoulder lift was the tricky one. it has two motors and they face each other, so for the same lift one has to turn left and the other right. if both get the same number they fight against each other and something breaks. so there is a list in the code with 3 things for each motor, its number, its joint and its direction as 1 or -1. motors 2 and 3 have opposite signs, and so do 8 and 9 in the left arm. i took the directions from the cad, so they have to be checked with the arm hanging free before the real use

![the list of motors with the direction at the end](images/34-motor-list.png)

**Total time spent: 2.5 hours**

# December 18: moving the fingers from code
the small motors have no number and they dont tell anything back, they only read how long a pulse is. i didnt use degrees for the fingers. each one goes from 0 to 100 percent, 0 is open and 100 is closed, thats easier to think about. a cup needs around 45. the bad side is that the code never knows if a finger really closed or if its stuck on something

![the part of the code for the fingers](images/35-finger-code.png)

**Total time spent: 3 hours**

# December 19: slow, and all joints together
if a motor gets a new position it goes there as fast as it can, and on an arm this long thats dangerous. so the code moves the target a little bit every 20 ms and no joint goes faster than 60 degrees in a second

the joints also have different distances to go, so the small ones would finish early and the hand would go on a strange path. now the joint with the longest way sets the time and all 5 start and stop together. in the graph the elbow has to go 95 degrees, it takes around 1.6 seconds and all the others take the same

![all five joints stop at the same time](images/36-together.png)

**Total time spent: 2 hours**

# December 19: one message with 22 numbers
the laptop and the ESP32 talk over the USB cable, so there has to be a message which both understand. i kept it as plain text so it can be read in the serial monitor. one message is the letter M and then 22 numbers. first 5 angles for the right arm, then 5 for the left arm, then 6 fingers of the right hand and 6 of the left. the laptop sends it 10 times in a second

if there is a number missing, or one too many, or a letter in between, the whole message is thrown away. half a message would be worse than no message

there are two more words, ON and OFF. after ON the ESP32 first asks all 12 motors where they are now and sends that back to the laptop. in my first version it didnt, so the laptop had a wrong start position and the arm would have jumped. if one motor doesnt answer it stays off and says which one

![the code which reads the 22 numbers](images/37-message.png)

**Total time spent: 2 hours**

# December 19: what if the laptop stops
the laptop decides where the arms go, so i had to think what happens when the cable comes out or the browser hangs. now if no message came for half a second the arm stops where it is and holds. it doesnt switch the motors off, bcz then the arm would fall. i tested it on the laptop with the same movement code. the messages stopped after 0.4 seconds, the shoulder went on for half a second more and then it stayed there

![the arm waits when there is no message](images/38-silent.png)

**Total time spent: 1.5 hours**

# December 20: where the webcam stands
the arms should copy my hands, so a normal webcam has to see them. my first idea was to put it at one side of the table. but from the side one hand hides the other one, so it stands at the edge in the middle, in front of me. the robot is behind the camera, this way i can see it while i move and my hands never go near the arms

the webcam doesnt look at the robot or at the cup at all. so the robot doesnt know where the cup is, i have to move my hand till the robot hand is at the cup. its more like a remote control made of my own hands

![the table from the top with the camera](images/39-camera-place.png)

**Total time spent: 2 hours**

# December 20: the webcam goes to the laptop
i first thought the webcam gets connected to the robot, but the ESP32 cant take a USB webcam and its also much too slow to find hands in a picture. so its connected to the laptop, and the ESP32 only gets the 22 numbers over a second USB cable

the next mistake was about the website. in the writing bot the page came from the ESP32 over wifi. that doesnt work here, bcz the browser gives the webcam only to a safe page and a page from the ESP32 is plain http. so the website is in a folder on the laptop, it gets started with one command and then its opened in chrome as localhost

![how the parts are connected](images/40-connection.png)

**Total time spent: 2 hours**

# December 22: finding my hands in the picture
finding a hand in a picture is not something i can write on my own. there is a free library from google called mediapipe, it runs inside the browser and gives 21 points for each hand. i tried it on a sample photo from their site with two hands in it, and it found both. one mistake was with left and right. i had read that the names are swapped so i swapped them in the code, but on the photo they were already correct. so the swap was removed, otherwise my right hand would move the left arm

![the 21 points of both hands](images/41-points.png)

**Total time spent: 2.5 hours**

# December 22: from the points to the fingers
now there are 21 points but the robot needs percent for each finger. so the code adds the angles of the 3 joints of a finger. its nearly 0 for a straight one and a bit more than 200 for a closed one, and i set 35 as open and 210 as closed bcz nobody holds the finger perfectly straight. the thumb also swings, for that i use how far its tip is from the little finger side

![how much every finger is bent](images/42-fingers.png)

**Total time spent: 2 hours**

# December 22: where my hand is
the arm has to know where the hand should go. left, right, up and down are easy, thats just the place in the picture. front and back is the hard one bcz a picture is flat. so the page uses the size, if the palm looks big its near the camera and if it looks small its far. on the photo one hand came out at 40 cm and the other one at 52, but there is no way to check that on a photo

if a hand leaves the picture that arm stops and waits

![the points at the top and the arms which copy them](images/43-copy.png)

**Total time spent: 2.5 hours**

# December 23: from a point to 5 angles
now the page knows a point where the hand should be, but the motors need angles. going from angles to the point is simple. the other way is hard, bcz there can be many answers or none at all. so the page tries it in small steps. it starts with the angles the arm has now, changes them a bit, looks if the hand came closer and goes on. it also has to keep the hand upright or the cup would tip. this takes around 4 ms so its fast enough

then i let it try many points to see where the hand can hold a cup. in the picture black means it works. 5 cm above the table its 193 of 252 points, at 25 cm only 131. close to the shoulder nothing works bcz the arm cant fold that much. so the cup should stand at least 25 cm in front of the robot, then it can also be lifted

![where the right hand can hold a cup](images/44-where-it-works.png)

**Total time spent: 3 hours**

# December 24: the shaking
even if i hold my hand still the points from the camera jump a little, and on the robot that becomes shaking. the fix is one line. the page goes only 30 percent of the way to the new position in every picture. i made the shaking for the graph myself, and the biggest jump went from 18 mm to 5.5. the arm is a bit late now, around 0.1 seconds

![before and after the smoothing](images/45-shaking-sheet.png)

**Total time spent: 3 hours**

# December 24: the website
the website is one page and its as plain as possible, no colours and no design. at the top are the buttons for the robot, then the camera, and under it the two arms as simple lines. the checkbox for arms follow my hands is off in the beginning, so starting the camera doesnt move anything. the drawing also works when no robot is connected, so everything can be tried without it

![the top of the page](images/46-website.png)

**Total time spent: 4 hours**

# December 26: the fingers were in the table
the page checks every position before it sends it. the two arms shouldnt hit each other, so each one has to stay on its side of the middle, and nothing should go into the table. then i looked at the box task in the cad and the fingers were 5.6 cm inside the table. the page had said its fine. it was checking the elbow, the wrist and the palm, but not the fingers. with open hands pointing down they are the lowest part

so now the fingertips and all the finger joints are also in the check. after that the old box position was refused, and i had to look for a new one with the hands higher. the picture shows the wrong position. i also learned to look at the picture and not only trust the number

![the wrong position, the fingers go into the table](images/47-in-the-table.png)

**Total time spent: 3 hours**

# December 26: first task with one button
for showing it its easier if there are buttons for complete tasks, so i made six of them. each task is just a list of positions and the page goes slowly from one to the next. the first one is holding a cup, it takes 13 seconds

the start was a problem. the arm can be anywhere when the button is pressed, and on the straight way to the first position the hand sometimes went through the table. so the page checks the way first, and if its not free it tries positions in between till one works. i tried it from 726 different starts and it found a way every time

![the cup task on the page](images/48-cup-task.png)

**Total time spent: 2.5 hours**

# December 26: folding the cloth, all of it
the cloth was already in the cad in two positions, now its the full task, 22 steps and 18 seconds. both hands take the two back corners, lift them, go over in a curve and put them on the front edge

two things came up while making it complete. the fingertips were 6 mm inside the table when they gripped, so the hands are higher now. and the fingers opened fully while they were still low, so they hit the table. now they open only a little, the hand goes up, and then they open. its still only for a cloth up to 22 cm and one corner has to stand up a bit

![the cloth is going over](images/49-cloth.png)

**Total time spent: 2 hours**

# December 27: pouring from the cup
pouring is lifting the cup and then tilting it over a bowl. turning only the last joint is not enough, bcz the cup sits 4.4 cm away from the line around which the forearm turns and the water would go next to the bowl. so all 5 joints have to move together, 30 steps. in the cad nothing hits, but the little finger is only 2 mm above the table when the cup is taken. and no real water near it for a long time, there are open motors on the arm

![tilting the cup over a bowl](images/50-pouring.png)

**Total time spent: 2 hours**

# December 27: a box with both hands
this box is too big for one hand, so the two palms press from the left and the right and lift it together. its 20 cm high, with a lower one the fingers went into the table. nothing measures how strong the hands push, so i am not sure about the press. only a light empty box

![both hands lift a box](images/51-box.png)

**Total time spent: 1.5 hours**

# December 28: from one hand to the other
here the right hand takes a bottle, lifts it and brings it to the middle, then the left hand takes it and puts it down on its side. for a human its nothing but for the robot its 37 steps, the longest task. for one moment both hands hold the bottle, and that was the hard part. the right one holds it low and the left one higher. in my first version they were 8.5 cm apart, and in the cad the little finger of the left hand went a bit into the other hand. so the left hand went 1 cm higher

the order is important too. the left hand closes first, and only after that the right one opens. the other way the bottle falls. also in the beginning i forgot the end, the left hand just stayed in the air with the bottle. now it puts it down and goes back

![both hands hold the bottle](images/52-bottle.png)

**Total time spent: 2.5 hours**

# December 28: counting to five
this one is not useful but it shows that every finger moves on its own. a robot with a simple claw cant do this, and the hand is the special thing in this project. the right arm goes up and the hand starts as a fist. then the index opens, the middle, the ring, the little one and at the end the thumb. after that the arm goes back, all together its 15 seconds

this task showed a mistake. in the picture from the cad the little finger stayed nearly straight in the fist. its joints can only close to 85 degrees and the code asked for 90 like the others. on the real hand that motor would push against the stop the whole time, so now the little finger stops at 94 percent

in the cad there are no strings, so the fingers there open perfectly. on the real hand a finger opens only if the string is loose enough, and the ring and little finger may be slower than the others

![the hand shows two](images/53-counting.png)

**Total time spent: 2 hours**

# December 28: record and play
i dont want to write a new list of positions for every new thing, so there are two more buttons, record and play recording. i show the movement once in front of the camera and after that the robot can repeat it without me. it doesnt see anything though, if the cup stands 3 cm more to the left the hand closes on nothing. in the picture its the counting task, recorded for 6.5 seconds

![6.5 seconds recorded](images/54-record.png)

**Total time spent: 1.5 hours**

# December 29: testing without a robot
there is no robot to try the code on, so i made a pretend one. its a small program on the laptop which uses the same movement code as the ESP32, and the page thinks its connected to the real thing. then i pressed all six task buttons one after another. more than 1000 messages were sent and not one was refused. in the graph the thick line is what the page sent and the thin one is what the ESP32 code did with it, its at most 2.5 degrees behind

this only tests my code. it doesnt test the motors, the cables or the weight

![the page and the ESP32 code while pouring](images/55-pretend-robot.png)

**Total time spent: 1.5 hours**

# December 30: what it cant do
i also tried some tasks which didnt work, its better to write them down too. wiping the table was one. for that the palm has to lie flat on the table, but the wrist has only one joint, it can turn but it cant bend. the best position was still 23 degrees tilted, so only the fingers touch and not the palm

opening a bottle cap doesnt work as well. the hand would have to point straight down on the bottle, and for that the elbow has to be around 31 cm above the shoulder. the upper arm is only 16 cm. then there is the weight, 150 g is the limit. so a paper cup with a little water is ok and a full glass bottle is not. the wrist is the main reason for most of it. two more motors there would solve it, but then they are also weight which the shoulder has to lift

![the best try for wiping, the palm is not flat](images/56-not-flat.png)

**Total time spent: 1.5 hours**

# December 30: how much it would cost
i am not buying it now but i wanted to know if it fits in my budget of $400. the 24 motors are around $331, thats most of it. the power supply, the converters and the boards are around $23 together. so its $354 with only $46 left, and the ESP32, the webcam, the filament, the tube and all the small things have to fit in that. i didnt search all these prices, but i think it will go over. if it has to be cheaper then only one arm first, it can still do the cup, the pouring and the counting

![the prices i found till now](images/57-cost-sheet.png)

**Total time spent: 3.5 hours**

# December 30: what comes next
so the idea is complete on the computer. there is the cad of both arms and hands, the circuit, the code for the ESP32 and the website with the camera and six tasks. nothing is built. if i build it one day i would start with a single finger and its string, bcz thats the part where the cad helps the least. then one hand, then one arm without load, and the second arm only at the end

some things i want to add later. a second camera so the distance of my hand is right. a small sensor in the fingertips so the hand knows when it holds something. a wrist which can bend. and a camera which looks at the table, then the robot could find the cup on its own. the places for the boards are also missing in the cad, they need a box on the stand and on the forearms

![both arms from the front](images/58-next.png)

**Total time spent: 2 hours**
