'use strict';
const status79=document.getElementById('status'),button79=document.getElementById('google');
const params79=new URLSearchParams(location.hash.slice(1));
history.replaceState(null,'',location.pathname);
const [flow79,nonce79,client79]=['flow','nonce','client'].map(k=>params79.get(k)||'');
const valid79=/^[a-f0-9]{64}$/.test(flow79)&&/^[a-f0-9]{64}$/.test(nonce79)&&client79==='263445001762-ldepaqqemmac9vmncqdrf64cj744gvbg.apps.googleusercontent.com'&&['flow','nonce','client'].every(k=>params79.getAll(k).length===1);
const endpoint79='https://script.google.com/macros/s/AKfycbwl6ttlvif5SEABOUo0ssGJ_Cx7d9oXSy8PGA8xo53tfZkfpmgqEDGCkj1PDlUFvzoeaA/exec';
let sent79=false;
async function receive79(response){
 if(sent79)return;
 const credential=response?.credential;
 if(typeof credential!=='string'||credential.length>16000||!/^[-\w]+\.[-\w]+\.[-\w]+$/.test(credential)){status79.textContent='Identificação não recebida. Reinicie na aba inicial.';return}
 sent79=true;button79.hidden=true;status79.textContent='Enviando identificação ao ambiente de teste…';
 try{await fetch(endpoint79,{method:'POST',mode:'no-cors',credentials:'omit',redirect:'follow',referrerPolicy:'no-referrer',body:new URLSearchParams({mode:'mobile79',flow:flow79,credential})});status79.textContent='Solicitação enviada. Volte à aba inicial e confirme o login.'}
 catch(_){status79.textContent='Não foi possível confirmar o envio. Volte à aba inicial e verifique o login; se não aparecer, reinicie o teste.'}
}
window.addEventListener('load',()=>{
 if(!valid79){status79.textContent='Abra esta página pelo botão Android da homologação.';return}
 if(!window.google?.accounts?.id){status79.textContent='O serviço Google não carregou. Reinicie pela aba inicial.';return}
 google.accounts.id.initialize({client_id:client79,callback:receive79,nonce:nonce79,ux_mode:'popup',auto_select:false});
 google.accounts.id.renderButton(button79,{theme:'outline',size:'large',text:'signin_with',locale:'pt-BR'});
 status79.textContent='Selecione a conta autorizada da confeitaria.';
});
