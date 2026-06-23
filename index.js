
let num1 = 0;
let num2= 0;

const turn1 = document.getElementById('press1');
turn1.addEventListener('click',(event)=>{

 // console.log(event.target);
  num1 = Math.floor(Math.random()*7);


  let text = document.getElementById('element1');
 
  text.textContent = `Player 1 ${num1}`;
})

const turn2 = document.getElementById('press2');
turn2.addEventListener('click',(event)=>{
  let text1 = document.getElementById('element2')
      num2 = Math.floor(Math.random()*7);

  text1.textContent = `Player 2 ${num2}`;
})
 
const submit = document.getElementById('submit');
submit.addEventListener('click',(event)=>{
  // const num1 = Math.floor(Math.random()*100);
  // const num2 = Math.floor(Math.random()*100);
  const result = document.getElementById('result');
  if(num1 >num2){
    result.innerHTML =" " + "Player 1 is winner";
    // console.log("player 1 is winner")
  }
  else if(num1==num2){
    result.innerHTML = "Match is tied"
  }
  else{
    result.innerHTML =  "" +" Player 2 is winner";
    //  console.log("player 2 is winner")
  }
})

let repeat = document.getElementById('repeat');
repeat.addEventListener('click',(event)=>{
  const result = document.getElementById('result');
  let text1 = document.getElementById('element2');
  let text = document.getElementById('element1');
  text.textContent ="";
  text1.textContent ="";
  result.textContent ="";
})






