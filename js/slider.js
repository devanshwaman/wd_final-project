(function(){
  var box=document.getElementById('reviewSlider');if(!box||!window.REVIEWS)return;
  box.innerHTML=REVIEWS.map(function(r){return '<div class="rev"><div class="stars" aria-hidden="true">\u2605\u2605\u2605\u2605\u2605</div><p>'+r.text+'</p><span class="who">'+r.name+'</span><span class="tag">'+r.tag+'</span><span class="scores">Food '+r.food+'/5 &middot; Service '+r.service+'/5 &middot; Atmosphere '+r.atmos+'/5</span></div>'}).join('');
  function step(d){var w=box.firstElementChild?box.firstElementChild.getBoundingClientRect().width+22:300;box.scrollBy({left:d*w,behavior:'smooth'});}
  var next=document.getElementById('nextRev');
  next.onclick=function(){if(box.scrollLeft+box.clientWidth>=box.scrollWidth-4)box.scrollTo({left:0,behavior:'smooth'});else step(1)};
  document.getElementById('prevRev').onclick=function(){step(-1)};
  setInterval(function(){if(!document.hidden)next.click()},7000);
})();
