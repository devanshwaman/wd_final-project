(function(){
  var tabs=document.getElementById('menuTabs'),list=document.getElementById('menuList');if(!tabs||!window.MENU)return;
  function row(i){
    if(i.g)return '<h3 class="m-group">'+i.g+'</h3>';
    return '<div class="m-item"><div><h4>'+i.n+'</h4><p>'+(i.d||'')+'</p></div><span class="price">'+(i.p?'₹'+i.p:'')+'</span></div>';
  }
  function show(id,scroll){
    tabs.querySelectorAll('.tab').forEach(function(t){t.classList.toggle('active',t.dataset.id===id)});
    list.innerHTML=MENU.filter(function(c){return id==='all'||c.id===id}).map(function(c){
      return '<section class="menu-cat" id="'+c.id+'"><h2>'+c.title+'</h2><div class="menu-items">'+c.items.map(row).join('')+'</div></section>'}).join('');
  }
  tabs.innerHTML='<button class="tab" data-id="all">All</button>'+MENU.map(function(c){return '<button class="tab" data-id="'+c.id+'">'+c.title+'</button>'}).join('');
  tabs.addEventListener('click',function(e){var b=e.target.closest('.tab');if(b){show(b.dataset.id);history.replaceState(null,'','#'+b.dataset.id)}});
  var h=location.hash.replace('#','');show(MENU.some(function(c){return c.id===h})?h:'all');
})();
