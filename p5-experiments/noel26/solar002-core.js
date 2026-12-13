
let dx, dy, angle, dxinc, dyinc, angleinc
function solar() {
    stroke(0, 0, 100)
    // rect(leftmargin,topmargin,actualwidth,actualheight)
    let cx = w * 0.5
    let cy = h * 0.5
    dx = actualwidth
    dy = actualheight
    angle = 17
    angleinc = random(2, 7)
    dxinc = random(1, 1.4)
    dyinc = dxinc + random(1.2, 2.1)
    let knobs="dxinc: "+dxinc+"; dyinc: "+dyinc
    fill(0,0,100)
    textSize(12)
    text(knobs,leftmargin,42);console.log(knobs)
    noFill()
    push()
    translate(cx, cy)
    for (let a = 0; a < 17; a++) {
        rotate(angle)
        dx = dx * 0.89
        dy = dy * 0.955
        for (let i = 0; i < 11; i++) {
            ellipse(0, 0, dx, dy)
            dy -= dyinc
            dx -= dxinc
        }
    }
    pop()

}

