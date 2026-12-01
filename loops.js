/* Vídeos em loop: carregam e tocam só quando aparecem na tela */
(function(){function go(){var vids=document.querySelectorAll('video.loop');
function load(v){var so=v.querySelector('source[data-src]');if(so){so.src=so.dataset.src;so.removeAttribute('data-src');v.load()}}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){load(v);var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()})},{rootMargin:'200px 0px'});vids.forEach(function(v){io.observe(v)})}
else vids.forEach(function(v){load(v);v.play()})}
if(document.readyState!=='loading')go();else document.addEventListener('DOMContentLoaded',go)})();
