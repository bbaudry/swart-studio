let resx,resy,grid,xoff,xinc,centrex,centrey,rayon

function solar() {
    xoff=0.0
    xinc=0.042
    centrex=w*0.5
    centrey=h*0.5
    rayon=actualwidth*0.4
    resx=47
    resy=42//Math.floor(random(31,42))
    initgrid()
    drawgrid()
}

function drawgrid(){
    let tile
    for(index in grid){
        tile=grid[index]
        inCircle(tile)?chiharu(tile,5):chiharu(tile,5)
    }
}

/** 
 * random red threads in the card. tribute to chiharu shiota
 * grid with randomly chosen resolution; central points of the cells are saved, shuffled and connected with a single continuous lines
 * @returns an array of random numbers generated to draw the piece
 */
function chiharu(tile,res) {
    let stepx = tile.upright.x-tile.upleft.x
    let d=dist(tile.cx,tile.cy,centrex,centrey)
    let maxd=dist(leftmargin,topmargin,centrex,centrey)
    ratio=map(d,0,maxd,-0.8,0.3)
    let pad = stepx * ratio
    let arete = stepx - 2 * pad
    let step = arete / res
    let x, y, cx, cy, anchors, horizon
    anchors = []
    push()
    translate(tile.upleft.x+pad, tile.upleft.y+pad)
    random() < 0.5 ? horizon = true : horizon = false
    noise(xoff)<0.5? horizon = true : horizon = false; xoff+=xinc
    for (let i = 0; i < res; i++) {
        if (horizon) {
            y = i * step
            cy = y + step / 2
        }
        else {
            x = i * step
            cx = x + step / 2
        }
        for (let j = 0; j < res; j++) {
            if (horizon) {
                x = j * step
                cx = x + step / 2
            }
            else {
                y = j * step
                cy = y + step / 2
            }
            anchors.push(createVector(cx, cy))
        }
    }
    // shuffle the points. rate controls the amount of shuffling, pass multiple times to account for the small variations of noise
    let randanchors = anchors
    // let rate = Math.floor(3+noise(xoff)*7) * randanchors.length
    let rate = ratio*11 * randanchors.length
    for (var i = rate; i > 0; i--) {
        var j = Math.floor(noise(xoff) * (randanchors.length)); xoff += xinc
        var k = Math.floor(noise(xoff) * (randanchors.length)); xoff += xinc
        var temp = randanchors[k];
        randanchors[k] = randanchors[j];
        randanchors[j] = temp;
    }
    // connect points with a single red line
    stroke(0, 0, 0)
    beginShape()
    for (let i = 0; i < anchors.length; i++) {
        vertex(randanchors[i].x, randanchors[i].y)
    }
    endShape()
    pop()
}

function initgrid(){
    let stepx,stepy,x,y,pt1,pt2,pt3,pt4
    stepx=actualwidth/resx
    stepy=actualheight/resy
    grid=[]
    for(let i=0;i<resx;i++){
        for(let j=0;j<resy;j++){
            x=leftmargin+i*stepx
            y=topmargin+j*stepy
            pt1=createVector(x,y)
            x=leftmargin+i*stepx+stepx
            y=topmargin+j*stepy
            pt2=createVector(x,y)
            x=leftmargin+i*stepx+stepx
            y=topmargin+j*stepy+stepy
            pt3=createVector(x,y)
            x=leftmargin+i*stepx
            y=topmargin+j*stepy+stepy
            pt4=createVector(x,y)
            grid.push(new Cellule(pt1,pt2,pt3,pt4))
        }
    }
}

function showgrid(){
    let cell
    for(index in grid){
        cell=grid[index]
        quad(
            cell.upleft.x,
            cell.upleft.y,
            cell.upright.x,
            cell.upright.y,
            cell.downright.x,
            cell.downright.y,
            cell.downleft.x,
            cell.downleft.y,
        )
    }
}

function inCircle(cell){
    let dedans
    dist(cell.cx,cell.cy,centrex,centrey)<rayon?dedans=true:dedans=false
    return dedans
}

class Cellule {
    constructor(pt1, pt2, pt3, pt4) {
        this.upleft = pt1
        this.upright = pt2
        this.downright = pt3
        this.downleft = pt4
        this.cx = pt1.x + (pt2.x-pt1.x)*0.5
        this.cy = pt1.y + (pt4.y-pt1.y)*0.5
    }
}
