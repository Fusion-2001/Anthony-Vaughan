if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver' in window){
  document.documentElement.classList.add('motion');
  setTimeout(function(){if(!window.motionReady)document.documentElement.classList.remove('motion')},4000);
}
