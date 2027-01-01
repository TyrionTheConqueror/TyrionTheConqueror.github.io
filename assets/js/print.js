function buildPaper(d){
 const urls=[[cv.email,'mailto:'+cv.email],[cv.phone,'tel:'+cv.phone.replaceAll(' ','')],['LinkedIn',cv.linkedin],['GitHub',cv.github],['tyriontheconqueror.github.io',cv.website]];
 const block=(title,html)=>`<section><h2>${title}</h2>${html}</section>`;
 $('#paper').innerHTML=`<div class="pagecv">
 <div class="mast"><h1>${d.name}</h1><strong>${d.role}</strong></div>
 <div class="handles" dir="ltr">${urls.map(([txt,u])=>`<a href="${u}">${txt}</a>`).join('')}</div>
 <div class="facts"><b>${d.location}</b><span>${d.availability}</span><span>${t('انگلیسی','English')} · ${d.english}</span><span>${t('نظام وظیفه','Military service')} · ${d.status}</span></div>
 <p class="abstract">${d.bio}</p>
 ${block(t('سوابق کاری','Professional experience'),d.jobs.map(j=>`<article><div class="job"><h3>${j[0]}</h3><span>${j[2]}</span></div><b class="org">${j[1]}</b><p>${j[4]}</p></article>`).join(''))}

 ${block(t('مهارت‌های فنی','Technical skills'),cv.skills.map((g,i)=>`<div class="skillcv"><b>${d.groups[i]}</b><span dir="ltr">${g.map(s=>s[0]).join(' · ')}</span></div>`).join(''))}
 ${block(t('تحصیلات و دوره‌ها','Education & courses'),`<div class="job"><h3>${d.degree}</h3><span>${d.years}</span></div><p>${d.school}</p>
 <div class="study"><span><bdi>CS50x</bdi> · ${d.course}</span><span>${d.learning} · <bdi dir="ltr">${d.courses}</bdi></span></div>`)}
 </div>`;
}
render();sync();

