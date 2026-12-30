(function(){
  var KEY="ydzs_legal_lang";
  var root=document.documentElement;
  function apply(lang){
    root.setAttribute("data-lang",lang);
    root.lang=lang==="zh"?"zh-CN":"en";
    var btn=document.getElementById("lang-toggle");
    if(btn) btn.textContent=lang==="zh"?"EN":"中文";
    var body=document.body;
    if(body){
      var t=lang==="zh"?body.getAttribute("data-title-zh"):body.getAttribute("data-title-en");
      if(t) document.title=t;
    }
  }
  var saved="";
  try{ saved=localStorage.getItem(KEY)||""; }catch(e){}
  var initial=saved==="zh"||saved==="en" ? saved : ((navigator.language||"").toLowerCase().indexOf("zh")===0 ? "zh" : "en");
  apply(initial);
  var btn=document.getElementById("lang-toggle");
  if(btn){
    btn.addEventListener("click",function(){
      var next=root.getAttribute("data-lang")==="zh"?"en":"zh";
      try{ localStorage.setItem(KEY,next); }catch(e){}
      apply(next);
    });
  }
})();