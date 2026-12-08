(function(){
  var PHONE='917972474140',EMAIL='elevenparkbaner@gmail.com';
  var d=document.getElementById('eventDate');if(d){d.min=new Date().toISOString().split('T')[0];}
  var LABELS={name:'Name',phone:'Phone',email:'Email',event_type:'Event type',event_date:'Preferred date',event_time:'Preferred time',guests:'Number of guests',message:'Message'};
  document.querySelectorAll('.form').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var s=f.querySelector('.form-status');s.className='form-status';
      if(!f.checkValidity()){f.reportValidity();return;}
      var via=(e.submitter&&e.submitter.dataset.via)||'wa';
      var lines=['Hello Eleven Park, I would like to enquire.',''];
      Object.keys(LABELS).forEach(function(k){var el=f.elements[k];if(el&&el.value&&el.value.trim())lines.push(LABELS[k]+': '+el.value.trim());});
      var text=lines.join('\n');
      if(via==='mail'){
        window.location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent(f.dataset.subject)+'&body='+encodeURIComponent(text);
        s.classList.add('ok');s.textContent='Opening your email app. If nothing opens, write to '+EMAIL+' or call +91 79724 74140.';
      }else{
        window.open('https://wa.me/'+PHONE+'?text='+encodeURIComponent(text),'_blank','noopener');
        s.classList.add('ok');s.textContent='Opening WhatsApp with your enquiry. Press send there and we will reply soon. You can also call +91 79724 74140.';
      }
    });
  });
})();
