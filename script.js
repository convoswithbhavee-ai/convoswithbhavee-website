(() => {
 const menu = document.querySelector('.menu-toggle');
 const nav = document.getElementById('main-nav');
 if (menu && nav) {
   menu.addEventListener('click', () => { const open=nav.classList.toggle('open'); menu.setAttribute('aria-expanded',String(open)); });
   nav.addEventListener('click', e => {if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
 }
 for(const y of document.querySelectorAll('#year')) y.textContent=new Date().getFullYear();
})();
