(() => {
 const menu = document.querySelector('.menu-toggle');
 const nav = document.getElementById('main-nav');
 if (menu && nav) {
   menu.addEventListener('click', () => { const open=nav.classList.toggle('open'); menu.setAttribute('aria-expanded',String(open)); });
   nav.addEventListener('click', e => {if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
 }
 for(const y of document.querySelectorAll('#year')) y.textContent=new Date().getFullYear();
 const discover=document.getElementById('discover-toggle');const pillars=document.getElementById('pillars');
 if(discover&&pillars){discover.addEventListener('click',e=>{e.preventDefault();const open=pillars.hasAttribute('hidden');if(open)pillars.removeAttribute('hidden');else pillars.setAttribute('hidden','');discover.setAttribute('aria-expanded',String(open));discover.textContent=open?'Hide podcast themes −':'Discover the Podcast +';if(open)pillars.scrollIntoView({behavior:'smooth',block:'nearest'});});}
 const form=document.getElementById('contact-email-form');if(form){const action=form.getAttribute('action')||'';const connected=/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec(?:\?.*)?$/.test(action);const submit=form.querySelector('button[type="submit"]');if(!connected){if(submit)submit.disabled=true;const note=document.getElementById('contact-setup-note');if(note)note.textContent='Form setup in progress. For now, email us at convoswithbhavee@gmail.com.';}}
})();
