import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!url || !publishableKey) {
  throw new Error('Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in .env.local');
}

export const db = createClient(url, publishableKey);
export const $ = id => document.getElementById(id);
export function el(tag, text, cls){const e=document.createElement(tag); if(text)e.textContent=text; if(cls)e.className=cls; return e}
export async function brand(){
  const {data:s}=await db.from('settings').select().single();
  if(!s)return {};
  document.title=s.site_name; $('name').textContent=s.site_name; $('tag').textContent=s.tagline;
  document.documentElement.style.setProperty('--main',s.color);
  return s;
}
export function card(p){
  const a=el('article');
  if(p.photo){const i=el('img');i.src=p.photo;i.alt=p.title;a.append(i)}
  a.append(el('span',p.status,'tag '+p.status),el('h3',p.title),el('div',p.location),el('b','₹'+p.price+' lakh'),el('div',p.size));
  return a;
}
