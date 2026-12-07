const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(toggle&&nav){
  toggle.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
    toggle.textContent=open?'×':'☰';
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
    toggle.setAttribute('aria-label','Open navigation');
    toggle.textContent='☰';
  }));
}
const year=document.getElementById('year');
if(year) year.textContent=new Date().getFullYear();
const contactForm=document.getElementById('contact-form');
if(contactForm){
  contactForm.addEventListener('submit',event=>{
    event.preventDefault();
    if(!contactForm.reportValidity()) return;
    const data=new FormData(contactForm);
    const name=String(data.get('name')).trim();
    const email=String(data.get('email')).trim();
    const service=String(data.get('service')).trim();
    const message=String(data.get('message')).trim();
    const subject=encodeURIComponent('Haywhy Studio project enquiry — '+service);
    const body=encodeURIComponent('Name: '+name+'\nEmail: '+email+'\nService: '+service+'\n\nProject details:\n'+message);
    const status=document.getElementById('form-status');
    if(status) status.textContent='Opening your email app with your enquiry...';
    window.location.href='mailto:faitharemu2006@gmail.com?subject='+subject+'&body='+body;
  });
}
