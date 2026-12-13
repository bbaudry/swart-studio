
function solar() {
    let cx = w * 0.5
    let cy = h * 0.5
    let dx = actualwidth
    let dy = actualheight
    let angle = 23
    let dxinc = random(0.7,0.9)//random(1.2, 1.4)
    let dyinc = dxinc + random(1, 1.5)//+ random(1.7, 2.1)
    push()
    translate(cx, cy)
    for (let a = 0; a < 15; a++) {
        rotate(angle)
        for (let i = 0; i < 23; i++) {
            ellipse(0, 0, dx, dy)
            dy -= dyinc
            dx -= dxinc
        }
        dx = dx * 0.91
        dy = dy * 0.98
    }
    pop()
}

