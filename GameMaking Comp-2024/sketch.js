//for dialogue text in tutorial
let GoUp = 0;
let GoUp2 = 0;
let GoUp3 = 0;
let GoUp4 = 0;
let TDONE = false
let diatext1 = "Hi! Welcome to the tutorial for ULTIMATE RPS BRAWL.";
let c1 = 0;
let diatext2 = "Lets begin by moving.";
let c2 = 0;
let diatext3 =
  "use the A/LeftArrowKey to move left, and D/RightArrowKey to move right. ";
let c3 = 0;
let diatext4 = "Great Job! next, try jumping by pressing W/UpArrowKey";
let c4 = 0;
let diatext5 = "Nice!! Next try DownSlamming by clicking s while in the air!";
let c5 = 0;
let diatext6 = "Wow, you must be an expert!";
let c6 = 0;
let diatext7 = "Try pressing c/M to use a basic attack";
let c7 = 0;
let diatext8 = "Fantastic!!";
let c8 = 0;
let diatext9 = "Next, move to the ability block"
let c9 = 0
let diatext10 = "Now that you have the ability, press v/n to use it!"
let c10 = 0
let diatext11 = "Awesome! you have now completed the tutorial"
let c11 = 0
let diatext12 = "When you're done practising click the back button at the top."
let c12 = 0



let screen = "1"; //screen counter
let TileSize = 60;

let MapDrawn = false;
let MapNum = 10;
let SelectedMap;
let TileMap;


//arrow stuff
let upA 
let downA


//Sprite logic

let punchActive1 = false; // Flag to track if punch is active
let punchCooldown1 = 60; // CoolDown period in frames
let punchTimer1 = 0; // Timer to track coolDown

let punchActive2 = false; // Flag to track if punch is active
let punchCooldown2 = 60; // CoolDown period in frames
let punchTimer2 = 0; // Timer to track CoolDown

let player1, P1Punch, player2, walkable; //Character Sprites
let P1preview, P2preview;

let P1PunchDirection = 0;
let P2PunchDirection = 0;

let Rock; //Ability Sprites

let P1HasAbility = false,
  P2HasAbility = false;

let AbilitySpawned = false;
let AbilitySelect;

//animations for player 1
let P1Anis = {
  idle: {
    row: 0,
    frames: 5,
  },
  run: {
    row: 2,
    frames: 5,
  },
  jump: {
    row: 3,
    frames: 4,
  },
  Punch1: {
    row: 7,
    frames: 7,
  },
  GroundSlam: {
    row: 8,
    frames: 5,
  },
};
//animations for player 2
let P2Anis = {
  idle: {
    row: 0,
    frames: 5,
  },
  run: {
    row: 2,
    frames: 5,
  },
  jump: {
    row: 3,
    frames: 4,
  },
  Punch1: {
    row: 7,
    frames: 7,
  },
  GroundSlam: {
    row: 8,
    frames: 5,
  },
  Damage: {
    row: 9,
    frames: 3,
  },
};

//player damage counter
let DMG1 = 0,
  DMG2 = 0;
let winner;

// Classifier Variable
let classifier;
// Model URL
let imageModelURL = "./model/";

// Video
let video;
let flippedVideo;
// To store the classification
let label = "";



//BACKROUNDS!!!

