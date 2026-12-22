(function(){
var ul=document.getElementById('alist');if(!ul)return;
function fmt(d){var x=new Date(d);return isNaN(x)?'':x.toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}
function empty(){ul.innerHTML='<li class="aempty">Articles will be published here soon.</li>'}
fetch('articles.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():Promise.reject()}).then(function(d){
 var a=(d&&d.items)||[];if(!a.length)return empty();
 a.sort(function(x,y){return x.date<y.date?1:-1});
 a.forEach(function(i){var li=document.createElement('li');li.className='aitem';
  li.innerHTML='<time></time><div><h3><a></a></h3><p></p><a class="text-link" href="#">Read article</a></div>';
  li.querySelector('time').textContent=fmt(i.date);
  var h=li.querySelector('h3 a');h.textContent=i.title;
  li.querySelector('p').textContent=i.summary||'';
  var ok=/^[a-z0-9-]+\.html$/.test(i.url||'');
  h.href=li.querySelector('.text-link').href=ok?i.url:'#';
  ul.appendChild(li)});
}).catch(empty);
})();
