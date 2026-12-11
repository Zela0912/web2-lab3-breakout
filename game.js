

// dohvat Canvasa iz HTMLa i 2D konteksta preko kojeg se crta
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");


// raspored i dimenzije cigli 5 x 10
const BRICK_ROWS = 5;
const BRICK_COLS = 10;
const BRICK_COUNT = BRICK_ROWS * BRICK_COLS;
const BRICK_WIDTH = 50;
const BRICK_HEIGHT = 20;
// razmak izmedu cigli: vodoravno >= 30 px, okomito >= 15 px
const BRICK_GAP_X = 30;
const BRICK_GAP_Y = 15;
// daljina prvog reda od vrha
const BRICK_OFFSET_TOP = 60;
// lijevi odmak tako da je red u centru vodoravno
const BRICK_OFFSET_LEFT = (canvas.width - (BRICK_COLS * BRICK_WIDTH + (BRICK_COLS - 1) * BRICK_GAP_X)) / 2;
// pocetna brzina loptice koliko pixela se pomakne 
const BALL_SPEED = 3;
// debljina osjecanog ruba
const RUB = 4;
// velicina i brzina paddlea
const PADDLE_WIDTH = 100;
const PADDLE_HEIGHT = 15;
const PADDLE_SPEED = 7;
// velicina loptice
const BALL_SIZE = 12;
// ubraznje loptice kad udari
const BALL_SPEEDUP = 1.1;
const BALL_MAX_SPEED = 7;
// kljuc za spremanje highscorea
const HIGHSCORE_KEY = "breakout_highscore";


// boje redova cigli
const BRICK_COLOR = ["rgb(153, 51, 0)", "rgb(255, 0, 0)", "rgb(255, 153, 204)", "rgb(0, 255, 0)", "rgb(255, 255, 153)"];

// niz svih cigli; svaka je jedan objekt
let bricks = [];
// je li igra pocela i jel igra gotova
let gameStarted = false;
let gameFinished = false;

// objekt palice
let paddle = {
    x: (canvas.width - PADDLE_WIDTH) / 2,
    y: (canvas.height - PADDLE_HEIGHT - 20),
    height: PADDLE_HEIGHT,
    width: PADDLE_WIDTH,
};

// objekt loptice: pozicija, velicina i brzina po osima
let ball = {
    x: canvas.width / 2 - BALL_SIZE / 2,
    y: paddle.y - BALL_SIZE,
    size: BALL_SIZE,
    speedX: 0,
    speedY: 0,
};

// jesu li strelice smjera  trenutno pritisnute
let leftPressed = false;
let rightPressed = false;
// trenutni bodovi
let score = 0;
// najbolji rezultat iz localStorage (0 ako jos ne postoji; parseInt jer localStorage sprema stringove)
let highscore = parseInt(localStorage.getItem(HIGHSCORE_KEY) || 0);




// pocetni prikaz nakon ucitavanja stranice: cigle, palica, loptica, bodovi i naslov
createBricks();
drawBricks();
drawPaddle();
drawBall();
drawScore();
if (!gameStarted) {
    ispisPocetnogTeksta();
}


//stvaranje 50 ciglis
function createBricks(){
    bricks = [];
    for (let r = 0; r < BRICK_ROWS; r++) {
        for(let c = 0; c < BRICK_COLS; c++) {
            bricks.push ({
                x: BRICK_OFFSET_LEFT + c * (BRICK_WIDTH + BRICK_GAP_X),
                y: BRICK_OFFSET_TOP + r * (BRICK_HEIGHT + BRICK_GAP_Y),
                color: BRICK_COLOR[r],
                alive: true
            });
        }
    }
}

//crtanje na canvasu koje jos nisu unistene
function drawBricks() {
    for (const brick of bricks) {
        if (!brick.alive) continue;
        sjencenje(brick.x, brick.y, BRICK_WIDTH, BRICK_HEIGHT, brick.color);

    }
}
//crtanje pravokutnika s 3d efektom
function sjencenje(x,y,width,height,color){
    ctx.fillStyle = color;
    ctx.fillRect(x,y,width,height);

    ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
    ctx.fillRect(x,y,width,RUB);
    ctx.fillRect(x,y,RUB,height);

    ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
    ctx.fillRect(x + width - RUB,y,RUB,height);
    ctx.fillRect(x,y + height - RUB,width,RUB);
}

//crtanje padlea s 3d efektom
function drawPaddle(){
    sjencenje(paddle.x, paddle.y, paddle.width, paddle.height, "rgb(200,200,200)");
}

//crtanje loptice s 3d efektom
function drawBall(){
    sjencenje(ball.x, ball.y, ball.size, ball.size, "rgb(200,200,200)");
}
//ispisivanje rezultata i highscorea u kutovima
function drawScore(){
    ctx.save();
    ctx.fillStyle = "rgb(255, 255, 255)";
    ctx.font = "bold 18px Verdana, Helvetica, sans-serif";
    ctx.textBaseline = "top";
    ctx.textAlign = "left";
    ctx.fillText("Score: " + score, 20, 20);
    ctx.textAlign = "right";
    ctx.fillText("Highscore: " + highscore, canvas.width - 100, 20);
    ctx.restore();
}

//ispisivanje pocetnog teksta
function ispisPocetnogTeksta(){
    ctx.save();

    let centerX = canvas.width / 2;
    let centerY = canvas.height / 2;
    ctx.fillStyle = "rgb(255, 255, 255)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 36px Verdana, Helvetica, sans-serif";
    ctx.fillText("BREAKOUT", centerX, centerY);

    ctx.textBaseline = "top";
    ctx.font = "bold italic 18px Verdana, Helvetica, sans-serif";
    // pola visine naslova (36/2) + 10px razmaka ispod njega
    ctx.fillText("Press SPACE to begin", centerX, centerY + 36/2 + 10);

    ctx.restore();
}

