async function loadPortfolio(){
 const config=await fetch('portfolio.json').then(r=>r.json()).catch(()=>({}));
 if(config.email){document.getElementById('email-link').href='mailto:'+config.email;document.getElementById('email-link').textContent='Email ↗'}
 if(config.linkedin){let a=document.getElementById('linkedin-link');a.href=config.linkedin;a.style.display='inline'}
 if(config.github){let a=document.getElementById('github-link');a.href=config.github;a.style.display='inline'}
 const data=await fetch('projects.json').then(r=>r.json()).catch(()=>({projects:[],certificates:[]}));
 const grid=document.getElementById('project-grid');const projects=data.projects||[];
 document.getElementById('project-count').textContent=projects.length+' project'+(projects.length===1?'':'s');
 if(!projects.length){grid.innerHTML='<div class="empty">No projects added yet. Add a project folder inside <code>Projects/</code>, then commit and push. The portfolio build will find it automatically.</div>'}
 projects.forEach(p=>{let card=document.createElement('article');card.className='project-card';
 card.innerHTML=`<span class="project-category">${esc(p.category||'Academic Project')}</span><h3>${esc(p.title)}</h3><p>${esc(p.description||'Project materials and files.')}</p><div class="project-meta">${(p.skills||[]).map(s=>`<span class="tag">${esc(s)}</span>`).join('')}</div><div class="project-files">${(p.files||[]).map(f=>`<a href="${safeUrl(f.url)}" target="_blank">${esc(f.label)} ↗</a>`).join('')}</div>`;
 grid.appendChild(card)});
 const cert=document.getElementById('certificate-list');
 (data.certificates||[]).forEach(c=>{let a=document.createElement('a');a.href=safeUrl(c.url);a.textContent=c.name;a.target='_blank';cert.appendChild(a)});
 if(!(data.certificates||[]).length)cert.innerHTML='<span class="muted">No certificates added yet. Put certificate PDFs in Certificates/ and push.</span>';
 document.getElementById('year').textContent=new Date().getFullYear();
}
function esc(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function safeUrl(s){return String(s||'').replace(/"/g,'%22')}
loadPortfolio();
