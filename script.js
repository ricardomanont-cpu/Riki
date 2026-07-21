
function toggleLanguage(){
  document.body.classList.toggle('es');
  localStorage.setItem('ricoLang', document.body.classList.contains('es') ? 'es' : 'en');
}
document.addEventListener('DOMContentLoaded',()=>{
  if(localStorage.getItem('ricoLang')==='es') document.body.classList.add('es');
  const form=document.querySelector('#bookingForm');
  if(form){
    form.addEventListener('submit',(e)=>{
      e.preventDefault();
      const data=new FormData(form);
      const msg=`Rico Taxi and Tour booking request
Name: ${data.get('name')}
Phone: ${data.get('phone')}
Pickup: ${data.get('pickup')}
Destination: ${data.get('destination')}
Date: ${data.get('date')}
Time: ${data.get('time')}
Passengers: ${data.get('passengers')}
Service: ${data.get('service')}
Notes: ${data.get('notes')||''}`;
      window.open('https://wa.me/19392186998?text='+encodeURIComponent(msg),'_blank');
    });
  }
});
