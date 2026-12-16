let resx,resy,grid,xoff,xinc,cx,cy,rayon

function solar() {
    xoff=0.0
    xinc=0.001
    cx=w*0.5
    cy=h*0.5
    rayon=actualwidth*0.4
    initgrid()
    for(let i=0;i<grid.length;i++){
        updateunecase()
    }
    showgrid()
//    ellipse(cx,cy,rayon*2,rayon*2)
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
    //console.log("index: "+index+"; left: "+left+"; top: "+top+"; right: "+right+"; below: "+below+"; dice: "+dice)
    switch (dice){
        case 0: //push left
            if(left){
                off = stepx*ratio
                if(unecase.upleft.x-off>leftmargin){
                    unecase.upleft.x-=off
                    unecase.downleft.x-=off
                    grid[index-resy].upright.x-=off
                    grid[index-resy].downright.x-=off
                }
            }
            break;
        case 1: //push up
            if(top){
                off = stepy*ratio
                if(unecase.upright.y-off>topmargin){
                    unecase.upright.y-=off
                    unecase.upleft.y-=off
                    grid[index-1].downright.y-=off
                    grid[index-1].downleft.y-=off
                }
            }
            break;
        case 2: //push right
            if(right){
                off = stepx*ratio
                if(unecase.upright.x+off<rightmargin){
                    unecase.upright.x+=off
                    unecase.downright.x+=off
                    grid[index+resy].upleft.x+=off
                    grid[index+resy].downleft.x+=off
                }
            }
            break;
        case 3: //push down
            if(below){
                off = stepy*ratio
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
    resx=11
    resy=11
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
        // inCircle(cell)?fill(0,100,100):noFill()
        inCircle(cell)?hachure(cell,2.8):hachure(cell,5.7)
        // quad(
        //     cell.upleft.x,
        //     cell.upleft.y,
        //     cell.upright.x,
        //     cell.upright.y,
        //     cell.downright.x,
        //     cell.downright.y,
        //     cell.downleft.x,
        //     cell.downleft.y,
        // )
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
    dist(x,y,cx,cy)<rayon?dedans=true:dedans=false
    return dedans
}

class Cellule {
    constructor(pt1, pt2, pt3, pt4) {
        this.upleft = pt1
        this.upright = pt2
        this.downright = pt3
        this.downleft = pt4
    }
}
