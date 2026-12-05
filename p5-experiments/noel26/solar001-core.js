let cx,cy
let resx, resy, stepx, stepy

function solar(){
    push()
    translate(leftmargin,topmargin)
    //rect(0,0,actualwidth,actualheight)
    resx=12
    resy=12
    stepx=Math.floor(actualwidth/resx)
    stepy=Math.floor(actualheight/resy)
    cx=Math.floor(resx*0.5*stepx)
    cy=Math.floor(resy*0.5*stepy)
    let d=Math.floor(actualwidth*0.8)
    ellipse(cx,cy,7,7)
    ellipse(cx,cy,d,d)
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
    let offset=42
    for(let i=0;i<resx;i++){
        let freex=random(-offset,offset)
        for(let j=0;j<resy;j++){
            console.log("i: "+i+", j: "+j)
            let c = grid[i*resy+j]
            let freey=random(-offset,offset)
            if(i!=0){c.upleft.x=grid[(i-1)*resy+j].upright.x}
            if(j!=0){c.upleft.y=grid[i*resy+(j-1)].downleft.y}

            if(i!=resx-1){c.upright.x+=freex}
            if(j!=0){c.upright.y=grid[i*resy+(j-1)].downright.y}


            if(i!=resx-1){c.downright.x+=freex}
            if(j!=resy-1){c.downright.y+=freey}

            if(i!=0){c.downleft.x=grid[(i-1)*resy+j].downright.x}
            if(j!=resy-1){c.downleft.y+=freey}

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