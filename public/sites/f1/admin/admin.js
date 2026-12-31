(()=> {
"use strict";
const site=document.body.dataset.site||location.pathname.match(/\/(f[1-4])\//)?.[1];
const loginPanel=document.getElementById("loginPanel"),editorPanel=document.getElementById("editorPanel");
const loginForm=document.getElementById("loginForm"),password=document.getElementById("password");
const loginStatus=document.getElementById("loginStatus"),saveStatus=document.getElementById("saveStatus");
const fields=document.getElementById("fields"),search=document.getElementById("search"),revisionLabel=document.getElementById("revision");
const saveButton=document.getElementById("saveButton");let content={},revision=0,language="de",dirty=false;
const editableKeys=new Set(["text-01","text-04","text-05","text-06","text-08","text-09","text-10","text-11","text-12","text-13","text-14","text-16","text-17","text-18","text-19","text-20","text-21","text-22","text-23","text-24","text-25","text-26","text-27","stat-18plus","stat-3plus","text-28","text-29","text-30","static-practice-name","static-phone","static-email","static-brand","static-location","static-wordmark","hero-title-prefix","hero-title-line-1","hero-title-line-2"]);
function pickEditableContent(source){return Object.fromEntries(Object.entries(source||{}).filter(([key,value])=>editableKeys.has(key)&&value&&typeof value==="object"));}
document.getElementById("siteLabel").textContent=site.toUpperCase()+" · unabhängige Textversion";
const api=(path,options={})=>fetch(path,{credentials:"same-origin",cache:"no-store",...options,headers:{"content-type":"application/json",...(options.headers||{})}});
function status(node,message,type=""){node.textContent=message;node.className="status "+type;}
function showEditor(){loginPanel.classList.add("hidden");editorPanel.classList.remove("hidden");}
function showLogin(){editorPanel.classList.add("hidden");loginPanel.classList.remove("hidden");password.focus();}
async function loadContent(){
 const fallback=await fetch("../content-defaults.json",{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("Не удалось загрузить исходные тексты.");return r.json();});
 content=pickEditableContent(fallback.content||{});revision=0;
 const live=await api("/api/content?site="+site).then(async r=>{if(!r.ok)throw Error("Ошибка загрузки содержимого.");return r.json();});
 if(live.revision>0){content=pickEditableContent(live.content);revision=live.revision;}
 render();revisionLabel.textContent="Версия сохранения: "+revision;dirty=false;status(saveStatus,"Изменений нет.");
}
function render(){
 fields.replaceChildren();
 const query=search.value.trim().toLocaleLowerCase(language==="ru"?"ru":"de");
 for(const [key,value] of Object.entries(content)){
  const current=String(value[language]??"");
  const other=String(value[language==="de"?"ru":"de"]??"");
  if(query&&!current.toLocaleLowerCase().includes(query)&&!other.toLocaleLowerCase().includes(query))continue;
  const card=document.createElement("article");card.className="field";
  const head=document.createElement("div");head.className="field-head";
  const title=document.createElement("div");title.className="field-title";title.textContent=(value.de||"Textfeld").slice(0,115);
  head.append(title);
  const label=document.createElement("label");label.textContent=language==="de"?"Deutscher Text":"Русский текст";
  const area=document.createElement("textarea");area.value=current;area.rows=Math.min(7,Math.max(2,Math.ceil(current.length/85)));
  area.setAttribute("aria-label",label.textContent+" — "+(value.de||key));
  area.addEventListener("input",()=>{content[key][language]=area.value;dirty=true;status(saveStatus,"Есть несохранённые изменения.");});
  card.append(head,label,area);fields.append(card);
 }
 if(!fields.children.length){const empty=document.createElement("p");empty.className="hint";empty.textContent="Ничего не найдено.";fields.append(empty);}
}
async function checkSession(){
 const response=await api("/api/admin/session");if(response.ok){showEditor();await loadContent();}else showLogin();
}
loginForm.addEventListener("submit",async event=>{
 event.preventDefault();const button=document.getElementById("loginButton");button.disabled=true;status(loginStatus,"Проверяю пароль…");
 try{const response=await api("/api/admin/login",{method:"POST",body:JSON.stringify({password:password.value})});
  if(!response.ok){let detail={};try{detail=await response.json();}catch{}const messages={401:"Пароль не совпадает с ADMIN_PASSWORD в Preview (HTTP 401).",403:"Запрос отклонён проверкой Origin (HTTP 403).",429:"Слишком много попыток. Подожди 15 минут перед новой попыткой.",500:"Ошибка Pages Function (HTTP 500). Возможна проблема со схемой D1; нужны логи.",503:detail.error==="database_binding_missing"?"Preview Function не получила D1 binding DB (HTTP 503).":detail.error==="admin_secret_missing"?"Preview Function не получила secret ADMIN_PASSWORD (HTTP 503).":"Preview не настроен: неизвестная причина HTTP 503."};throw Error(messages[response.status]||`Ошибка входа: HTTP ${response.status}.`);}
  password.value="";showEditor();await loadContent();
 }catch(error){status(loginStatus,error.message,"error");}finally{button.disabled=false;}
});
document.querySelectorAll("[data-language]").forEach(button=>button.addEventListener("click",()=>{language=button.dataset.language;document.querySelectorAll("[data-language]").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));render();}));
search.addEventListener("input",render);
document.getElementById("logoutButton").addEventListener("click",async()=>{await api("/api/admin/logout",{method:"POST",body:"{}"});showLogin();});
document.getElementById("reloadButton").addEventListener("click",async()=>{if(dirty&&!confirm("Несохранённые изменения будут потеряны. Перезагрузить?"))return;try{await loadContent();}catch(e){status(saveStatus,e.message,"error");}});
saveButton.addEventListener("click",async()=>{
 if(!dirty){status(saveStatus,"Нет изменений для сохранения.");return;}
 saveButton.disabled=true;status(saveStatus,"Сохраняю…");
 try{const response=await api("/api/admin/content?site="+site,{method:"PUT",body:JSON.stringify({content,expectedRevision:revision})});
  const result=await response.json();if(response.status===401){showLogin();throw Error("Сессия истекла. Войдите снова.");}
  if(response.status===409)throw Error("Тексты были изменены в другой сессии. Перезагрузите данные перед сохранением.");
  if(!response.ok)throw Error("Не удалось сохранить изменения.");
  revision=result.revision;dirty=false;revisionLabel.textContent="Версия сохранения: "+revision;status(saveStatus,"Изменения сохранены.","ok");
 }catch(error){status(saveStatus,error.message,"error");}finally{saveButton.disabled=false;}
});
checkSession().catch(error=>{showLogin();status(loginStatus,error.message,"error");});
})();