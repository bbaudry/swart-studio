let resx, resy, grid, xoff, xinc, centrex, centrey, rayon

/*different configurations of the alsgorithm that I like
this one was plotted with solar004.svg
xinc = 0.42 
resx = 47
resy = 42
inCircle(tile)?chiharu(tile,5):chiharu(tile, 5)
padratio = map(d, 0, maxd, -0.7, 0.2) 
rate = 3 

this one was plotted with solar004b.svg; more dense than the previous because padratio has a more narrow target range
xinc = 0.02 
resx = 29
resy = 29
inCircle(tile)?chiharu(tile,6):chiharu(tile, 7)
padratio = map(d, 0, maxd, -0.4, 0.1) 
rate = Math.floor(map(d, 0, maxd, 2,64)) 
*/

function solar() {
    xoff = 0.0
    xinc = 0.08  //core
    centrex = w * 0.5
    centrey = h * 0.5
    rayon = actualwidth * 0.4
    resx = 19 //core
    resy = 19 //core
    initgrid()
    drawgrid()
}

function drawgrid() {
    let tile
    for (index in grid) {
        tile = grid[index]
        inCircle(tile)?chiharu(tile,4):chiharu(tile, 7) //core (density in or out of the circle)
    }
}

/** 
 * random red threads in the card. tribute to chiharu shiota
 * grid with randomly chosen resolution; central points of the cells are saved, shuffled and connected with a single continuous lines
 * @returns an array of random numbers generated to draw the piece
 */
function chiharu(tile, resolution) {
    let side = tile.upright.x - tile.upleft.x
    let d = dist(tile.cx, tile.cy, centrex, centrey)
    let maxd = dist(leftmargin, topmargin, centrex, centrey)
    let padratio = map(d, 0, maxd, -0.35, 0.2) //core (destination range for the mapping)
    resolution = Math.floor(map(d, 0, maxd, 4, 10))
    let pad = side * padratio
    let actualside = side - 2 * pad
    let step = actualside / resolution
    let x, y, cx, cy, anchors, horizon
    anchors = []
    push()
    translate(tile.upleft.x + pad, tile.upleft.y + pad)
    random() < 0.5 ? horizon = true : horizon = false
    noise(xoff) < 0.5 ? horizon = true : horizon = false; xoff += xinc
    for (let i = 0; i < resolution; i++) {
        if (horizon) {
            y = i * step
            cy = y + step / 2
        }
        else {
            x = i * step
            cx = x + step / 2
        }
        for (let j = 0; j < resolution; j++) {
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
    let rate = 7//Math.floor(3+noise(xoff)*7) * randanchors.length
    rate = Math.floor(map(d, 0, maxd, 2,17)) //core (strategy to compute the rate)
    
    let rateoff=random(100)
    let rateoffinc=0.042
    for (var i = rate; i > 0; i--) {
        var j = Math.floor(noise(rateoff) * (randanchors.length)); rateoff += rateoffinc
        var k = Math.floor(noise(rateoff) * (randanchors.length)); rateoff += rateoffinc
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

function initgrid() {
    let stepx, stepy, x, y, pt1, pt2, pt3, pt4
    stepx = actualwidth / resx
    stepy = actualheight / resy
    grid = []
    for (let i = 0; i < resx; i++) {
        for (let j = 0; j < resy; j++) {
            x = leftmargin + i * stepx
            y = topmargin + j * stepy
            pt1 = createVector(x, y)
            x = leftmargin + i * stepx + stepx
            y = topmargin + j * stepy
            pt2 = createVector(x, y)
            x = leftmargin + i * stepx + stepx
            y = topmargin + j * stepy + stepy
            pt3 = createVector(x, y)
            x = leftmargin + i * stepx
            y = topmargin + j * stepy + stepy
            pt4 = createVector(x, y)
            grid.push(new Cellule(pt1, pt2, pt3, pt4))
        }
    }
}

function showgrid() {
    let cell
    for (index in grid) {
        cell = grid[index]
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

function inCircle(cell) {
    let dedans
    dist(cell.cx, cell.cy, centrex, centrey) < rayon ? dedans = true : dedans = false
    return dedans
}

class Cellule {
    constructor(pt1, pt2, pt3, pt4) {
        this.upleft = pt1
        this.upright = pt2
        this.downright = pt3
        this.downleft = pt4
        this.cx = pt1.x + (pt2.x - pt1.x) * 0.5
        this.cy = pt1.y + (pt4.y - pt1.y) * 0.5
    }
}
