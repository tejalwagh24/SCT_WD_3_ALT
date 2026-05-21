const boardEl = document.getElementById("board");
const turnEl = document.getElementById("turn");
const historyEl = document.getElementById("history");

const clickSound = document.getElementById("clickSound");
const winSound = document.getElementById("winSound");

let board = JSON.parse(localStorage.getItem("board")) || ["","","","","","","","",""];
let current = "X";
let active = false;
let mode = "player";

let scoreX = 0;
let scoreO = 0;
let history = [];

const wins = [
 [0,1,2],[3,4,5],[6,7,8],
 [0,3,6],[1,4,7],[2,5,8],
 [0,4,8],[2,4,6]
];

function startGame(m){
  mode = m;
  document.getElementById("intro").style.display="none";
  resetGame();
}

function createBoard(){
  boardEl.innerHTML="";
  board.forEach((_,i)=>{
    const cell=document.createElement("div");
    cell.className="cell";
    cell.onclick=()=>move(i);
    boardEl.appendChild(cell);
  });
  render();
}

function move(i){
  if(!active || board[i]) return;

  clickSound.play();

  board[i]=current;
  localStorage.setItem("board",JSON.stringify(board));

  render();

  let win=checkWin();
  if(win){
    winSound.play();
    highlight(win);
    saveHistory(current+" won");
    active=false;
    return;
  }

  if(!board.includes("")){
    saveHistory("Draw");
    active=false;
    return;
  }

  current=current==="X"?"O":"X";
  turnEl.textContent="Turn: "+current;

  if(mode==="ai" && current==="O"){
    setTimeout(aiMove,400);
  }
}

function aiMove(){
  let empty=board.map((v,i)=>v===""?i:null).filter(v=>v!==null);
  move(empty[Math.floor(Math.random()*empty.length)]);
}

function render(){
  document.querySelectorAll(".cell").forEach((cell,i)=>{
    cell.textContent=board[i];
  });
}

function checkWin(){
  return wins.find(p=>{
    const[a,b,c]=p;
    return board[a] && board[a]===board[b] && board[a]===board[c];
  });
}

function highlight(pattern){
  pattern.forEach(i=>{
    document.querySelectorAll(".cell")[i].classList.add("win");
  });
}

function saveHistory(text){
  history.unshift(text);
  if(history.length>5) history.pop();

  historyEl.innerHTML="";
  history.forEach(h=>{
    let li=document.createElement("li");
    li.textContent=h;
    historyEl.appendChild(li);
  });
}

function resetGame(){
  board=["","","","","","","","",""];
  current="X";
  active=true;
  turnEl.textContent="Turn: X";
  createBoard();
}

function toggleTheme(){
  document.body.classList.toggle("light");
}

/* tilt */
document.querySelector(".app").addEventListener("mousemove", e=>{
  const card=e.currentTarget;
  const rect=card.getBoundingClientRect();
  const x=e.clientX-rect.left;
  const y=e.clientY-rect.top;

  card.style.transform=`rotateX(${-(y/rect.height-0.5)*10}deg)
                        rotateY(${(x/rect.width-0.5)*10}deg)`;
});

document.querySelector(".app").addEventListener("mouseleave", e=>{
  e.currentTarget.style.transform="rotateX(0) rotateY(0)";
});

createBoard();