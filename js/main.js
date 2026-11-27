(function(){
  var header=document.querySelector('header');
  window.addEventListener('scroll',function(){
    header.classList.toggle('scrolled',window.scrollY>40);
  });


  var items=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target);}});
    },{threshold:.15});
    items.forEach(function(i){io.observe(i);});
  }else{items.forEach(function(i){i.classList.add('show');});}

  var counters=document.querySelectorAll('[data-count]');
  var co=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting)return;
      var el=e.target,end=parseFloat(el.dataset.count),dec=el.dataset.dec?1:0,suffix=el.dataset.suffix||'',t0=null;
      function step(t){
        if(!t0)t0=t;
        var p=Math.min((t-t0)/1500,1);
        el.textContent=(end*p).toFixed(dec)+suffix;
        if(p<1)requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      co.unobserve(el);
    });
  },{threshold:.5});
  counters.forEach(function(c){co.observe(c);});
})();

(function(){
  var btn=document.querySelector('.menu-btn');
  var nav=document.getElementById('nav');
  if(!btn||!nav)return;
  function setOpen(o){
    btn.classList.toggle('open',o);
    nav.classList.toggle('open',o);
    btn.setAttribute('aria-expanded',o);
  }
  btn.addEventListener('click',function(e){e.stopPropagation();setOpen(!nav.classList.contains('open'));});
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setOpen(false);});});
  document.addEventListener('click',function(e){if(!nav.contains(e.target))setOpen(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')setOpen(false);});
})();
