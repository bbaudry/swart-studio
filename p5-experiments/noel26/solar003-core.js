let resx,resy,grid,xoff,xinc,cx,cy,rayon

function solar() {
    xoff=0.0
    xinc=0.001
    cx=w*0.5
    cy=h*0.5
    rayon=actualwidth*0.4
    resx=11
    resy=11

    // test()
    // ellipse(cx,cy,rayon*2,rayon*2)
    initgrid()
    //showgrid()
    for(let i=0;i<grid.length*2;i++){
        updateunecase()
    }
    drawgrid()
}

function test(){
    let x1,y1,x2,y2,x3,y3,x4,y4
    x1=leftmargin+100
    y1=topmargin+100
    x2=x1+100
    y2=y1
    x3=x2
    y3=y2+150
    x4=x1
    y4=y3
    quad(x1,y1,x2,y2,x3,y3,x4,y4)
}



function updateunecase(){
    let stepx,stepy,index,unecase,left,top,right,below,dice,ratio
    stepx=actualwidth/resx
    stepy=actualheight/resy
    index=Math.floor(random(grid.length))
    unecase=grid[index]
    // is there a case on the left of grid[index]
    index-resy>0?left=true:left=false
    // is there a case on top of grid[index]
    index%resy>0?top=true:top=false
    // is there a case on the riight of grid[index]
    index+resy<grid.length?right=true:right=false
    // is there a case on below grid[index]
    index%resy<stepy-1?below=true:below=false
    // choose direction for update
    dice=Math.floor(random(4))
    ratio=noise(xoff);xoff+xinc
    // let d=dist(unecase.cx,unecase.cy,cx,cy)
    // let maxd=dist(leftmargin,topmargin,cx,cy)
    // ratio=map(d,0,maxd,0,0.8);console.log(ratio)
    off=ratio*stepx
    switch (dice){
        case 0: //push left
            if(left){
                if(unecase.upleft.x-off>leftmargin){
                    unecase.upleft.x-=off
                    unecase.downleft.x-=off
                    grid[index-resy].upright.x-=off
                    grid[index-resy].downright.x-=off
                }
            }
            break;
        case 1: //push right
            if(right){
                if(unecase.upright.x+off<rightmargin){
                    unecase.upright.x+=off
                    unecase.downright.x+=off
                    grid[index+resy].upleft.x+=off
                    grid[index+resy].downleft.x+=off
                }
            }
            break;
        case 2: //push up
            if(top){
                if(unecase.upright.y-off>topmargin){
                    unecase.upright.y-=off
                    unecase.upleft.y-=off
                    grid[index-1].downright.y-=off
                    grid[index-1].downleft.y-=off
                }
            }
            break;
        case 3: //push down
            if(below){
                if(unecase.downright.y+off<bottommargin){
                    unecase.downleft.y+=off
                    unecase.downright.y+=off
                    grid[index+1].upleft.y+=off
                    grid[index+1].upright.y+=off
                }
            }
            break;
    }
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
        ellipse(cell.cx,cell.cy,5,5)
    }
}


function drawgrid(){
    let cell
    for(index in grid){
        cell=grid[index]
        inCircle(cell)?hachure(cell,2.8):hachure(cell,5.7)
        //if(inCircle(cell)){ellipse(cell.cx,cell.cy,2,2)}
    }
}

function hachure(cell,step){
    if(random()<0.5){
        let x=cell.upleft.x
        while(x<cell.upright.x){
            line(x,cell.upleft.y,x,cell.downleft.y)
            x+=step
        }
    }
    else{
        let y=cell.upleft.y
        while(y<cell.downleft.y){
            line(cell.upleft.x,y,cell.upright.x,y)
            y+=step
        }
    }
}

function inCircle(cell){
    let x=cell.upright.x-(cell.upright.x-cell.upleft.x)*0.5
    let y=cell.downleft.y-(cell.downleft.y-cell.upleft.y)*0.5
    let dedans
    dist(cell.cx,cell.cy,cx,cy)<rayon?dedans=true:dedans=false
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
