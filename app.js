const button=document.querySelector('#copy'), message=document.querySelector('#mensaje'), status=document.querySelector('#feedback');
const feedback={
  es:['Mensaje copiado. No se envió nada.','Texto seleccionado. Copialo desde tu dispositivo.'],
  hr:['Poruka je kopirana. Ništa nije poslano.','Poruka je označena. Kopirajte je na svom uređaju.'],
  en:['Message copied. Nothing was sent.','Text selected. Copy it using your device.']
}[document.documentElement.lang];
button.addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(message.value);status.textContent=feedback[0];}
  catch{message.focus();message.select();status.textContent=feedback[1];}
});

const langSwitch=document.querySelector('.lang-switch');
document.addEventListener('pointerdown',event=>{
  if(langSwitch.open&&!langSwitch.contains(event.target))langSwitch.open=false;
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&langSwitch.open){
    langSwitch.open=false;
    langSwitch.querySelector('summary').focus();
  }
});
