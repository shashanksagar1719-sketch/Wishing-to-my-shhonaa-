const screens = [...document.querySelectorAll('.screen')];
const petals = document.getElementById('petals');
const butterflies = document.getElementById('butterflies');
const music = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
let petalTimer, butterflyTimer;

function showScreen(name){
  screens.forEach(s => s.classList.toggle('active', s.id === `screen-${name}`));
  window.scrollTo({top:0,behavior:'smooth'});
  if(name === 'welcome' || name === 'garden' || name === 'finale') startButterflies();
  if(name !== 'gate') startPetals();
}
document.querySelectorAll('[data-next]').forEach(button=>{
  button.addEventListener('click',()=>showScreen(button.dataset.next));
});
document.getElementById('restart').addEventListener('click',()=>{
  clearInterval(petalTimer); clearInterval(butterflyTimer);
  petals.innerHTML=''; butterflies.innerHTML='';
  showScreen('gate');
});

function makePetal(){
  const p=document.createElement('span');
  p.className='petal';
  p.textContent=['🌸','🌷','✿','❀'][Math.floor(Math.random()*4)];
  p.style.left=Math.random()*100+'vw';
  p.style.fontSize=(12+Math.random()*17)+'px';
  p.style.animationDuration=(7+Math.random()*7)+'s';
  p.style.setProperty('--drift',(Math.random()*160-80)+'px');
  petals.appendChild(p);
  setTimeout(()=>p.remove(),15000);
}
function startPetals(){
  if(petalTimer)return;
  for(let i=0;i<12;i++)setTimeout(makePetal,i*180);
  petalTimer=setInterval(makePetal,650);
}
function makeButterfly(){
  const b=document.createElement('span');
  b.className='butterfly-fly';
  b.textContent='🦋';
  b.style.setProperty('--top',(8+Math.random()*75)+'vh');
  b.style.setProperty('--rise',(Math.random()*150-75)+'px');
  b.style.setProperty('--duration',(8+Math.random()*8)+'s');
  butterflies.appendChild(b);
  setTimeout(()=>b.remove(),17000);
}
function startButterflies(){
  if(butterflyTimer)return;
  makeButterfly(); setTimeout(makeButterfly,1200);
  butterflyTimer=setInterval(makeButterfly,2400);
}

// Local photo previews; nothing is uploaded to a server.
document.querySelectorAll('.photo-slot input').forEach(input=>{
  input.addEventListener('change',()=>{
    const file=input.files && input.files[0];
    if(!file)return;
    const reader=new FileReader();
    reader.onload=()=>{
      const slot=input.closest('.photo-slot');
      let img=slot.querySelector('img');
      if(!img){img=document.createElement('img');slot.appendChild(img);}
      img.src=reader.result;
      slot.querySelector('.photo-placeholder').style.display='none';
    };
    reader.readAsDataURL(file);
  });
});

musicToggle.addEventListener('click',async()=>{
  if(music.paused){
    try{await music.play();musicToggle.textContent='♫ Pause music';}
    catch(e){musicToggle.textContent='Add music.mp3 first';}
  }else{music.pause();musicToggle.textContent='♫ Play music';}
});