let cloudBG
//--------------------------------------------------------------------------------------------------------------------------------------------
function preload() {
  // The Teachable Machine model loads in setup(), so the game still starts
  // when the model/ folder isn't there.

  //preload sprites and img/audio/text files here
  //TILES

  GrassMiddle = loadImage("assets/GrassMiddleIMG.png");
  GrassLeft = loadImage("assets/GrassLeftIMG.png");
  GrassRight = loadImage("assets/GrassRightIMG.png");
  DirtMiddle = loadImage("assets/DirtMiddleIMG.png");
  DirtLeft = loadImage("assets/DirtLeftIMG.png");
  DirtRight = loadImage("assets/DirtRightIMG.png");
  
  SNDmiddle = loadImage("assets/SNDMiddle.png")
  CACTUS = loadImage("assets/CAC.png")
  SNDl = loadImage("assets/SNDL.png")
  SNDplatM = loadImage("assets/SNDplatM.png")
  SNDplatR = loadImage("assets/SNDplatR.png")
  SNDplatL = loadImage("assets/SNDplatL.png")  
  
  SnowL=loadImage ("assets/ST_left.png")
  SnowM=loadImage ("assets/ST_middle.png")
  SnowR=loadImage ("assets/ST_right.png")
  Snowman=loadImage ("assets/SNOWMAN.png")
  CloudL=loadImage ("assets/Cloud_left.png")
  CloudM=loadImage ("assets/Cloud_mid.png")
  CloudR=loadImage ("assets/Cloud_Right.png")
  //SPRITES
  AdventureCSprite = loadImage("assets/Boy_Adventure C.png");
  KnightHSprite = loadImage("assets/Knight_H.png");
  SpecialKnight4 = loadImage("assets/Special Knight 4.png");

  //Sprite preview
  // Boy_Adventure_Pre.png isn't in this save; the empty callback lets the game load without it.
  AdvCPre = loadImage("assets/Boy_Adventure_Pre.png", undefined, () => {});

  //Ability Sprites
  AbilityBlockImg = loadImage("assets/AbilityBlock.png");
  Rock = loadImage("assets/rock.png");
  Scissors = loadImage("assets/sco.png");
  Paper = loadImage("assets/paper.png");

  //FONTS
  PixelFont = loadFont("PixelifySans.ttf");
  MarkerFont = loadFont("PermanentMarker.ttf");
  
  
  //arows
  upA=loadImage("assets/image (2) (1).png")
  downA=loadImage("assets/image (1) (1).png")
  
  
  //BACKROUNDS!!
  cloudBG = loadImage("assets/cloudBackround.png")
}
//--------------------------------------------------------------------------------------------------------------------------------------------
function setup() {
  createCanvas(1680, 800, "pixelated"); //set screen size
  // Create the video
  video = createCapture(VIDEO);
  video.size(320, 240);
  video.hide();

  // Load the Teachable Machine model, then start classifying the webcam
  classifier = ml5.imageClassifier(imageModelURL + "model.json", classifyVideo);

  allSprites.pixelPerfect = true;
  //  frameRate(144);
  world.autoStep = false; //pauses game physics
  world.gravity.y = 10; //set world gravity

  //sprites and sprite properties
  // Create the walkable object
  walkable = new Group();

  //GRASS MIDDLE TILE

  GM = new walkable.Group();
  GM.w = TileSize;
  GM.h = TileSize;
  GM.x = 0;
  GM.y = 0;
  GM.tile = "M";
  GM.collider = "static";
  GM.image = GrassMiddle;

  //GRASS LEFT TILE
  GL = new walkable.Group();
  GL.w = TileSize;
  GL.h = TileSize;
  GL.x = 0;
  GL.y = 0;
  GL.tile = "L";
  GL.collider = "static";
  GL.image = GrassLeft;

  //GRASS RIGHT RILE
  GR = new walkable.Group();
  GR.w = TileSize;
  GR.h = TileSize;
  GR.x = 0;
  GR.y = 0;
  GR.tile = "R";
  GR.collider = "static";
  GR.image = GrassRight;

  //GRASS MIDDLE TILE
  DM = new walkable.Group();
  DM.w = TileSize;
  DM.h = TileSize;
  DM.x = 0;
  DM.y = 0;
  DM.tile = "m";
  DM.collider = "static";
  DM.image = DirtMiddle;

  //GRASS LEFT TILE
  DL = new walkable.Group();
  DL.w = TileSize;
  DL.h = TileSize;
  DL.x = 0;
  DL.y = 0;
  DL.tile = "l";
  DL.collider = "static";
  DL.image = DirtLeft;

  //GRASS RIGHT RILE
  DR = new walkable.Group();
  DR.w = TileSize;
  DR.h = TileSize;
  DR.x = 0;
  DR.y = 0;
  DR.tile = "r";
  DR.collider = "static";
  DR.image = DirtRight;
  
  //SAND LEFT TILE
  sl = new walkable.Group();
  sl.w = TileSize;
  sl.h = TileSize;
  sl.x = 0;
  sl.y = 0;
  sl.tile = "Z";
  sl.collider = "static";
  sl.image = SNDl;
  
  //SAND MIDDLE TILE
  sM = new walkable.Group();
  sM.w = TileSize;
  sM.h = TileSize;
  sM.x = 0;
  sM.y = 0;
  sM.tile = "X";
  sM.collider = "static";
  sM.image = SNDmiddle;
  
  //SAND RIGHT TILE
  sr = new walkable.Group();
  sr.w = TileSize;
  sr.h = TileSize;
  sr.x = 0;
  sr.y = 0;
  sr.tile = "C";
  sr.collider = "none";
  sr.image = CACTUS;
  
  //SAND LEFT PLAT
  sL = new walkable.Group();
  sL.w = TileSize;
  sL.h = TileSize;
  sL.x = 0;
  sL.y = 0;
  sL.tile = "z";
  sL.collider = "static";
  sL.image = SNDplatL;  
  
  //SAND MID PLAT
  sM = new walkable.Group();
  sM.w = TileSize;
  sM.h = TileSize;
  sM.x = 0;
  sM.y = 0;
  sM.tile = "x";
  sM.collider = "static";
  sM.image = SNDplatM;  
  
  //SAND RIGHT PLAT
  sR = new walkable.Group();
  sR.w = TileSize;
  sR.h = TileSize;
  sR.x = 0;
  sR.y = 0;
  sR.tile = "c";
  sR.collider = "static";
  sR.image = SNDplatR;  

  
  //cloud left
  Cl = new walkable.Group();
  Cl.w = TileSize;
  Cl.h = TileSize;
  Cl.x = 0;
  Cl.y = 0;
  Cl.tile = "I";
  Cl.collider = "static";
  Cl.image = CloudL;
  
  //cloud mid
  Cm = new walkable.Group();
  Cm.w = TileSize;
  Cm.h = TileSize;
  Cm.x = 0;
  Cm.y = 0;
  Cm.tile = "O";
  Cm.collider = "static";
  Cm.image = CloudM;
  
  
  //cloud right
  Cr = new walkable.Group();
  Cr.w = TileSize;
  Cr.h = TileSize;
  Cr.x = 0;
  Cr.y = 0;
  Cr.tile = "P";
  Cr.collider = "static";
  Cr.image = CloudR;
  
  //snow right 
  Ir = new walkable.Group();
  Ir.w = TileSize;
  Ir.h = TileSize;
  Ir.x = 0;
  Ir.y = 0;
  Ir.tile = "p";
  Ir.collider = "static";
  Ir.image = SnowR;
 
   //snow mid
  Im = new walkable.Group();
  Im.w = TileSize;
  Im.h = TileSize;
  Im.x = 0;
  Im.y = 0;
  Im.tile = "o";
  Im.collider = "static";
  Im.image = SnowM;
  
    //snow left
  Il = new walkable.Group();
  Il.w = TileSize;
  Il.h = TileSize;
  Il.x = 0;
  Il.y = 0;
  Il.tile = "i";
  Il.collider = "static";
  Il.image = SnowL;
  
      //snowman
  SM = new walkable.Group();
  SM.w = TileSize;
  SM.h = TileSize;
  SM.x = 0;
  SM.y = 0;
  SM.tile = "K";
  SM.collider = "static";
  SM.image = Snowman;
  //------------------------------------------------------------------------
  // Set properties for player1

  player1 = new Sprite(845, 0);
  player1.spriteSheet = AdventureCSprite;
  player1.anis.w = 48;
  player1.anis.h = 52;
  player1.anis.offset.y = 4;
  player1.anis.offset.x = 0;
  player1.frameSize;
  player1.scale = 3;
  player1.h = 60;
  player1.w = 30;
  player1.addAnis(P1Anis);
  player1.changeAni("idle");
  player1.anis.frameDelay = 15;

  player1.bounciness = 0;
  player1.rotationLock = true;
  player1.friction = 0;

  P1Punch = new Sprite(player1.x, player1.y);
  P1Punch.w = 40;
  P1Punch.h = 10;
  P1Punch.rotationLock = true;
  P1Punch.overlaps(player1);

  // Set properties for player2

  player2 = new Sprite(845, 0);
  player2.spriteSheet = SpecialKnight4;
  player2.anis.w = 48;
  player2.anis.h = 52;
  player2.anis.offset.y = 4;
  player2.anis.offset.x = 0;
  player2.frameSize;
  player2.scale = 3;
  player2.h = 60;
  player2.w = 30;
  player2.addAnis(P2Anis);
  player2.changeAni("idle");
  player2.anis.frameDelay = 15;

  player2.bounciness = 0;
  player2.rotationLock = true;
  player2.friction = 0;

  // player2 = new Sprite(845, 0);
  // player2.bounciness = 0;
  // player2.rotationLock = true;
  // player2.friction = 0;
  // player2.colour = "blue";

  P2Punch = new Sprite(player2.x, player2.y);
  P2Punch.w = 40;
  P2Punch.h = 10;
  P2Punch.rotationLock = true;
  P2Punch.overlaps(player2);
  //------------------------------------------------------------------------
  AbilityBlock = new Sprite(840, 0);
  AbilityBlock.image = AbilityBlockImg;
  AbilityBlock.rotationLock = true;
  AbilityBlock.h = TileSize;
  AbilityBlock.w = TileSize;

  //-----------------------------------------

  //Ability Sprites

  rockatk1 = new Sprite();
  rockatk1.collider = "d";
  rockatk1.rotationLock = true;
  rockatk1.h = 30;
  rockatk1.w = 30;
  rockatk1.image = Rock;
  rockatk1.overlaps(player1);
  rockatk1.overlaps(player2);
  rockatk1.overlaps(walkable);

  rockatk2 = new Sprite();
  rockatk2.collider = "d";
  rockatk2.rotationLock = true;
  rockatk2.h = 30;
  rockatk2.w = 30;
  rockatk2.image = Rock;
  rockatk2.overlaps(player1);
  rockatk2.overlaps(player2);
  rockatk2.overlaps(walkable);

  SCatk1 = new Sprite();
  SCatk1.rotationLock = true;
  SCatk1.h = 30;
  SCatk1.w = 30;
  SCatk1.image = Scissors;
  SCatk1.overlaps(player1);
  SCatk1.overlaps(player2);
  SCatk1.overlaps(walkable);

  SCatk2 = new Sprite();
  SCatk2.rotationLock = true;
  SCatk2.h = 30;
  SCatk2.w = 30;
  SCatk2.image = Scissors;
  SCatk2.overlaps(player1);
  SCatk2.overlaps(player2);
  SCatk2.overlaps(walkable);

  Patk1 = new Sprite();
  Patk1.rotationLock = true;
  Patk1.h = 30;
  Patk1.w = 30;
  Patk1.image = Paper;
  Patk1.overlaps(player1);
  Patk1.overlaps(player2);
  Patk1.overlaps(walkable);

  Patk2 = new Sprite();
  Patk2.rotationLock = true;
  Patk2.h = 30;
  Patk2.w = 30;
  Patk2.image = Paper;
  Patk2.overlaps(player1);
  Patk2.overlaps(player2);
  Patk2.overlaps(walkable);
  //------------------------------------------------------------------------

  walkable.visible = false;
  player1.visible = false;
  P1Punch.visible = false;
  player2.visible = false;
  P2Punch.visible = false;

  AbilityBlock.visible = false;

  //working on better collision for sprites (only if we are adding climb animation)

  /** 
  GroundSensorP1 = new Sprite(player1.x, player1.y + player1.h, player1.w, 1);
  GroundSensorP1.visible = false;
  GroundSensorP1.mass = 0.1;
  let joint1 = new GlueJoint(player1, GroundSensorP1);
  joint1.visible = false;

  GroundSensorP2 = new Sprite(player2.x, player2.y + player2.h, player2.w, 1);
  GroundSensorP2.visible = false;
  GroundSensorP2.mass = 0.1;
  let joint2 = new GlueJoint(player2, GroundSensorP2);
  joint2.visible = false;*/
}

