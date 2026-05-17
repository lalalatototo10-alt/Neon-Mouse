const box = document.getElementById("box");

let rotate = 0;

document.addEventListener("mousemove",(e)=>{

  let x = e.clientX;
  let y = e.clientY;

  rotate += 10;

  box.style.left = x + "px";

  box.style.top = y + "px";

  box.style.transform =
  `translate(-50%,-50%)
   rotate(${rotate}deg)`;

});

function randomColor(){

  const r = Math.floor(Math.random()*255);
  const g = Math.floor(Math.random()*255);
  const b = Math.floor(Math.random()*255);

  return `rgb(${r},${g},${b})`;
}

document.addEventListener("mousemove",()=>{

  box.style.background = randomColor();

});

let count = 0;

setInterval(()=>{

  count++;

  box.innerText = count;

},200);