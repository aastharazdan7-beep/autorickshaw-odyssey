let points=100
let distance=0
let speed=4
let trafficLevel="Low"

let running=false
let paused=false
let shield=false

const road=document.getElementById("road")
const rickshaw=document.getElementById("rickshaw")

const pointsText=document.getElementById("points")
const distanceText=document.getElementById("distance")
const trafficText=document.getElementById("traffic")
const highScoreText=document.getElementById("highscore")

const gameOverBox=document.getElementById("gameOver")
const finalDistance=document.getElementById("finalDistance")

let highScore=localStorage.getItem("rickshawHigh")||0
highScoreText.innerText=highScore+" m"

const obstacles=["🐕","🚧","🛵","🌧"]
const rewards=["☕","🪙","🍪","🚦","🧑‍💼"]
const powerups=["⚡","🛡"]

let intervals=[]

function startGame(){

if(running) return
running=true

intervals.push(setInterval(updateGame,50))
intervals.push(setInterval(createObstacle,1500))
intervals.push(setInterval(createReward,3000))
intervals.push(setInterval(createPowerUp,7000))
intervals.push(setInterval(randomPollTax,9000))
intervals.push(setInterval(updateTraffic,6000))

}

function pauseGame(){
paused=!paused
}

function exitGame(){

running=false
intervals.forEach(clearInterval)

gameOverBox.style.display="block"
finalDistance.innerText=distance+" m"

}

function restartGame(){

points=100
distance=0
speed=4
shield=false

document.querySelectorAll(".obstacle,.reward,.powerup").forEach(o=>o.remove())

gameOverBox.style.display="none"

pointsText.innerText=points
distanceText.innerText="0 m"

running=false
startGame()

}

function updateGame(){

if(paused||!running) return

distance+=1

distanceText.innerText=distance+" m"
pointsText.innerText=points

moveObjects()
checkCollisions()

if(points<=0){
gameOver()
}

}

function updateTraffic(){

const levels=["Low","Medium","High"]
trafficLevel=levels[Math.floor(Math.random()*levels.length)]

trafficText.innerText=trafficLevel

}

function createObstacle(){

let count=1

if(trafficLevel==="Medium") count=2
if(trafficLevel==="High") count=3

for(let i=0;i<count;i++){

const o=document.createElement("div")
o.className="obstacle"
o.innerText=obstacles[Math.floor(Math.random()*obstacles.length)]
o.style.left=Math.random()*320+"px"

road.appendChild(o)

}

}

function createReward(){

const r=document.createElement("div")
r.className="reward"
r.innerText=rewards[Math.floor(Math.random()*rewards.length)]
r.style.left=Math.random()*320+"px"

road.appendChild(r)

}

function createPowerUp(){

const p=document.createElement("div")
p.className="powerup"
p.innerText=powerups[Math.floor(Math.random()*powerups.length)]
p.style.left=Math.random()*320+"px"

road.appendChild(p)

}

function moveObjects(){

document.querySelectorAll(".obstacle,.reward,.powerup").forEach(obj=>{

let top=obj.offsetTop
obj.style.top=top+speed+"px"

if(top>520) obj.remove()

})

}

function checkCollisions(){

const rRect=rickshaw.getBoundingClientRect()

document.querySelectorAll(".obstacle,.reward,.powerup").forEach(obj=>{

const oRect=obj.getBoundingClientRect()

if(
rRect.left<oRect.right &&
rRect.right>oRect.left &&
rRect.top<oRect.bottom &&
rRect.bottom>oRect.top
){
handleCollision(obj)
}

})

}

function handleCollision(obj){

const type=obj.innerText

if(type==="☕"){points+=10;showPopup("+10 Chai","lightgreen")}
if(type==="🪙"){points+=5;showPopup("+5 Coin","gold")}
if(type==="🍪"){points+=15;showPopup("+15 Snack","lightgreen")}
if(type==="🚦"){points+=20;showPopup("+20 Green Signal","lime")}
if(type==="🧑‍💼"){points+=25;showPopup("+25 Passenger","lime")}

if(type==="🐕"&&!shield){points-=20;showPopup("-20 Dog","red")}
if(type==="🚧"&&!shield){points-=30;showPopup("-30 Construction","red")}
if(type==="🛵"&&!shield){points-=10;showPopup("-10 Traffic","orange")}
if(type==="🌧"&&!shield){points-=15;showPopup("-15 Weather","skyblue")}

if(type==="⚡"){
speed+=2
showPopup("⚡ Speed Boost","cyan")
setTimeout(()=>speed-=2,5000)
}

if(type==="🛡"){
shield=true
showPopup("🛡 Shield","cyan")
setTimeout(()=>shield=false,10000)
}

obj.remove()

}

function randomPollTax(){

if(Math.random()<0.2){

points-=15
showPopup("-15 Poll Tax","red")

}

}

function gameOver(){

running=false

intervals.forEach(clearInterval)

gameOverBox.style.display="block"

finalDistance.innerText=distance+" m"

if(distance>highScore){

highScore=distance
localStorage.setItem("rickshawHigh",highScore)

}

}

function showPopup(text,color){

const popup=document.getElementById("popup")

popup.innerText=text
popup.style.color=color
popup.classList.add("show")

setTimeout(()=>popup.classList.remove("show"),800)

}

document.addEventListener("keydown",(e)=>{

let left=rickshaw.offsetLeft

if(e.key==="ArrowLeft"&&left>0)
rickshaw.style.left=left-40+"px"

if(e.key==="ArrowRight"&&left<320)
rickshaw.style.left=left+40+"px"

})

document.getElementById("start").onclick=startGame
document.getElementById("pause").onclick=pauseGame
document.getElementById("exit").onclick=exitGame

function toggleRules(){

let r=document.getElementById("rules")

if(r.style.display==="block")
r.style.display="none"
else
r.style.display="block"

}