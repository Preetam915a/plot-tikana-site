// Paste from Supabase > Project Settings > API. Use the anon (public) key, never service_role.
const db = supabase.createClient('https://YOUR-PROJECT.supabase.co', 'YOUR-ANON-KEY');
const $ = id => document.getElementById(id);
function el(tag, text, cls){const e=document.createElement(tag); if(text)e.textContent=text; if(cls)e.className=cls; return e}
async function brand(){
  const {data:s}=await db.from('settings').select().single();
  if(!s)return {};
  document.title=s.site_name; $('name').textContent=s.site_name; $('tag').textContent=s.tagline;
  document.documentElement.style.setProperty('--main',s.color);
  return s;
}
function card(p){
  const a=el('article');
  if(p.photo){const i=el('img');i.src=p.photo;i.alt=p.title;a.append(i)}
  a.append(el('span',p.status,'tag '+p.status),el('h3',p.title),el('div',p.location),el('b','₹'+p.price+' lakh'),el('div',p.size));
  return a;
}
