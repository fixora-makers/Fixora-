/* الكود المشترك لكل الصفحات: النافبار، الأيقونات، تسجيل الدخول. مش محتاج تعدل فيه. */
(function(){
  var D = window.FIXORA_DATA || {S:[]};
  var I = {
    bolt:'<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
    drop:'<path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z"/><path d="M9.500 14.500a2.500 2.500 0 0 0 2.500 2.500"/>',
    roller:'<rect x="4" y="3" width="14" height="5" rx="1"/><path d="M18 5.500h2v5h-8v3"/><rect x="10" y="13.500" width="4" height="7" rx="1"/>',
    tile:'<rect x="3" y="3" width="18" height="18" rx="1.500"/><path d="M12 3v9M3 12h18M7.500 12v9M16.500 12v9"/>',
    trowel:'<path d="M4 20l6-6"/><path d="M9 11l7-7 4 4-7 7z"/><path d="M9 11l4 4"/>',
    board:'<path d="M3 8l9-4 9 4-9 4z"/><path d="M3 12l9 4 9-4"/><path d="M3 16l9 4 9-4"/>',
    hammer:'<path d="M5 21l8-8"/><path d="M11 6l3-3 7 7-3 3z"/><path d="M10 7l7 7"/>',
    tools:'<path d="M14.700 6.300a4 4 0 0 0-5.400 5.100L3 17.700 6.300 21l6.300-6.300a4 4 0 0 0 5.100-5.400l-2.600 2.600-2.400-.6-.6-2.400z"/>',
    headset:'<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.500"/><rect x="17" y="14" width="4" height="6" rx="1.500"/><path d="M19 20c0 1.500-2 2-5 2"/>'
  };
  var S = D.S || [];
  function digits(t){
    return String(t==null?'':t).replace(/[\u0660-\u0669]/g,function(c){return c.charCodeAt(0)-1632;}).replace(/[\u06F0-\u06F9]/g,function(c){return c.charCodeAt(0)-1776;});
  }
  function wa(t){ return '20' + digits(t).replace(/\D/g,'').replace(/^0/,''); }
  var WA = wa(D.bookingPhone || '01065428357');
  var HOME = /github\.io$/.test(location.hostname) ? '/'+location.pathname.split('/')[1]+'/' : (location.protocol==='file:' ? 'index.html' : '/');
  function svg(k){ return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(I[k]||I.tools)+'</svg>'; }
  function nav(active){
    var h = '<a href="'+HOME+'"'+(active==='home'?' aria-current="page"':'')+'>الرئيسية</a>';
    S.forEach(function(s){
      if(s.id==='other') return;
      h += '<a href="trade.html?t='+s.id+'"'+(active===s.id?' aria-current="page"':'')+'>'+s.n+'</a>';
    });
    h += '<a href="support.html"'+(active==='support'?' aria-current="page"':'')+'>خدمة العملاء</a>';
    return h;
  }

  /* ===== تسجيل الدخول (محفوظ على جهاز العميل) ===== */
  var KEY = 'fixora_user';
  function user(){ try{ return JSON.parse(localStorage.getItem(KEY)); }catch(e){ return null; } }
  function setUser(u){ try{ localStorage.setItem(KEY, JSON.stringify(u)); return true; }catch(e){ return false; } }
  function logout(){ try{ localStorage.removeItem(KEY); }catch(e){} location.href = 'login.html'; }

  window.FIXORA = {D:D, home:HOME, WA:WA, I:I, S:S, svg:svg, wa:wa, digits:digits, nav:nav, user:user, setUser:setUser, logout:logout};

  /* "أهلاً فلان · تسجيل الخروج" في الفوتر */
  var w = document.getElementById('who'), u = user();
  if(w && u){
    w.textContent = 'أهلاً ' + (u.name||'') + ' · ';
    var a = document.createElement('a');
    a.href = '#'; a.textContent = 'تسجيل الخروج';
    a.onclick = function(e){ e.preventDefault(); logout(); };
    w.appendChild(a);
  }
})();