function TutorialMap() {
  if (MapDrawn == false) {
    //print("TutorialMap is running");
    walkable.visible = true;
    walkable.removeAll();
    TileMap = new Tiles(
      [
        "MMMMMMMMMMMMMMMMMMMMMMMMMMMMMM",
        "M............................m",
        "M............................m",
        "M............................m",
        "M............................m",
        "M...........................Lm",
        "M...........................lm",
        "M..........................Lmm",
        "M..........................lmm",
        "M..........................lmm",
        "M..........................lmm",
        "M..........................lmm",
        "M..........................lmm",
        "M..........................lmm",
        "MMMMMMMMMMMMMMMMMMMMMMMMMMMMMM",
      ],
      -30,
      -70,
      TileSize,
      TileSize
    );

    MapDrawn = true;
  }
}
//--------------------------------------------------------------------------------------------------------------------------------------------
function DefaultMap() {
  if (MapDrawn == false) {
    //print("DefaultMap is running");
    walkable.visible = true;
    walkable.removeAll();
    TileMap = new Tiles(
      [
        "MMMMMMMMMMMMMMMMMMMMMMMMMMMMMM",
        "M............................m",
        "M............................m",
        "M............................m",
        "M............................m",
        "M...........................Lm",
        "M........LMR................lm",
        "M..........................Lmm",
        "M..............LMMMMMR.....lmm",
        "M..........................lmm",
        "M.....LMMR.................lmm",
        "M..........................lmm",
        "M.............LMR..........lmm",
        "M..........................lmm",
        "MMMMMMMMMMMMMMMMMMMMMMMMMMMMMM",
      ],
      -30,
      -70,
      TileSize,
      TileSize
    );
    //background(greenBG);
    MapDrawn = true;
  }
}
//--------------------------------------------------------------------------------------------------------------------------------------------
function Map2() {
  if (MapDrawn == false) {
    //print("Map2 is running");
    walkable.visible = true;
    walkable.removeAll();
    TileMap = new Tiles(
      [
        "MMMMMMMMMMMMMMMMMMMMMMMMMMMMMM",
        "M............................m",
        "M............................m",
        "M............................m",
        "M........mm.mm.mm.mmm........m",
        "M...........................Lm",
        "M........LMR................lm",
        "M..........................Lmm",
        "M..............LMMMMMR.....lmm",
        "M..........................lmm",
        "M.....LMMR.................lmm",
        "M..........................lmm",
        "M.............LMR..........lmm",
        "M..........................lmm",
        "MMMMMMMMMMMMMMMMMMMMMMMMMMMMMM",
      ],
      -30,
      -70,
      TileSize,
      TileSize
    );

    MapDrawn = true;
  }
}
function DesertMap(){
  if (MapDrawn == false) {
    //print("Map2 is running");
    walkable.visible = true;
    walkable.removeAll();
    TileMap = new Tiles(
      [
        "ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZ",
        "Z............................Z",
        "Z............................Z",
        "Z............................Z",
        "Z............................Z",
        "Z....zxc.....................Z",
        "Z............CC....zxxc......Z",
        "Z...........zxxc.............Z",
        "Z.......................C....Z",
        "Z....zxxc.............zxxc...Z",
        "Z............................Z",
        "Z..........zxxxxxxc..........Z",
        "Z............................Z",
        "Z......C.....................Z",
        "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
      ],
      -30,
      -70,
      TileSize,
      TileSize
    );

    MapDrawn = true;
  }
  
}
function SnowMap(){
  if (MapDrawn == false) {
    //print("Map2 is running");
    walkable.visible = true;
    walkable.removeAll();
    TileMap = new Tiles(
      [
        "ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZ",
        "Z............................Z",
        "Z............................Z",
        "Z............................Z",
        "Z............................Z",
        "Z............................Z",
        "Z............................Z",
        "Z............................Z",
        "Z............................Z",
        "Z............................Z",
        "Z............................Z",
        "Z............................Z",
        "Z............................Z",
        "Z............................Z",
        "OOOOOOOOOOOOOOOOOOOOOOOOOOOOOO",
      ],
      -30,
      -70,
      TileSize,
      TileSize
    );

    MapDrawn = true;
  }
}
//--------------------------------------------------------------------------------------------------------------------------------------------
function MainMenu() {
  textFont(PixelFont);
  walkable.visible = false;
  //main menu screen
  background("skyblue");
  // Set text and rect properties
  rectMode(CENTER);
  textSize(100);
  textAlign(CENTER);

  //  screen = 0;

  //title box
  fill(225);
  rect(840, 100, 1000, 130);
  fill(0);
  text("RPS BRAWL", 840, 130);

  textSize(50);
  //Play box
  fill(225);
  rect(840, 350, 500, 80);
  fill(0);
  text("PLAY", 840, 370);

  //Tutorial box
  fill(225);
  rect(840, 450, 500, 80);
  fill(0);
  text("TUTORIAL", 840, 470);

  //settings box
  fill(225);
  rect(840, 550, 500, 80);
  fill(0);
  text("SETTINGS", 840, 570);

  //  credits box
  fill(225);
  rect(840, 650, 500, 80);
  fill(0);
  text("CREDITS", 840, 670);

  //BUTTON FUNCTIONALITY - checks mouse location and click to set new value for screen variable

  //play button
  if (
    mouseX > 590 &&
    mouseX < 1090 &&
    mouseY > 310 &&
    mouseY < 390 &&
    mouseIsPressed
  ) {
    screen = "1";
  }

  //tutorial button
  if (
    mouseX > 590 &&
    mouseX < 1090 &&
    mouseY > 410 &&
    mouseY < 490 &&
    mouseIsPressed
  ) {
    MapNum = 10;
    screen = "2";
  }

  //settings button
  if (
    mouseX > 590 &&
    mouseX < 1090 &&
    mouseY > 510 &&
    mouseY < 590 &&
    mouseIsPressed
  ) {
    screen = "4";
  }

  //credits button
  if (
    mouseX > 590 &&
    mouseX < 1090 &&
    mouseY > 610 &&
    mouseY < 690 &&
    mouseIsPressed
  ) {
    rect(900, 550, 500, 80); //placeholder
  }
}
//--------------------------------------------------------------------------------------------------------------------------------------------
function MapSelect() {
  rockatk1.remove();
  rockatk2.remove();
  SCatk1.remove();
  SCatk2.remove();
  Patk1.remove();
  Patk2.remove();
  textFont(PixelFont);
  //map and player colour selection menu
  background("skyblue");

  
  //mapselct
  if (MapNum > 5) {
    MapNum = 1;
                  }
  if(MapNum < 1){
    MapNum = 5;
  }
  
  
  // Set text and rect properties
  rectMode(CENTER);
  textSize(100);
  textAlign(CENTER);

  //screen = 1;

  //MapNum = 1;

  //map image
  fill(225);
  rect(840, 400, 350, 170); // placeholder
  
  if(MapNum== 1){
    fill("blue");
  rect(840, 400, 350, 170);
    
  }
  else if (MapNum==2){
    fill("green");
  rect(840, 400, 350, 170);
  }
  else if( MapNum== 3){
    fill("yellow");
  rect(840, 400, 350, 170);
  }
  else if (MapNum == 4){
    fill("pink");
  rect(840, 400, 350, 170);
  }
  else if (MapNum==5){
    fill("red");
  rect(840, 400, 350, 170);
  }
  
  
  //back button
  textSize(50);
  fill(225);
  rect(250, 40, 200, 50);
  fill(0);
  text("BACK", 250, 60);

  if (
    mouseX > 150 &&
    mouseX < 350 &&
    mouseY > 15 &&
    mouseY < 65 &&
    mouseIsPressed
  ) {
    screen = "0";
  }

  //play button
  fill(225);
  rect(840, 700, 200, 50);
  fill(0);
  text("START", 840, 718);
  if (
    mouseX > 740 &&
    mouseX < 940 &&
    mouseY > 675 &&
    mouseY < 725 &&
    mouseIsPressed
  ) {
    screen = "2";

    //reset damage for new gameStart
    DMG1 = 0;
    DMG2 = 0;

    //reset spawn location for new gameStart
    player1.x = 180;
    player1.y = 0;

    player2.x = 1500;
    player2.y = 0;
  }

 // //mapArrows
  //rect(840, 150, 100, 230);
   image(upA, 742, 130)
  //763, 292    913, 163
 // rect(840, 550, 100, 230)
    image(downA, 742, 450)



  //p1  character  1
  rectMode(CORNER);
  fill("red");
  rect(75, 655, 48, 52);
  if (
    mouseX > 73 &&
    mouseX < 122 &&
    mouseY > 652 &&
    mouseY < 706 &&
    mouseIsPressed
  ) {
    // print("char 1");
    // P1preview = AdvCPre;
    player1.spriteSheet = AdventureCSprite;
    player1.addAnis(P1Anis);
  }
  //p1  character  2
  rectMode(CORNER);
  fill("blue");
  rect(124, 655, 48, 52);
  if (
    mouseX > 123 &&
    mouseX < 171 &&
    mouseY > 652 &&
    mouseY < 706 &&
    mouseIsPressed
  ) {
    print("char 2");
    P1preview = AdvCPre;
    player1.spriteSheet = SpecialKnight4;
    player1.addAnis(P1Anis);

    print(player1.spriteSheet);
  }
  //p1  character  3
  rectMode(CORNER);
  fill("red");
  rect(173, 655, 48, 52);
  if (
    mouseX > 172 &&
    mouseX < 220 &&
    mouseY > 652 &&
    mouseY < 706 &&
    mouseIsPressed
  ) {
    print("char 3");
    P1preview = AdvCPre;
    player1.spriteSheet = KnightHSprite;
    player1.addAnis(P1Anis);
    player1.changeAni("idle");
  }
  //p1  character  4
  rectMode(CORNER);
  fill("blue");
  rect(222, 655, 48, 52);
  if (
    mouseX > 221 &&
    mouseX < 269 &&
    mouseY > 652 &&
    mouseY < 706 &&
    mouseIsPressed
  ) {
    print("char 4");
    P1preview = AdvCPre;
  }
  //p1  character  5
  rectMode(CORNER);
  fill("red");
  rect(271, 655, 48, 52);
  if (
    mouseX > 270 &&
    mouseX < 318 &&
    mouseY > 652 &&
    mouseY < 706 &&
    mouseIsPressed
  ) {
    print("char 5");
    P1preview = AdvCPre;
  }
  //p1  character  6
  rectMode(CORNER);
  fill("blue");
  rect(271, 708, 48, 52);
  if (
    mouseX > 270 &&
    mouseX < 318 &&
    mouseY > 707 &&
    mouseY < 757 &&
    mouseIsPressed
  ) {
     print("char 6");
     P1preview = AdvCPre;
    player1.spriteSheet = AdventureCSprite;
    player1.addAnis(P1Anis);
  }
  //p1  character  7
  rectMode(CORNER);
  fill("red");
  rect(222, 708, 48, 52);
  if (
    mouseX > 221 &&
    mouseX < 269 &&
    mouseY > 707 &&
    mouseY < 757 &&
    mouseIsPressed
  ) {
    print("char 7");
    P1preview = AdvCPre;
    player1.spriteSheet = SpecialKnight4;
    player1.addAnis(P1Anis);

    print(player1.spriteSheet);
  }
  //p1  character  8
  rectMode(CORNER);
  fill("blue");
  rect(173, 708, 48, 52);
  if (
    mouseX > 172 &&
    mouseX < 220 &&
    mouseY > 707 &&
    mouseY < 757 &&
    mouseIsPressed
  ) {
    print("char 8");
    P1preview = AdvCPre;
    player1.spriteSheet = KnightHSprite;
    player1.addAnis(P1Anis);
    player1.changeAni("idle");
  }
  //p1  character  9
  rectMode(CORNER);
  fill("red");
  rect(124, 708, 48, 52);
  if (
    mouseX > 123 &&
    mouseX < 171 &&
    mouseY > 707 &&
    mouseY < 757 &&
    mouseIsPressed
  ) {
    print("char 9");
    P1preview = AdvCPre;
  }
  //p1  character  10
  rectMode(CORNER);
  fill("blue");
  rect(75, 708, 48, 52);
  if (
    mouseX > 73 &&
    mouseX < 122 &&
    mouseY > 707 &&
    mouseY < 757 &&
    mouseIsPressed
  ) {
    print("char 10");
    P1preview = AdvCPre;
  }
  
  
 
  
  
  rectMode(CENTER);
  //player 1 preview
  fill(225);
  //   image(P1preview, 100, 200);
  //rect(250, 350, 300, 500); //placeholder
  //player 2 preview
  rect(1430, 350, 300, 500); //placeholder

  //player 1 character select
  // rect(250, 700, 350, 85); //placeholder
  fill(0);
  line(75, 700, 425, 700);

  //player 2 character select
  fill(225);
  rect(1430, 700, 350, 85); //placeholder
  fill(0);
  line(1255, 700, 1605, 700);

  //p2  character  1
  rectMode(CORNER);
  fill("red");
  rect(1250, 655, 48, 52);
  if (
    mouseX > 1248 &&
    mouseX < 1297 &&
    mouseY > 652 &&
    mouseY < 706 &&
    mouseIsPressed
  ) {
    print("char 1");
    P2preview = AdvCPre;
    player2.spriteSheet = AdventureCSprite;
    player2.addAnis(P2Anis);
  }
  //p2  character  2
  rectMode(CORNER);
  fill("blue");
  rect(1299, 655, 48, 52);
  if (
    mouseX > 1298 &&
    mouseX < 1346 &&
    mouseY > 655 &&
    mouseY < 707 &&
    mouseIsPressed
  ) {
    print("char 2");
    P2preview = AdvCPre;
    player2.spriteSheet = SpecialKnight4;
    player2.addAnis(P2Anis);

    print(player2.spriteSheet);
  }
  //p2  character  3
  rectMode(CORNER);
  fill("red");
  rect(1348, 655, 48, 52);
  if (
    mouseX > 1347 &&
    mouseX < 1395 &&
    mouseY > 655 &&
    mouseY < 707 &&
    mouseIsPressed
  ) {
    print("char 3");
    P2preview = AdvCPre;
    player2.spriteSheet = KnightHSprite;
    player2.addAnis(P2Anis);
    player2.changeAni("idle");
  }
  //p2  character  4
  rectMode(CORNER);
  fill("blue");
  rect(1397, 655, 48, 52);
  if (
    mouseX > 1396 &&
    mouseX < 1444 &&
    mouseY > 655 &&
    mouseY < 707 &&
    mouseIsPressed
  ) {
    print("char 4");
    P2preview = AdvCPre;
    player2.spriteSheet = KnightHSprite;
    player2.addAnis(P2Anis);
    player2.changeAni("idle");
  }
  //p2  character  5
  rectMode(CORNER);
  fill("red");
  rect(1446, 655, 48, 52);
  if (
    mouseX > 1445 &&
    mouseX < 1493 &&
    mouseY > 655 &&
    mouseY < 707 &&
    mouseIsPressed
  ) {
    print("char 5");
    P2preview = AdvCPre;
    player2.spriteSheet = KnightHSprite;
    player2.addAnis(P2Anis);
    player2.changeAni("idle");
  }
  //p2  character  6 (furthest to the right bottom
  rectMode(CORNER);
  fill("blue");
  rect(1446, 708, 48, 52);
  if (
    mouseX > 1445 &&
    mouseX < 1493 &&
    mouseY > 708 &&
    mouseY < 760 &&
    mouseIsPressed
  ) {
    print("char 6");
    P2preview = AdvCPre;
    player2.spriteSheet = KnightHSprite;
    player2.addAnis(P2Anis);
    player2.changeAni("idle");
  }
  //p2  character  7
  rectMode(CORNER);
  fill("red");
  rect(1397, 708, 48, 52);
  if (
    mouseX > 1396 &&
    mouseX < 1444 &&
    mouseY > 708 &&
    mouseY < 760 &&
    mouseIsPressed
  ) {
    print("char 7");
    P2preview = AdvCPre;
    player2.spriteSheet = KnightHSprite;
    player2.addAnis(P2Anis);
    player2.changeAni("idle");
  }
  //p2  character  8
  rectMode(CORNER);
  fill("blue");
  rect(1348, 708, 48, 52);
  if (
    mouseX > 1347 &&
    mouseX < 1395 &&
    mouseY > 708 &&
    mouseY < 760 &&
    mouseIsPressed
  ) {
    print("char 8");
    P2preview = AdvCPre;
    player2.spriteSheet = KnightHSprite;
    player2.addAnis(P2Anis);
    player2.changeAni("idle");
  }
  //p2  character  9
  rectMode(CORNER);
  fill("red");
  rect(1299, 708, 48, 52);
  if (
    mouseX > 1298 &&
    mouseX < 1346 &&
    mouseY > 708 &&
    mouseY < 760 &&
    mouseIsPressed
  ) {
    print("char 9");
    P2preview = AdvCPre;
    player2.spriteSheet = KnightHSprite;
    player2.addAnis(P2Anis);
    player2.changeAni("idle");
  }
  //p2  character  10
  rectMode(CORNER);
  fill("blue");
  rect(1250, 708, 48, 52);
  if (
    mouseX > 1248 &&
    mouseX < 1297 &&
    mouseY > 708 &&
    mouseY < 760 &&
    mouseIsPressed
  ) {
    print("char 10");
    P2preview = AdvCPre;
    player2.spriteSheet = KnightHSprite;
    player2.addAnis(P2Anis);
    player2.changeAni("idle");
  }
  
  
 fill(0);
  textSize(25);
  text(mouseX + ", " + mouseY, mouseX, mouseY);
  
  
  MapDrawn = false;
  //print(MapNum);
}