//ispisivanje zavrsne poruke
function ispisKrajnjegTeksta(text){
    ctx.save();

    let centerX = canvas.width / 2;
    let centerY = canvas.height / 2;
    ctx.fillStyle = "rgb(255, 255, 0)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 40px Verdana, Helvetica, sans-serif";
    ctx.fillText(text, centerX, centerY);

    ctx.restore();


}

//glavna petlja igre koja pokrece update svakog framea dok igra traje
function update(){

    // pomak loptice
    ball.x += ball.speedX;
    ball.y += ball.speedY;

    // odbijanje od lijevog i desnog zida
    if(ball.x < 0 || ball.x + ball.size > canvas.width){
        ball.speedX *= -1;
        if(ball.x < 0){
            ball.x = 0;
        } else {
            ball.x = canvas.width - ball.size;
        }
    }


    // odbijanje od gornjeg zida
    if(ball.y < 0){
        ball.speedY *= -1;
        ball.y = 0;
    }

    // provjera sudara loptice s ciglama
    brickCollision();

    // sudar s palicom 
    if(ball.x + ball.size > paddle.x && ball.x < paddle.x + paddle.width && ball.y + ball.size > paddle.y && ball.y < paddle.y + paddle.height){
        ball.speedY = -Math.abs(ball.speedY);
        ball.y = paddle.y - ball.size;
    }


    // pomicanje palice strelicama
    if(leftPressed && paddle.x > 0){
        paddle.x -= PADDLE_SPEED;
        if(paddle.x < 0){
            paddle.x = 0;
        }
    } else if(rightPressed && paddle.x + paddle.width < canvas.width){
        paddle.x += PADDLE_SPEED;
        if(paddle.x + paddle.width > canvas.width){
            paddle.x = canvas.width - paddle.width;
        }
    }

    // brisanje Canvasa  i ponovo crtanje igre
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBricks();
    drawPaddle();
    drawBall();
    drawScore();

    // loptica ispala , igra gotova
    if(ball.y  > canvas.height){
        gameStarted = false;
        ispisKrajnjegTeksta("GAME OVER");
        return;
    }

    // ssve cigle su razbijene pobjeda
    if(gameFinished){
        ispisKrajnjegTeksta("YOU WIN!");
        return;
    }
    // prelazak u sljedeci frame
    requestAnimationFrame(update);
}

//provjerava sudare loptice i cigli
function brickCollision(){
    for (const brick of bricks) {
        if (!brick.alive) continue;
        if(ball.x + ball.size > brick.x && ball.x < brick.x + BRICK_WIDTH && ball.y + ball.size > brick.y && ball.y < brick.y + BRICK_HEIGHT){
            //koliko cigla i loptica preklapaju
            const preklopX = Math.min(ball.x + ball.size, brick.x + BRICK_WIDTH) - Math.max(ball.x, brick.x);
            const preklopY = Math.min(ball.y + ball.size, brick.y + BRICK_HEIGHT) - Math.max(ball.y, brick.y);
            // podjedanko se udarili mijenja oba smjera
            if(Math.abs(preklopX - preklopY) < 1){
                ball.speedX *= -1;
                ball.speedY *= -1;
                if(Math.abs(ball.speedX) < BALL_MAX_SPEED){
                    ball.speedX *= BALL_SPEEDUP;
                    ball.speedY *= BALL_SPEEDUP;
                }
            // udar u lijevu ili desnu stranu
            } else if (preklopX < preklopY){
                ball.speedX *= -1;
            // udar u ggornju ili donju
            } else {
                ball.speedY *= -1;
            }
            // cigla nestaje, +1 bod
            brick.alive = false;
            score++;
            // novi rekord se odmah sprema u localStorage
            if (score > highscore) {
                highscore = score;
                localStorage.setItem(HIGHSCORE_KEY, highscore);
            }
            // sve cigle razbijene igra pobijednjea
            if(score === BRICK_COUNT){
                gameStarted = false;
                gameFinished = true;

            }
            //jedna po jedna cigla se obradjuju
            break;

        }
    }


}


//resetiranje igre na pcoetno
function resetGame(){
    createBricks();
    paddle.x = (canvas.width - PADDLE_WIDTH) / 2;
    ball.x = paddle.x + paddle.width / 2 - BALL_SIZE / 2;
    ball.y = paddle.y - BALL_SIZE;
    score = 0;
    gameFinished = false;
}





//klik na space zapocinje, strelice lijevo i desno pomicu palicu
window.addEventListener("keydown", function(event){
    if (event.code === "Space") {
        // sprjecava da space scrolluje
        event.preventDefault();
        if (!gameStarted) {
            gameStarted = true;
            // reset igre na pocetno stanje
            resetGame();
            // nasumican smjer: -1 lijevo-gore, 1 desno-gore; jednake brzine po x i y daju kut od 45°
            const smjerX = Math.random() < 0.5 ? -1 : 1;
            ball.speedX = smjerX * BALL_SPEED;
            ball.speedY = -BALL_SPEED;

            // pokretanje petlje igre
            requestAnimationFrame(update);
        }
    }
    if (event.code === "ArrowLeft") {
        leftPressed = true;
        event.preventDefault();
    } else if (event.code === "ArrowRight") {
        rightPressed = true;
        event.preventDefault();
    }

})


//pustanje tipke mijenja varijable stanja smjera palice
window.addEventListener("keyup", function(event){

    if (event.code === "ArrowLeft") {
        leftPressed = false;
        event.preventDefault();
    } else if (event.code === "ArrowRight") {
        rightPressed = false;
        event.preventDefault();
    }

})


