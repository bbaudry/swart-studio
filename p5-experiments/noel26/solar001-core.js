let cx, cy
let resx, resy, diam, stepx, stepy

function solar() {
    push()
    translate(leftmargin, topmargin)
    //rect(0,0,actualwidth,actualheight)
    resx = 21
    resy = 11
    stepx = Math.floor(actualwidth / resx)
    stepy = Math.floor(actualheight / resy)
    cx = Math.floor(resx * 0.5 * stepx)
    cy = Math.floor(resy * 0.5 * stepy)
    diam = Math.floor(actualwidth * 0.9)
    //ellipse(cx, cy, 7, 7)
    //ellipse(cx, cy, diam, diam)
    init_misaligned_grid()
    draw_misaligned_grid()
    pop()
}

grid = []

class Case {
    constructor(pt1, pt2, pt3, pt4) {
        this.upleft = pt1
        this.upright = pt2
        this.downright = pt3
        this.downleft = pt4
    }

}

function init_misaligned_grid() {
    let offset = stepx * 1.5
    let freex, freey, x1, y1, x2, y2, x3, y3, x4, y4, pt1, pt2, pt3, pt4
    for (let i = 0; i < resx; i++) {
        freex = random(-offset, offset)
        for (let j = 0; j < resy; j++) {
            freey = random(-offset, offset)
            //handle the special case of top row and left column where offset should be positive, else weird side effect on second row
            if (i == 0) { freex = Math.abs(freex) }
            if (j == 0) { freey = Math.abs(freey) }
            //upleft
            i != 0 ? x1 = grid[(i - 1) * resy + j].upright.x : x1 = 0
            j != 0 ? y1 = grid[i * resy + (j - 1)].downleft.y : y1 = 0
            pt1 = createVector(x1, y1)
            if (j != 0 && y1 < 0) { console.log("y1: " + y1 + "; i: " + i + "; j: " + j) }
            //upright
            i != resx - 1 ? x2 = i * stepx + freex : x2 = resx * stepx
            j != 0 ? y2 = grid[i * resy + (j - 1)].downright.y : y2 = 0
            pt2 = createVector(x2, y2)
            if (j != 0 && y2 < 0) { console.log("y2: " + y2 + "; i: " + i + "; j: " + j) }
            //downright
            i != resx - 1 ? x3 = i * stepx + freex : x3 = resx * stepx
            j != resy - 1 ? y3 = j * stepy + freey : y3 = resy * stepy
            pt3 = createVector(x3, y3)
            //downleft
            i != 0 ? x4 = grid[(i - 1) * resy + j].downright.x : x4 = 0
            j != resy - 1 ? y4 = j * stepy + freey : y4 = resy * stepy
            pt4 = createVector(x4, y4)
            let c = new Case(pt1, pt2, pt3, pt4)
            grid.push(c)
        }
    }
}


function draw_misaligned_grid() {
    let x1, y1, x2, y2, x3, y3, x4, y4, ox, oy, dx, dy, density, centerx, centery, angle
    let xoff=0
    let xinc=0.001
    angle = 11
    for (let ind in grid) {
        x1 = grid[ind].upleft.x
        y1 = grid[ind].upleft.y
        x2 = grid[ind].upright.x
        y2 = grid[ind].upright.y
        x3 = grid[ind].downright.x
        y3 = grid[ind].downright.y
        x4 = grid[ind].downleft.x
        y4 = grid[ind].downleft.y
        centerx = x1 + (x2 - x1) * 0.5
        centery = y3
        dist(centerx, centery, cx, cy) < diam * 0.5 ? density = 0.03 : density = 0.05
        density = 0.04
        for (let t = 0; t < 1; t += density) {
            ox = x1//lerp(x1,x4,t)
            oy = lerp(y1, y4, t)
            dx = x2//lerp(x2,x3,t)
            dy = lerp(y2, y3, t)
            if (dist(centerx, centery, cx, cy) < diam * 0.5) {
                push()
                translate(centerx, centery)
                if (centerx < cx) {
                    centery < cy ? rotate(-angle) : rotate(180 + angle)
                    angle += noise(xoff);xoff+=xinc//0.02
                }
                else {
                    centery < cy ? rotate(angle) : rotate(180 - angle)
                    angle -= noise(xoff);xoff+=xinc//0.02
                }
                line(-(x2 - x1) * 0.5, 0, (x2 - x1) * 0.5, 0)
                pop()
            }
            else {
                if (random() < 0.9) {
                    let a = acos((Math.abs(centerx - cx)) / dist(centerx, centery, cx, cy));
                    centerx < cx ? a = 180 - a : a = a
                    centery < cy ? a = 360 - a : a = a
                    let b=map(a,0,360,40,50)
                    let ryoji = dist(centerx, centery, cx, cy) *0.9//* random(0.21, 0.42)
                    let vera = cx + ryoji * cos(a)
                    let molnar = cy + ryoji * sin(a)
                    //line(centerx,centery,vera,molnar)

                    // push()
                    // translate(centerx,centery)
                    // rotate(b)
                    // line(-(x2 - x1) * 0.5, 0, (x2 - x1) * 0.5, 0)
                    // pop()
                }
            }
            centery = oy
            //dist(centerx, centery, cx, cy) < diam * 0.5 ? density = 0.03 : density = 0.05
        }
    }
}


// init totally regular grid
function initgrid() {
    for (let i = 0; i < resx; i++) {
        for (let j = 0; j < resy; j++) {
            let pt1 = createVector(i * stepx, j * stepy)
            let pt2 = createVector((i + 1) * stepx, j * stepy)
            let pt3 = createVector((i + 1) * stepx, (j + 1) * stepy)
            let pt4 = createVector(i * stepx, (j + 1) * stepy)
            let c = new Case(pt1, pt2, pt3, pt4)
            grid.push(c)
        }
    }
}
// view totally regular grid
function viewgrid() {
    for (let ind in grid) {
        quad(grid[ind].upleft.x, grid[ind].upleft.y,
            grid[ind].upright.x, grid[ind].upright.y,
            grid[ind].downright.x, grid[ind].downright.y,
            grid[ind].downleft.x, grid[ind].downleft.y
        )
    }
}