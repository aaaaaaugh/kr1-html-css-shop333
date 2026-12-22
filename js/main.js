(function(){
var dlg=document.getElementById('order-dialog'),form=document.getElementById('order-form'),
hidden=document.getElementById('selected-product'),sel=document.getElementById('order-product'),
ok=document.getElementById('order-success'),date=document.getElementById('order-date'),
phone=document.getElementById('order-phone'),cm=document.getElementById('order-comment'),
cnt=document.getElementById('comment-counter'),top=document.getElementById('to-top');
var msgs={name:'Введите имя (минимум 2 символа)',email:'Введите корректный e-mail',phone:'Формат: +7 (900) 000-00-00',date:'Выберите дату',product:'Выберите товар',agree:'Необходимо согласие'};
var d=new Date();date.min=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function open(p){form.reset();clearErr();ok.hidden=true;cnt.textContent='0 / 300';hidden.value=p||'';if(p)sel.value=p;
 if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');}
function close(){if(dlg.close)dlg.close();else dlg.removeAttribute('open');}
function clearErr(){form.querySelectorAll('[aria-invalid]').forEach(function(e){e.removeAttribute('aria-invalid')});
 form.querySelectorAll('[data-error-for]').forEach(function(e){e.textContent=''});}
function check(el){var err=form.querySelector('[data-error-for="'+el.id+'"]');if(!err)return true;
 var v=el.checkValidity();if(el.type==='date'&&el.value&&el.value<date.min)v=false;
 if(v){el.removeAttribute('aria-invalid');err.textContent='';}
 else{el.setAttribute('aria-invalid','true');err.textContent=msgs[el.name==='agree'?'agree':el.name];}
 return v;}
document.addEventListener('click',function(e){
 var b=e.target.closest('[data-order]');if(b){open(b.dataset.order);return;}
 if(e.target.closest('[data-close]')){close();return;}
 if(e.target===dlg)close();
 var m=e.target.closest('[data-more]');
 if(m){var t=m.closest('.product-card').querySelector('.product-card__text'),o=t.hidden;t.hidden=!o;m.setAttribute('aria-expanded',o);m.textContent=o?'Скрыть':'Подробнее';}
 var f=e.target.closest('[data-filter]');
 if(f){document.querySelectorAll('[data-filter]').forEach(function(x){x.classList.toggle('filter__button--active',x===f)});applyFilter();}
});
function applyFilter(){var act=document.querySelector('.filter__button--active'),k=act?act.dataset.filter:'all',sb=document.getElementById('filter-sale'),n=0;
 document.querySelectorAll('#catalog-grid .product-card').forEach(function(c){var v=(k==='all'||c.dataset.category===k)&&(!sb.checked||c.dataset.sale==='1');c.classList.toggle('product-card--hidden',!v);if(v)n++;});
 var em=document.querySelector('.catalog__empty');if(em)em.hidden=n>0;}
var sf=document.getElementById('filter-sale');if(sf)sf.addEventListener('change',applyFilter);
phone.addEventListener('input',function(){var s=phone.value.replace(/\D/g,'');if(s[0]==='8'||s[0]==='7')s=s.slice(1);s=s.slice(0,10);
 var r='';if(s.length){r='+7 ('+s.slice(0,3);if(s.length>=3)r+=')';if(s.length>3)r+=' '+s.slice(3,6);if(s.length>6)r+='-'+s.slice(6,8);if(s.length>8)r+='-'+s.slice(8,10);}phone.value=r;});
cm.addEventListener('input',function(){cnt.textContent=cm.value.length+' / 300';});
form.addEventListener('focusout',function(e){if(e.target.hasAttribute&&e.target.id&&form.querySelector('[data-error-for="'+e.target.id+'"]'))check(e.target);});
form.addEventListener('submit',function(e){e.preventDefault();var good=true,first=null;
 form.querySelectorAll('[required]').forEach(function(el){if(!check(el)){good=false;if(!first)first=el;}});
 if(!good){first.focus();ok.hidden=true;return;}
 form.reset();clearErr();cnt.textContent='0 / 300';ok.hidden=false;});
sel.addEventListener('change',function(){hidden.value=sel.value;});
window.addEventListener('scroll',function(){top.hidden=window.scrollY<300;});
top.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
})();
