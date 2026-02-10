document.addEventListener('DOMContentLoaded', () => {
  // Niveles
  const niveles = ['inicio','nivel1','nivel2','nivel3','nivel4','nivel5'];
  let nivelActual = 'inicio';

  // Función para mostrar nivel
  function mostrarNivel(nivel){
    niveles.forEach(n => {
      const el = document.getElementById(n);
      if(el) el.classList.remove('active');
    });

    const nuevo = document.getElementById(nivel);
    if(nuevo){
      nuevo.classList.add('active');
      nivelActual = nivel;

      // Inicializar nivel
      if(nivel === 'nivel1') initPuzzle();
      if(nivel === 'nivel2') initSopa();
      if(nivel === 'nivel3') initCorazones();
      if(nivel === 'nivel4') initContador();
      if(nivel === 'nivel5') initPantallaFinal();
    }
  }

  // Botón empezar
  const btnEmpezar = document.getElementById('btnEmpezar');
  if(btnEmpezar){
    btnEmpezar.addEventListener('click', () => mostrarNivel('nivel1'));
  }

  // Botones continuar
  document.querySelectorAll('.btnContinuar').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.next;
      if(next) mostrarNivel(next);
    });
  });

  /***** NIVEL 1: Puzzle 4x4 *****/
  function initPuzzle(){
  const container = document.getElementById('puzzleContainer');
  if(!container) return;
  container.innerHTML='';
  const filas = 4, columnas = 4;
  const total = filas*columnas;
  let piezas=[];

  // Crear piezas
  for(let i=0;i<total;i++){
    let div = document.createElement('div');
    div.classList.add('pieza');
    div.style.backgroundImage='url(foto.jpg)';
    div.style.backgroundSize=`${columnas*100}% ${filas*100}%`;
    div.style.backgroundPosition=`${(i%columnas)*(100/(columnas-1))}% ${(Math.floor(i/columnas)*(100/(filas-1)))}%`;
    div.dataset.index=i;
    piezas.push(div);
  }

  // Mezclar piezas
  piezas.sort(()=>Math.random()-0.5);
  piezas.forEach(p=>container.appendChild(p));

  let primeraSeleccion = null;

  // Evento para intercambiar piezas
  container.addEventListener('click', (e)=>{
    if(!e.target.classList.contains('pieza')) return;

    if(!primeraSeleccion){
      primeraSeleccion=e.target;
      primeraSeleccion.style.transform='scale(1.1)';
    } else {
      let tempIndex = primeraSeleccion.dataset.index;
      primeraSeleccion.dataset.index = e.target.dataset.index;
      e.target.dataset.index = tempIndex;

      let tempBG = primeraSeleccion.style.backgroundPosition;
      primeraSeleccion.style.backgroundPosition = e.target.style.backgroundPosition;
      e.target.style.backgroundPosition = tempBG;

      primeraSeleccion.style.transform='scale(1)';
      primeraSeleccion = null;

      // Comprobar puzzle completo
      let completado = Array.from(container.children).every((c,idx)=>c.dataset.index==idx);
      if(completado){
        document.getElementById('nivel1Frase').classList.remove('oculto');
      }
    }
  });

  // **Permitir avanzar aunque no hayas armado el puzzle**
  // Esto muestra el botón “Continuar” desde el principio
  document.getElementById('nivel1Frase').classList.remove('oculto');
}
  /***** NIVEL 2: Sopa de letras *****/
  function initSopa(){
    const container=document.getElementById('sopaContainer');
    if(!container) return;
    container.innerHTML='';
    const frase="ENTRETODASLASPERSONASDELMUNDO SIEMPRETEELEGIRIAATI".replace(/ /g,'');

    for(let i=0;i<8;i++){
      let row = document.createElement('div');
      for(let j=0;j<8;j++){
        let letra = document.createElement('span');
        letra.textContent = frase[(i*8+j)%frase.length];
        row.appendChild(letra);
      }
      container.appendChild(row);
    }

    container.addEventListener('click', ()=> document.getElementById('nivel2Frase').classList.remove('oculto'), {once:true});
  }

  /***** NIVEL 3: Corazones flotantes *****/
  function initCorazones(){
    const container = document.getElementById('corazonesContainer');
    if(!container) return;
    container.innerHTML='';
    const palabras = "MI AMOR POR TI ES TAN GRANDE QUE PUEDE CON TODO".split(' ');

    palabras.forEach(p=>{
      let c = document.createElement('div');
      c.classList.add('corazon');
      c.textContent = p;
      c.style.top = Math.random()*350+'px';
      c.style.left = Math.random()*500+'px';
      container.appendChild(c);

      c.addEventListener('click', ()=>{
        c.remove();
        if(container.children.length===0){
          document.getElementById('nivel3Frase').classList.remove('oculto');
        }
      });
    });
  }

  /***** NIVEL 4: Contador 5 segundos *****/
  function initContador(){
    const display = document.getElementById('contador');
    if(!display) return;
    let tiempo = 5;
    display.textContent = tiempo;

    let intervalo = setInterval(()=>{tiempo--; display.textContent=tiempo;
      if(tiempo<=0){clearInterval(intervalo); document.getElementById('nivel4Frase').classList.remove('oculto');}},1000);

    function reiniciarContador(){
      tiempo=5;
      display.textContent=tiempo;
      clearInterval(intervalo);
      intervalo = setInterval(()=>{tiempo--; display.textContent=tiempo;
        if(tiempo<=0){clearInterval(intervalo); document.getElementById('nivel4Frase').classList.remove('oculto');}},1000);
      document.addEventListener('click', reiniciarContador, {once:true});
    }

    document.addEventListener('click', reiniciarContador, {once:true});
  }

  /***** NIVEL 5: Pantalla final *****/
  function initPantallaFinal(){
    const btnSi=document.getElementById('btnSi');
    const btnNo=document.getElementById('btnNo');
    const mensaje=document.getElementById('mensajeFinal');

    if(!btnSi || !btnNo) return;

    btnNo.style.position='absolute';
    btnNo.style.top='200px';
    btnNo.style.left='200px';
    btnNo.style.transform='scale(1)';
    btnSi.style.transform='scale(1)';

    btnNo.addEventListener('click',()=>{
      btnNo.style.transform='scale(0.7)';
      btnNo.style.top=Math.random()*300+'px';
      btnNo.style.left=Math.random()*500+'px';
      btnSi.style.transform = 'scale(' + (parseFloat(btnSi.style.transform.replace('scale(','').replace(')',''))+0.1) + ')';
    });

    btnSi.addEventListener('click',()=>{
      mensaje.classList.remove('oculto');
      btnSi.style.display='none';
      btnNo.style.display='none';
    });
  }
});
