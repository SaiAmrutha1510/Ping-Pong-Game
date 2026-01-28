const canvas = document.getElementById("pong");

const context = canvas.getContext("2d");

const user = {
    x: 0,
    y: (canvas.height- 100)/2,
    width: 10,
    height: 100,
    score: 0,
    color: "blue"
};

//comp paddle
const com = {
    x: canvas.width - 10,
    y: (canvas.height - 100)/2,
    height:100,
    width: 10,
    score: 0,
    color: "yellow"
};

const net={
    x: (canvas.width - 2)/2,
    y: 0,
    height: 10,
    width: 2,
    color: "orange"

};

canvas.addEventListener("mousemove", function(event){
    let rect = canvas.getBoundingClientRect();
    user.y = event.clientY - rect.top - user.height/2;
});
//ball
const ball = {
    x: canvas.width/2,
    y: canvas.height/2,
    radius:10,
    velocityX:5,
    velocityY:5,
    speed:7,
    color : "green"

}

function drawRect(x,y,w,h,color){
    context.fillStyle = color;
    context.fillRect(x,y,w,h);
}
function drawNet(){
    for (let i= 0; i <= canvas.height; i+=15){
        drawRect(net.x, net.y + i, net.width, net.height, net.color);
    }
}
function drawText(text,x,y){
    context.fillStyle = "white";
    context.font = "75px fantasy";
    context.fillText(text,x,y);
}

function drawArc(x,y,r,color){
    context.fillStyle = color;
    context.beginPath();
    context.arc(x,y,r,0,Math.PI*2,true);
    context.closePath();
    context.fill();

    
}

function resetBall(){
    ball.x = canvas.width/2;
    ball.y = canvas.height/2;
    ball.velocityX = -ball.velocityX;
    ball.speed = 7;
}  

function collision(b,p){
    b.top=p.y;
    b.bottom = p.y +p.height;
    p.left = p.x;
    p.right =p.x+p.width;

    b.top =b.y -b.radius;
    b.bottom = b.y + b.radius;
    b.left = b.x - b.radius;
    b.right = b.x + b.radius;

    return (p.left < b.right && p.top < b.bottom && p.right > b.left && p.bottom > b.top);
}

function update(){
    //move the ball
    if(ball.x - ball.radius < 0){
        com.score++;
        resetBall();
    }else if(ball.x + ball.radius > canvas.width){
        user.score++;
        resetBall();
    }
    //ball has a velocity
    ball.x += ball.velocityX;
    ball.y += ball.velocityY;

    //computer plays itself
    com.y += ((ball.y - (com.y + com.height/2))) * 0.1;
    if(ball.y - ball.radius < 0 || ball.y + ball.radius > canvas.height){
        ball.velocityY = -ball.velocityY;
    }
    

    let player = (ball.x+ball.radius < canvas.width/2) ? user : com;
    if(collision(ball, player)){
        //where the ball hit the paddle
        let collidePoint = (ball.y - (user.y + user.height/2));
         collidePoint= collidePoint / (user.height/2);
        let angleRad = (Math.PI/4) * collidePoint;
        let direction = (ball.x + ball.radius < canvas.width/2) ? 1 : -1;
        ball.velocityX = direction * ball.speed * Math.cos(angleRad);
        ball.velocityY = ball.speed * Math.sin(angleRad);
        ball.speed += 0.1;
    }
    }

//render game board
function render() {
    //clear the canvas
    drawRect(0,0,canvas.width,canvas.height,"black");
    //users score
    drawText(user.score,canvas.width/4,canvas.height/5);
    drawNet()

    //computer score
    drawText(com.score, 3*canvas.width/4, canvas.height/5);
    //draw the net
    //draw the user padle
    drawRect(user.x, user.y, user.width, user.height, user.color);
    //draw the computer padle
    drawRect(com.x, com.y, user.width, user.height, user.color);

    drawArc(ball.x, ball.y, ball.radius, ball.color);
}


function game(){
    update();
    render();
}

let framePerSecond = 50;
//call the game function 50 times every second
 let loop = setInterval(game, 1000/framePerSecond);