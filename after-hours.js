// After Hours. Uses its own data-after attribute, since hosts and extensions often own data-theme. The saved theme is applied by a one-line script in each page's <head>, before paint.
(function(){
  var root=document.documentElement, KEY='liranAfter', audio, timer;
  var buttons=document.querySelectorAll('.mode,.switch');
  var texts=[
    ['.caption','Usually found with coffee.','Unsupervised since 23:00.'],
    ['#built h2','Things I build when nobody asked','Things I build when everybody\u2019s asleep'],
    ['#garage h2','The garage','The garage \u00B7 Still open']
  ];
  function isNight(){return root.dataset.after==='night'}
  function render(on){
    if(on)root.dataset.after='night';else delete root.dataset.after;
    buttons.forEach(function(b){b.setAttribute('aria-pressed',String(on))});
    texts.forEach(function(t){var e=document.querySelector(t[0]);if(e)e.textContent=on?t[2]:t[1]});
    ['day','night'].forEach(function(m){
      var img=document.querySelector('.portrait .'+m);
      if(img)img.setAttribute('aria-hidden',String((m==='night')!==on));
    });
  }
  function tick(){
    try{
      audio=audio||new (window.AudioContext||window.webkitAudioContext)();audio.resume();
      [[0,740,.045],[.024,420,.03]].forEach(function(c){
        var o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+c[0];
        o.type='triangle';o.frequency.setValueAtTime(c[1],t);o.frequency.exponentialRampToValueAtTime(135,t+.028);
        g.gain.setValueAtTime(c[2],t);g.gain.exponentialRampToValueAtTime(.0001,t+.03);
        o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.035);
      });
    }catch(e){}
  }
  function saved(){try{return localStorage.getItem(KEY)==='night'}catch(e){return isNight()}}
  render(isNight());
  buttons.forEach(function(b){b.addEventListener('click',function(){
    var on=!isNight();
    root.classList.add('switching');clearTimeout(timer);
    timer=setTimeout(function(){root.classList.remove('switching')},320);
    root.offsetWidth;tick();render(on);
    try{localStorage.setItem(KEY,on?'night':'day')}catch(e){}
  })});
  // Back button and other open tabs stay in step.
  window.addEventListener('pageshow',function(e){if(e.persisted)render(saved())});
  window.addEventListener('storage',function(e){if(e.key===KEY)render(e.newValue==='night')});
})();
