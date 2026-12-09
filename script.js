'use strict';
const d=window.PROFILE;
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
const link=(text,url,cls)=>{const a=el('a',cls,text);a.href=url;return a};
const profile=document.querySelector('#profile');
const photo=el('img','portrait');photo.src=d.photo;photo.alt=d.name;photo.width=283;photo.height=283;profile.append(photo);
const contact=el('div');contact.append(el('h2','side-heading','about'),el('p','',d.location),link(d.email,'mailto:'+d.email));
const social=el('div','social');d.links.forEach(x=>social.append(link(x.label,x.url)));contact.append(social,el('h2','side-heading','languages'),el('p','',d.languages),link('Download CV ↓',d.cv,'cv-button'));profile.append(contact);
const content=document.querySelector('#content');
function section(id,title,color,n=3){const s=el('section','section');s.id=id;s.style.setProperty('--accent',color);const h=el('h2');h.append(el('span','',title.slice(0,n)),document.createTextNode(title.slice(n)));s.append(h);content.append(s);return s;}
section('interests','interests','#16820d').append(el('p','',d.interests));
const paperById=new Map(d.publications.map(p=>[p.id,p]));
function timeline(id,title,color){const s=section(id,title,color);d[id].forEach(x=>{const row=el('article','entry'),body=el('div'),top=el('div','entry-top');top.append(x.url?link(x.title,x.url,'entry-title'):el('span','entry-title',x.title),el('span','role',x.role));body.append(top);if(x.description)body.append(el('p','description',x.description));(x.papers||[]).forEach(i=>{const p=paperById.get(i);if(p){const r=el('p','related');r.append(link(p.title,'#publication-'+i));body.append(r)}});row.append(el('div','date',x.date),body);s.append(row)});}
timeline('education','education','#1761b9');timeline('experience','experience','#008989');timeline('training','training','#c44e38');timeline('research','research projects','#5269d9');
const pubs=section('publications','publications / workshops','#1761b9');
d.publications.forEach(p=>{const a=el('article','pub');a.id='publication-'+p.id;a.append(el('div','pub-title',p.title));const authors=el('p','authors');p.authors.split(d.name).forEach((part,i)=>{if(i)authors.append(el('strong','',d.name));authors.append(document.createTextNode(part))});a.append(authors,el('p','venue',p.venue+' · '+p.year));const links=el('div','pub-links');p.links.forEach(l=>links.append(link(l.label,l.url)));a.append(links);pubs.append(a)});
const refs=section('references','references','#008989');d.references.forEach(r=>{const p=el('p','ref');p.append(link(r.title,r.url),document.createElement('br'),el('small','',r.detail));refs.append(p)});
if('IntersectionObserver' in window){const nav=[...document.querySelectorAll('nav a')];const observer=new IntersectionObserver(items=>{items.forEach(item=>{if(item.isIntersecting){nav.forEach(a=>a.classList.toggle('active',a.hash==='#'+item.target.id))}})},{rootMargin:'-65px 0px -65% 0px'});document.querySelectorAll('.section').forEach(s=>observer.observe(s));}
