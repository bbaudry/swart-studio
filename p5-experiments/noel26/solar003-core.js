let resx,resy,grid

function solar() {
    initgrid()
    for(let i=0;i<99;i++){
    updateunecase()}
    showgrid()
}

function updateunecase(){
    let stepx,stepy,x,y,pt1,pt2,pt3,pt4,index,unecase,left,top,right,below,dice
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
    dice=Math.floor(random(4))
    //console.log("index: "+index+"; left: "+left+"; top: "+top+"; right: "+right+"; below: "+below+"; dice: "+dice)
    switch (dice){
        case 0: //push left
            if(left){
                off = stepx*0.2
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
                off = stepy*0.2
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
                off = stepx*0.2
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
                off = stepy*0.2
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
            grid.push(new Case(pt1,pt2,pt3,pt4))
        }
    }
}

function showgrid(){
    fill(0,100,100)
    for(index in grid){
        quad(
            grid[index].upleft.x,
            grid[index].upleft.y,
            grid[index].upright.x,
            grid[index].upright.y,
            grid[index].downright.x,
            grid[index].downright.y,
            grid[index].downleft.x,
            grid[index].downleft.y,
        )
    }
}

class Case {
    constructor(pt1, pt2, pt3, pt4) {
        this.upleft = pt1
        this.upright = pt2
        this.downright = pt3
        this.downleft = pt4
    }
}