//--------------------------------------------------------------------------------------------------------------------------------------------
function SettingsScreen() {
  textFont(MarkerFont);
  background("skyblue");
  textAlign(CENTER);
  rectMode(CENTER);

  strokeWeight(1);
  fill(225);
  fill(118, 93, 55);
  rect(840, 375, 800, 700); //top and bottom borders
  fill(225);
  rect(840, 375, 800, 600); //base

  //text
  textSize(75);
  fill(0);
  text("Settings", 840, 150);

  //back button
  textSize(50);
  fill(225);
  rect(250, 40, 200, 50);
  fill(0);
  text("BACK", 250, 60);

  if (
    mouseX > 150 &&
    mouseX < 350 &&
    mouseY > 15 &&
    mouseY < 65 &&
    mouseIsPressed
  ) {
    screen = "0";
  }

  //separates the sliders
  fill(225);
  //strokeWeight(3);
  ellipse(840, 240, 500, 100);
  fill(0);
  textSize(25);
  text("Master Volume", 840, 225);
  fill(225);
  ellipse(840, 395, 500, 100);
  fill(0);
  text("Sound Effects", 840, 375);
  fill(225);
  ellipse(840, 550, 500, 100);
  fill(0);
  text("Music", 840, 530);
}
//--------------------------------------------------------------------------------------------------------------------------------------------
function GameOver() {
  MapDrawn = false;
  textFont(PixelFont);
  background("skyblue");
  // screen == "3";

  world.autoStep = false;

  // walkable.visible = false;
  player1.visible = false;
  P1Punch.visible = false;
  player2.visible = false;
  P2Punch.visible = false;

  rectMode(CENTER);
  textSize(50);
  textAlign(CENTER);

  // player1.visible = false;
  // player2.visible = false;

  //winner box
  fill(225);
  rect(840, 200, 1200, 130);
  fill(0);
  text("WINNER WINNER CHICKEN DINNER " + winner + "!", 840, 200);

  //back to map select button
  textSize(50);
  fill(225);
  rect(250, 40, 200, 50);
  fill(0);
  text("BACK", 250, 60);

  if (
    mouseX > 150 &&
    mouseX < 350 &&
    mouseY > 15 &&
    mouseY < 65 &&
    mouseIsPressed
  ) {
    screen = "0";
  }
}
//--------------------------------------------------------------------------------------------------------------------------------------------
function PlayerMapInit() {
  textFont(PixelFont);
  background("skyblue");
  SCatk1.debug = true
  SCatk2.debug = true
  // Set text and rect properties
  rectMode(CORNER);
  textSize(100);
  textAlign(CORNER);

  //screen = 2;

  world.autoStep = true; // enables physics

  //------------------------------------------------------------------------MAKE SPRITES APPEAR WHEN FUNCTION IS CALLED

  walkable.visible = true;
  player1.visible = true;
  player2.visible = true;

  P1Punch.x = player1.x + P1PunchDirection;
  P1Punch.y = player1.y;

  P2Punch.x = player2.x - P2PunchDirection;
  P2Punch.y = player2.y;

  //MapNum = 1;

  //------------------------------------------------------------------------selects map to be drawn
  if (MapNum == 10) {
    SelectedMap == TutorialMap();
  } else if (MapNum == 1) {
    SelectedMap == DefaultMap();
    background(cloudBG);
  } else if (MapNum == 2) {
    SelectedMap == Map2();
  }  else if (MapNum == 3) {
    SelectedMap == DesertMap();
  }
    else if (MapNum == 4) {
    SelectedMap == SnowMap();
  }

  //------------------------------------------------------------------------Update player1 movement
  // if (walkable.colliding(player1)) {
  //   //CURRENT COLLISION MECHANIC
  //   if (kb.presses("w")) {
  //     player1.vel.y = -7;
  //     player1.changeAni("jump");
  //   }
  // }

  if (walkable.colliding(player1) && kb.presses("w")) {
    //CURRENT COLLISION MECHANIC
    player1.vel.y = -7;
    player1.changeAni("jump");
    player1.anis.offset.y = 15;
  } else if (kb.pressing("a")) {
    player1.vel.x = -5;
    player1.mirror.x = true;
    if (P1HasAbility && AbilitySelect == 2) {
      if (player1.mirror.x == true) {
        SCatk1.mirror.x = true;
      }
    }
    P1PunchDirection = -30;
    player1.changeAni("run");
    player1.anis.offset.y = 13;
  } else if (kb.pressing("d")) {
    player1.vel.x = 5;
    player1.mirror.x = false;
    if (P1HasAbility && AbilitySelect == 2) {
      if (player1.mirror.x == false) {
        SCatk1.mirror.x = false;
      }
    }
    P1PunchDirection = 30;
    player1.changeAni("run");
    player1.anis.offset.y = 13;
  } else if (kb.pressing("s")) {
    player1.vel.y = 10;
    player1.anis.offset.y = -10;
    player1.changeAni("GroundSlam");
  } else if (kb.pressed("c")) {
    player1.changeAni("Punch1");
    player1.anis.offset.y = 18;
    if (!punchActive1 && punchTimer1 == 0) {
      // Check if punch is not active and cooldown is over
      //P1Punch.visible = true;
      punchActive1 = true; // Set punch as active
      punchTimer1 = punchCooldown1; // Reset the cooldown timer
    }
  } else if (kb.presses("v")) {
    if (P1HasAbility == true && AbilitySelect == 1) {
      if (player1.mirror.x == false) {
        rockatk1.bearing = -60;
        rockatk1.applyForce(1000);
        print("Thrown");
        P1HasAbility = false;
        rockatk1.scale++
      } else if (player1.mirror.x == true) {
        rockatk1.bearing = -150;
        rockatk1.applyForce(1000);
        print("eruigh");
        P1HasAbility = false;
        rockatk1.scale++
      }
    }
    if (P1HasAbility == true && AbilitySelect == 2) {
      if (player1.mirror.x == false) {
        SCatk1.vel.x = SCatk1.vel.x + 18;
        P1HasAbility = false;
        SCatk1.scale ++
      } else if (player1.mirror.x == true) {
        SCatk1.vel.x = SCatk1.vel.x - 18;
        P1HasAbility = false;
        SCatk1.scale ++
      }
    }
  } else {
    player1.vel.x = 0;

    if (
      walkable.colliding(player1) &&
      player1.vel.y >= 0 &&
      punchActive1 == false
    ) {
      player1.changeAni("idle");
      player1.anis.offset.y = 4;
    }
  }

  if (
    rockatk1.y >= 730 &&
    rockatk1.vel.x == 0 &&
    P1HasAbility == false &&
    rockatk1.overlapping(walkable)
  ) {
    print("rock removed");
    rockatk1.life = 200;
  }

  if (rockatk1.overlaps(player2)) {
    // rockatk1.vel.x=0
    DMG2 += 50;
    print("ran");
    rockatk1.life = 30;
  }

  if (SCatk1.overlaps(player2)) {
    // rockatk1.vel.x=0
    DMG2 += 60;
    print("ran");
    SCatk1.life = 45;
    SCatk1.vel.x = 0;
  }

  //--------------------- Check if punch overlaps with player2 and punch is active
  if (P1Punch.overlapping(player2) && punchActive1) {
    DMG2 += 50; // Apply damage
    punchActive1 = false; // Reset punch flag
  }

  //-------------------- Decrement punch cooldown timer if it's actived
  if (punchTimer1 > 0) {
    punchTimer1--;
  }

  if (frameCount % 60 == 0) {
    P1Punch.visible = false;
    punchActive1 = false; // Reset punch flag
  }

  //------------------------------------------------------------------------Update player2 movement

  if (walkable.colliding(player2) && kb.presses("arrowUp")) {
    //CURRENT COLLISION MECHANIC
    player2.vel.y = -7;
    player2.changeAni("jump");
    player2.anis.offset.y = 15;
  } else if (kb.pressing("arrowLeft")) {
    player2.vel.x = -5;
    player2.mirror.x = true;
    if (P2HasAbility && AbilitySelect == 2) {
      if (player2.mirror.x == true) {
        SCatk2.mirror.x = true;
      }
    }
    P1PunchDirection = -30;
    player2.changeAni("run");
    player2.anis.offset.y = 13;
  } else if (kb.pressing("arrowRight")) {
    player2.vel.x = 5;
    player2.mirror.x = false;
    if (P2HasAbility && AbilitySelect == 2) {
      if (player2.mirror.x == false) {
        SCatk2.mirror.x = false;
      }
    }
    P1PunchDirection = 30;
    player2.changeAni("run");
    player2.anis.offset.y = 13;
  } else if (kb.pressing("arrowDown")) {
    player2.vel.y = 10;
    player2.anis.offset.y = -10;
    player2.changeAni("GroundSlam");
  } else if (kb.pressed("m")) {
    player2.changeAni("Punch1");
    player2.anis.offset.y = 18;
    if (!punchActive2 && punchTimer2 == 0) {
      // Check if punch is not active and cooldown is over
      //P1Punch.visible = true;
      punchActive2 = true; // Set punch as active
      punchTimer2 = punchCooldown2; // Reset the cooldown timer
    }
  } else if (kb.presses("n")) {
    if (P2HasAbility == true && AbilitySelect == 1) {
      if (player2.mirror.x == false) {
        rockatk2.bearing = -60;
        rockatk2.applyForce(1000);
        print("Thrown");
        P2HasAbility = false;
        rockatk2.scale++
      } else if (player2.mirror.x == true) {
        rockatk2.bearing = -150;
        rockatk2.applyForce(1000);
        print("eruigh");
        P2HasAbility = false;
        rockatk2.scale++
      }
    }
    if (P2HasAbility == true && AbilitySelect == 2) {
      if (player2.mirror.x == false) {
        SCatk2.vel.x = SCatk2.vel.x + 18;
        P2HasAbility = false;
        SCatk2.scale ++
      } else if (player2.mirror.x == true) {
        SCatk2.vel.x = SCatk2.vel.x - 18;
        P2HasAbility = false;
        SCatk2.scale ++
      }
    }
  } else {
    player2.vel.x = 0;
  }

  if (
    rockatk2.y >= 730 &&
    rockatk2.vel.x == 0 &&
    P2HasAbility == false &&
    rockatk2.overlapping(walkable)
  ) {
    print("rock removed");
    rockatk2.life = 200;
  }

  if (rockatk2.overlaps(player1)) {
    // rockatk1.vel.x=0
    DMG1 += 50;
    print("ran");
    rockatk2.life = 30;
  }

  if (SCatk2.overlaps(player1)) {
    // rockatk1.vel.x=0
    DMG1 += 60;
    print("ran");
    SCatk2.life = 45;
    SCatk2.vel.x = 0;
  }

  // if (walkable.colliding(player2)) {
  //   //CURRENT COLLISION MECHANIC
  //   if (kb.presses("arrowUP")) {
  //     player2.vel.y = -7;
  //   }
  // }

  // if (kb.pressing("arrowLEFT")) {
  //   player2.vel.x = -5;
  // } else if (kb.pressing("arrowRIGHT")) {
  //   player2.vel.x = 5;
  // } else if (kb.pressing("arrowDOWN")) {
  //   player2.vel.y = 10;
  // } else if (kb.pressed("m") && !punchActive2 && punchTimer2 == 0) {
  //   // Check if punch is not active and cooldown is over
  //   P2Punch.visible = true;
  //   punchActive2 = true; // Set punch as active
  //   punchTimer2 = punchCooldown2; // Reset the cooldown timer
  // } else {
  //   {
  //     player2.vel.x = 0;
  //   }
  // }
  //------------------Check if punch overlaps with player2 and punch is active

  if (P2Punch.overlapping(player1) && punchActive2) {
    DMG1 += 50; // Apply damage
    punchActive2 = false; // Reset punch flag
  }

  //----------------- Decrement punch cooldown timer if it's active
  if (punchTimer2 > 0) {
    punchTimer2--;
  }

  if (frameCount % 130 == 0) {
    P2Punch.visible = false;
    punchActive2 = false; // Reset punch flag
  }

  //COMENTED OUT STUFF HREE

  // Reset player1 position if it goes out of bounds
  if (player1.y > 850) {
    player1.x = 840;
    player1.y = 0;
    DMG1 = DMG1 + 50;
  }

  // Reset player2 position if it goes out of bounds
  if (player2.y > 850) {
    player2.x = 840;
    player2.y = 0;
    DMG2 = DMG2 + 50;
  }

  //---------------------------------------------------Abilities Logic

  if (frameCount % 600 == 0 && AbilitySpawned == false) {
    AbilityBlock = new Sprite(int(random(750, 950)), 0);
    AbilityBlock.image = AbilityBlockImg;
    AbilityBlock.rotationLock = true;
    AbilityBlock.h = TileSize;
    AbilityBlock.w = TileSize;
    AbilitySpawned = true;

    AbilitySelect = int(random(1, 1));
    print("Spawned Ability");
    print(AbilitySelect);
  }

  if (player1.overlaps(AbilityBlock) && P1HasAbility == false) {
    P1HasAbility = true;
    AbilitySpawned = false;
    AbilityBlock.remove();

    if (AbilitySelect == 1) {
      rockatk1 = new Sprite();
      rockatk1.collider = "d";
      rockatk1.rotationLock = true;
      rockatk1.h = 30;
      rockatk1.w = 30;
      rockatk1.image = Rock;
      rockatk1.overlaps(player1);
      rockatk1.overlaps(player2);
      rockatk1.overlaps(walkable);
    } else if (AbilitySelect == 2) {
      SCatk1 = new Sprite();
      SCatk1.collider = "k";
      SCatk1.rotationLock = true;
      SCatk1.h = 30;
      SCatk1.w = 30;
      SCatk1.image = Scissors;
      SCatk1.overlaps(player1);
      SCatk1.overlaps(player2);
      // SCatk1.overlaps(walkable);
    } else if (AbilitySelect == 3) {
      Patk1 = new Sprite();
      Patk1.collider = "k";
      Patk1.rotationLock = true;
      Patk1.h = 30;
      Patk1.w = 30;
      Patk1.image = Paper;
      Patk1.overlaps(player1);
      Patk1.overlaps(player2);
      DMG1 = DMG1 - 25;
      Patk1.life = 45;
      P1HasAbility = false;
      Patk1.x = player1.x + 5;
      Patk1.y = player1.y;
    }
  }

  if (player2.overlaps(AbilityBlock) && P2HasAbility == false) {
    P2HasAbility = true;
    AbilitySpawned = false;
    AbilityBlock.remove();

    if (AbilitySelect == 1) {
      rockatk2 = new Sprite();
      rockatk2.collider = "d";
      rockatk2.rotationLock = true;
      rockatk2.h = 30;
      rockatk2.w = 30;
      rockatk2.image = Rock;
      rockatk2.overlaps(player1);
      rockatk2.overlaps(player2);
      rockatk2.overlaps(walkable);
    } else if (AbilitySelect == 2) {
      SCatk2 = new Sprite();
      SCatk2.collider = "k";
      SCatk2.rotationLock = true;
      SCatk2.h = 30;
      SCatk2.w = 30;
      SCatk2.image = Scissors;
      SCatk2.overlaps(player1);
      SCatk2.overlaps(player2);
      // SCatk1.overlaps(walkable);
    } else if (AbilitySelect == 3) {
      Patk2 = new Sprite();
      Patk2.collider = "k";
      Patk2.rotationLock = true;
      Patk2.h = 30;
      Patk2.w = 30;
      Patk2.image = Paper;
      Patk2.overlaps(player1);
      Patk2.overlaps(player2);
      DMG1 = DMG1 - 25;
      Patk2.life = 45;
      P2HasAbility = false;
      Patk2.x = player2.x + 5;
      Patk2.y = player2.y;
    }
  }

  if (P1HasAbility == true) {
    if (AbilitySelect == 1) {
      rockatk1.x = player1.x + 10;
      rockatk1.y = player1.y + 20;
      rockatk1.vel.x = 0;
      rockatk1.vel.y = 0;
    }
    if (AbilitySelect == 2) {
      SCatk1.x = player1.x;
      SCatk1.y = player1.y;
      SCatk1.scale = 0.5
    }
  }
  if (P2HasAbility == true) {
    if (AbilitySelect == 1) {
      rockatk2.x = player2.x;
      rockatk2.y = player2.y;
      rockatk2.vel.x = 0;
      rockatk2.vel.y = 0;
    }
    if (AbilitySelect == 2) {
      SCatk2.x = player2.x;
      SCatk2.y = player2.y;
      SCatk2.scale = 0.5
    }

    //prevent rock sprite from going off floor
    if (rockatk1.y > 730) {
      rockatk1.y = 730;
      rockatk1.vel.x = 0;
    }
  }
  //-------------------------------------------------------------------------------------------ONLY FOR TUTORIAL SCREEN
  if (MapNum == 10) {
    //don't draw health bars and GameOver screen

    //draw back button only for tutorial map

    //back button
    textSize(50);
    fill(225);
    rect(60, 20, 200, 50);
    fill(0);
    text("BACK", 100, 60);

    if (
      mouseX > 50 &&
      mouseX < 260 &&
      mouseY > 20 &&
      mouseY < 70 &&
      mouseIsPressed
    ) {
      MapDrawn = false;
      world.autoStep = false;
      stroke(0)
      //resets dialogue variables on back button press
      GoUp = 0;
      GoUp2 = 0;
      diatext1 = "Hi! Welcome to the tutorial for ____.";
      c1 = 0;
      diatext2 = "Lets begin by moving.";
      c2 = 0;
      diatext3 =
        "use the A/LeftArrowKey to move left, and D/RightArrowKey to move right. ";
      c3 = 0;
      diatext4 = "Great Job! next, try jumping by pressing W/UpArrowKey";
      c4 = 0;
      diatext5 = "Nice!! Next try DownSlamming by clicking s while in the air!";
      c5 = 0;
      diatext6 = "Wow, you must be an expert!";
      c6 = 0;
      diatext7 = "Try pressing c/M to use a basic attack";
      c7 = 0;
      diatext8 = "Fantastic!!";
      c8 = 0;
     diatext9 = "Next, move to the ability block"
     c9 = 0
     diatext10 = "Now that you have the ability, press v/n to use it!"
     c10 = 0
     diatext11 = "Awesome! you have now completed the tutorial"
     c11 = 0
     diatext12 = "When you're done practising click the back button at the top."
     c12 = 0
      
      

      P1HasAbility=false
      P2HasAbility=false
      // walkable.visible = false;
      player1.visible = false;
      P1Punch.visible = false;
      player2.visible = false;
      P2Punch.visible = false;

      screen = "0";
    }
    //TUTORIAL DIALOGUE
    //dialogue
    rectMode(CENTER);
    textAlign(CENTER);
    fill(0);
    stroke(255);
    strokeWeight(5);
    rect(800, 120, 950, 150);
    GoUp++;

    fill(255);
    strokeWeight(2);
    textSize(25);
    textFont(PixelFont);
    text(diatext1.substring(0, c1 + 1), 800, 130);

    c1 = c1 + 0.25;

    //to start next dialogue
    if (GoUp >= 400) {
      diatext1 = " ";
      text(diatext2.substring(0, c2 + 1), 800, 130);
      c2 = c2 + 0.25;
    }
    if (GoUp>650) {
      diatext2 = " ";
      text(diatext3.substring(0, c3 + 1), 800, 130);
      c3 = c3 + 0.25;

      //FIX THIS PART
      if (
        kb.pressed("a") ||
        kb.pressed("d") ||
        kb.pressed("arrowRIGHT") ||
        kb.pressed("arrowLEFT")
      ) {
        diatext3 = " ";
        //   text(diatext4.substring(0, c4 + 1), 800, 130);
        // c4=c4+0.25
      }

      if (diatext3 == " ") {
        text(diatext4.substring(0, c4 + 1), 800, 130);
        c4 = c4 + 0.25;
        if (kb.pressed("w")) {
          diatext4 = " ";
        }
        if (diatext4 == " ") {
          text(diatext5.substring(0, c5 + 1), 800, 130);
          c5 = c5 + 0.25;
          if (
            (kb.pressed("w") && kb.pressing("s")) ||
            (kb.pressed("arrowUP") && kb.pressing("arrowDOWN"))
          ) {
            diatext5 = " ";
          }
        }
      }
      if (diatext5 == " ") {
        text(diatext6.substring(0, c6 + 1), 800, 130);
        c6 = c6 + 0.25;
        GoUp2++;
      }
      if (GoUp2 > 185) {
        diatext6 = " ";
      }
      if (diatext6 == " ") {
        text(diatext7.substring(0, c7 + 1), 800, 130);
        c7 = c7 + 0.25;
        if (kb.pressed("c") || kb.pressed("m")) diatext7 = " ";
      }
      if (diatext7 == " ") {
        text(diatext8.substring(0, c8 + 1), 800, 130);
        c8 = c8 + 0.25;
        GoUp3++
      }
      if (GoUp3 > 185){
        diatext8 = " "
        text(diatext9.substring(0, c9 + 1), 800, 130);
        c9 = c9+ 0.25;
      
      
      if (P1HasAbility == true || P2HasAbility == true){
        diatext9 = " "
        text(diatext10.substring(0, c10 + 1), 800, 130);
        c10 = c10+ 0.25;
        if (kb.presses("v")||kb.pressed("n")){
        diatext10 = " "
        
          print("DIATEXT WORK PELASE")
        }
      }
      }
      
        if(diatext10==" "){
        text(diatext11.substring(0, c11 + 1), 800, 130);
        c11 = c11+ 0.25;
          GoUp4++
        }
      
    }

    if (GoUp4 > 500){
        diatext11 = " "
        text(diatext12.substring(0, c12 + 1), 800, 130);
        c12 = c12+ 0.25;
    }
    
  } else {
    //player 1 health
    fill(160, 20, 20);
    rect(50, 50, 400, 50);

    fill(80, 210, 30);
    rect(50, 50, 400 - DMG1, 50);

    //player 2 health
    fill(160, 20, 20);
    rect(1230, 50, 400, 50);

    fill(80, 210, 30);
    rect(1230, 50, 400 - DMG2, 50);

    //print("before if" + DMG1, screen, winner);

    if (DMG1 >= 400) {
      winner = "PLAYER 2";
      screen = "3";
      // print("in first if" + DMG1, screen, winner);
    }

    if (DMG2 >= 400) {
      winner = "PLAYER 1";
      screen = "3";
      //  print("in second if" + DMG2, screen, winner);
    }
  }
  //  print("outside of if" + screen);
}
//--------------------------------------------------------------------------------------------------------------------------------------------
function mousePressed() {
  if (
    mouseX > 763 &&
    mouseX < 913 &&
    mouseY > 163 &&
    mouseY < 292 &&
    screen == "1"
  ) {
    // MapNum = MapNum + 1;
    MapNum++;
    print(screen);
  }
  // 485 610
  if (
  mouseX > 763 &&
  mouseX < 913 &&
  mouseY > 485 &&
  mouseY < 610 &&
    screen == "1"
  ){
    MapNum--;
    print(screen)
  }
  if(MapNum < 1){
    MapNum = 5;
  }
}
//--------------------------------------------------------------------------------------------------------------------------------------------
function draw() {
  // Clear the canvas on every update of draw function (60/per-second) for better performance (Hopefully)

  // Check the screen state and call respective functions
  if (screen == "0") {
    clear();
    MainMenu();
  } else if (screen == "1") {
    clear();
    MapSelect();
  } else if (screen == "2") {
    clear();
    PlayerMapInit(); // starts game
  } else if (screen == "3") {
    clear();
    GameOver();
  } else if (screen == "4") {
    clear();
    SettingsScreen();
  }

  //print(screen);
  //  print(punchActive1, punchActive2, MapDrawn, MapNum, screen);
  //player1.debug = true;
  // print(
  //   "in draw dmg1 is " +
  //     DMG1 +
  //     " screen is " +
  //     screen +
  //     " winner is " +
  //     winner +
  //     background
  // );

  //  print(mouseX, mouseY);

  // Draw the label
  fill(255);
  textSize(16);
  textAlign(CENTER);
  text(label, width / 2, height - 200);
}
// Get a prediction for the current video frame
function classifyVideo() {
  flippedVideo = ml5.flipImage(video);
  classifier.classify(flippedVideo, gotResult);
  flippedVideo.remove();
}

// When we get a result
function gotResult(error, results) {
  // If there is an error
  if (error) {
    console.error(error);
    return;
  }
  // The results are in an array ordered by confidence.
  // console.log(results[0]);
  label = results[0].label;
  // Classifiy again!
  classifyVideo();
}