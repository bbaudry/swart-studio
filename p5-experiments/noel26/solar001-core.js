let cx,cy
let resx, resy, stepx, stepy

function solar(){
    push()
    translate(leftmargin,topmargin)
    rect(0,0,actualwidth,actualheight)
    cx=Math.floor(actualwidth*0.5)
    cy=Math.floor(actualheight*0.5)
    let d=Math.floor(actualwidth*0.8)
    ellipse(cx,cy,7,7)
    ellipse(cx,cy,d,d)
    resx=11
    resy=11
    stepx=Math.floor(actualwidth/resx)
    stepy=Math.floor(actualheight/resy)
    initgrid()
    viewgrid()
    pop()
}

grid=[]

class Case{
    constructor(pt1,pt2,pt3,pt4){
        this.upleft=pt1
        this.upright=pt2
        this.downright=pt3
        this.downleft=pt4
    }

}

function initgrid(){
    for(let i=0;i<resx;i++){
        for(let j=0;j<resy;j++){
            let pt1=createVector(i*stepx,j*stepy)
            let pt2=createVector((i+1)*stepx,j*stepy)
            let pt3=createVector((i+1)*stepx,(j+1)*stepy)
            let pt4=createVector(i*stepx,(j+1)*stepy)
            let c=new Case(pt1,pt2,pt3,pt4)
            grid.push(c)
        }
    }
}

function viewgrid(){
    
    for(let ind in grid){
        quad(grid[ind].upleft.x,grid[ind].upleft.y,
            grid[ind].upright.x,grid[ind].upright.y,
            grid[ind].downright.x,grid[ind].downright.y,
            grid[ind].downleft.x,grid[ind].downleft.y
        )
    }
}