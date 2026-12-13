
var w, h
var cnv
var leftmargin, rightmargin, topmargin, bottommargin, actualheight, actualwidth, penwidth
var sourcecode
var font
var fSize = 17
var artname = "solar002"

function preload() {
        sourcecode = loadStrings(artname+'-core.js');
        font = loadFont("../fonts/1CamBam_Stick_4.ttf");

}
function setup() {
    // create a square canvas of 28x28 cm and margins to draw a square piece of 20x20 cm; 4cm on each will be for margin + passe-partout
    w = Math.floor(96*280/25.4)
    h = Math.floor(96*280/25.4)
    cnv = createCanvas(w, h, SVG).mousePressed(savesvg);
    //cnv = createCanvas(w, h).mousePressed(savepng);
    centerCanvas();
    angleMode(DEGREES)
    leftmargin = Math.floor(96*42/25.4)
    rightmargin = Math.floor(96*238/25.4)
    topmargin = Math.floor(96*42/25.4)
    bottommargin = Math.floor(96*238/25.4)
    actualwidth = rightmargin - leftmargin
    actualheight = bottommargin - topmargin
    colorMode(HSB, 360, 100, 100, 250);
    //96*0.2/25.4 : 0.2mm is the width of a fineliner
    //0.04 * 96 : 0.04 inch is 1 mm, the width of stabilo 68/32
    penwidth =96*0.2/25.4 //0.2mm 
    strokeWeight(penwidth)
}

function savesvg() {
    save(artname+".svg");
}


function savepng() {
    save(artname+".png");
}


function centerCanvas() {
    var x = (windowWidth - w) / 2;
    var y = (windowHeight - h) / 2;
    cnv.position(x, y);
}


function draw() {
    background(0, 0, 100)
    stroke(0,0,0,100)
    let x=Math.floor(96*40/25.4)
    let y=Math.floor(96*40/25.4)
    let arete=Math.floor(96*200/25.4)
    rect(x,y,arete,arete)
    noFill()
    stroke(0,0,0)
    solar()
    textSize(13)
    let credits="ellipsis 2026.12 :: al.my.re"
    text(credits,rightmargin-textWidth(credits),bottommargin-11)
    noLoop()
}