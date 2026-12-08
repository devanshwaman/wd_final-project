(function(){
  var chips=document.querySelectorAll('.chip'),items=document.querySelectorAll('.g-item');
  chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.classList.remove('active')});c.classList.add('active');
    items.forEach(function(i){i.classList.toggle('hide',c.dataset.filter!=='all'&&i.dataset.cat!==c.dataset.filter)})})});
  var lb=document.getElementById('lb'),li=document.getElementById('lbImg'),lc=document.getElementById('lbCap');
  document.querySelectorAll('.g-btn').forEach(function(b){b.addEventListener('click',function(){var im=b.querySelector('img');if(im.classList.contains('missing'))return;li.src=b.dataset.src;li.alt=b.dataset.alt;lc.textContent=b.dataset.alt;lb.hidden=false;})});
  function close(){lb.hidden=true;li.src=''}
  lb.addEventListener('click',function(e){if(e.target!==li)close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
})();
