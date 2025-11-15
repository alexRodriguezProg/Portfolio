(function(){
// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
a.addEventListener('click', function(e){
const href = this.getAttribute('href');
if(href.startsWith('#')){
e.preventDefault();
const el = document.querySelector(href);
if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
}
})
})


// Small header shrink effect on scroll
const header = document.querySelector('.site-header');
window.addEventListener('scroll', ()=>{
if(window.scrollY > 20) header.classList.add('scrolled');
else header.classList.remove('scrolled');
})
})();

const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");

toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
});
