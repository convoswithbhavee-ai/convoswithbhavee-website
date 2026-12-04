/* Pages CMS content loader: all fetched paths are same-origin files produced by build.js. */
(async () => {
  const read = async path => { try {const r=await fetch(path,{cache:'no-cache'});return r.ok?await r.json():null;}catch{return null;} };
  const str = x => typeof x === 'string' ? x.trim() : '';
  const safeImg = x => {let p=str(x);if(!p)return ''; if(p.startsWith('public/'))p='/'+p.slice(7); if(p.startsWith('images/'))p='/'+p;return p.startsWith('/')&&!p.startsWith('//')||/^https:\/\//i.test(p)?p:'';};
  const put=(selector,val)=>{const el=document.querySelector(selector);if(el&&str(val))el.textContent=str(val);};
  const bg=(selector,src)=>{const el=typeof selector==='string'?document.querySelector(selector):selector;const url=safeImg(src);if(!el||!url)return;el.style.backgroundImage=`url(${JSON.stringify(url)})`;el.classList.add('has-image');el.setAttribute('aria-label','Podcast photograph');};
  const urlLink=(label,url)=>{const p=str(url);if(!/^https:\/\//i.test(p))return null;const a=document.createElement('a');a.href=p;a.textContent=label;a.target='_blank';a.rel='noopener noreferrer';return a;};
  const [home,host,about,social,guest,episodes]=await Promise.all([
    read('/content/homepage.json'),read('/content/host.json'),read('/content/about.json'),read('/content/social.json'),read('/content/guest-enquiry.json'),read('/content/episodes-index.json')]);
  if(home){
    const logo=document.getElementById('site-logo');const fallback=document.getElementById('logo-fallback');const logoSrc=safeImg(home.website_logo);
    if(logo&&logoSrc){logo.onerror=()=>{logo.hidden=true;if(fallback)fallback.hidden=false;};logo.onload=()=>{logo.hidden=false;if(fallback)fallback.hidden=true;};logo.src=logoSrc;}
    if(document.querySelector('.hero')){
      put('.hero h1',home.title);put('.hero-script',home.subtitle);put('.hero-copy>p:nth-of-type(3)',home.description);bg('.hero-media',home.hero_image);for(let i=1;i<=3;i++){bg(`[data-pillar-image="${i}"]`,home[`pillar_image_${i}`]);}
    }
  }
  if(host){
    if(document.querySelector('.host')){put('.host h2',host.name);put('.host-copy>p:nth-of-type(3)',host.biography);bg('.host-photo',host.portrait);}
    if(document.querySelector('.host-page')){
      put('.host-page h1',host.name);if(str(host.biography)){const el=document.querySelector('.host-biography');el.replaceChildren();for(const part of host.biography.split(/\n\s*\n/)){const p=document.createElement('p');p.textContent=part;el.append(p)}}
      bg('.host-portrait',host.portrait);
      for(let i=1;i<=3;i++){bg(`[data-photo="host.moment_${i}"]`,host[`moment_${i}`]);put(`[data-achievement="${i}"]`,host[`achievement_${i}`]);}
      put('.achievements-description',host.achievements_description);
    }
  }
  if(about){put('.about-band h2',about.heading);put('.about-band .narrow>p:nth-of-type(2)',about.description);
    if(document.querySelector('#about-body')&&str(about.description)){const el=document.getElementById('about-body');el.replaceChildren();for(const part of about.description.split(/\n\s*\n/)){const p=document.createElement('p');p.textContent=part;el.append(p)}}
    bg('.philosophy-photo',about.candid_photo);
  }
  if(guest){put('.guest-band h2',guest.heading);put('.guest-band .narrow>p:nth-of-type(2)',guest.description);}
  if(social){
    const linklist=document.querySelector('.social-links');if(linklist){linklist.replaceChildren();let count=0;for(const [name,key] of [['YouTube','youtube'],['Instagram','instagram']]){const a=urlLink(name,social[key]);if(a){linklist.append(a);count++}}if(!count)linklist.textContent='Social channels coming soon.';}
    for(const key of ['youtube','instagram']){const field=document.querySelector(`[data-social="${key}"]`);const a=urlLink(key[0].toUpperCase()+key.slice(1),social[key]);if(field&&a)field.replaceWith(a);}
  }
  const all=Array.isArray(episodes)?episodes.filter(e=>e&&e.published===true):[];
  const withSlug=all.map((e,i)=>({...e,_slug:str(e.slug)||str(e.title).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||`episode-${i+1}`}));
  const card=e=>{const art=document.createElement('article');art.className='episode-card';const cover=document.createElement('div');cover.className='photo-placeholder episode-photo';cover.textContent='Guest photo / thumbnail';bg(cover,e.thumbnail||(str(e.youtube_url).includes('WxHdcJlaZHI')?'https://img.youtube.com/vi/WxHdcJlaZHI/hqdefault.jpg':''));const body=document.createElement('div');body.className='episode-body';const m=document.createElement('p');m.className='eyebrow';m.textContent=[str(e.guest),str(e.profession)].filter(Boolean).join(' · ');const h=document.createElement('h3');h.textContent=str(e.title)||'New conversation';const d=document.createElement('p');d.textContent=str(e.description).slice(0,180);const a=document.createElement('a');a.className='pending';a.href='/episode.html?slug='+encodeURIComponent(e._slug);a.textContent='Watch episode →';body.append(m,h,d,a);art.append(cover,body);return art;};
  const homepageGrid=document.querySelector('.episodes-band:not(.all-episodes) .episode-grid');if(homepageGrid){homepageGrid.replaceChildren();const displayed=withSlug.slice(-3).reverse();if(!displayed.length){homepageGrid.textContent='New conversations coming soon.'}else displayed.forEach(e=>homepageGrid.append(card(e)));while(homepageGrid.children.length<3){const slot=document.createElement('article');slot.className='episode-card upcoming-card';slot.innerHTML='<div class="photo-placeholder episode-photo" role="img" aria-label="Future guest photo">Guest photograph</div><div class="episode-body"><p class="eyebrow">Upcoming guest</p><h3>New conversation coming soon</h3><p>More inspiring stories are on the way.</p></div>';homepageGrid.append(slot)}}
  const episodeGrid=document.querySelector('[data-all-episodes]');if(episodeGrid){episodeGrid.replaceChildren();const list=[...withSlug].reverse();let shown=0;const render=()=>{list.slice(shown,shown+8).forEach(e=>episodeGrid.append(card(e)));shown+=8;const btn=document.querySelector('.load-more');if(btn)btn.hidden=shown>=list.length;};if(list.length)render();else episodeGrid.textContent='New conversations coming soon.';document.querySelector('.load-more')?.addEventListener('click',render);}
  const detail=document.querySelector('[data-episode-detail]');if(detail){
    const query=new URLSearchParams(location.search);const slug=query.get('slug');const e=withSlug.find(x=>x._slug===slug);
    if(e){put('#episode-title',e.title);document.title=`${str(e.title)} | Convos with Bhavee`;put('#episode-byline',[e.guest,e.profession].filter(Boolean).join(' · '));put('#episode-description',e.description);put('#episode-guest-name',e.guest);put('#episode-guest-bio',e.guest_bio);put('#episode-meta',[e.episode_number?`Episode ${e.episode_number}`:'Episode',str(e.date)].filter(Boolean).join(' · '));bg('#episode-guest-photo',e.guest_photo||e.thumbnail);
      const take=document.getElementById('episode-takeaways');if(take){ const items=[   e.takeaway_1,   e.takeaway_2,   e.takeaway_3,   e.takeaway_4,   e.takeaway_5 ].filter(x=>str(x));if(items.length){take.replaceChildren();for(const x of items){const li=document.createElement('li');li.textContent=x;take.append(li)}}}
      const socialwrap=document.getElementById('guest-socials');for(const [label,key] of [['Website','guest_website'],['Instagram','guest_instagram']]){const a=urlLink(label,e[key]);if(a)socialwrap?.append(a)}
      const youtube=str(e.youtube_url);let videoId='';try{const u=new URL(youtube);if(['youtube.com','www.youtube.com','m.youtube.com'].includes(u.hostname)){videoId=u.searchParams.get('v')||u.pathname.match(/^\/(?:shorts|live|embed)\/([\w-]+)/)?.[1]||'';}else if(u.hostname==='youtu.be'){videoId=u.pathname.slice(1)}}catch{} if(videoId&&/^[\w-]{11}$/.test(videoId)){const iframe=document.createElement('iframe');iframe.src=`https://www.youtube-nocookie.com/embed/${videoId}`;iframe.title=str(e.title)||'Podcast episode';iframe.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';iframe.allowFullscreen=true;document.getElementById('episode-video')?.replaceChildren(iframe)}
    }else{put('#episode-title','Episode not found');put('#episode-description','Please return to the Episodes page to choose a published conversation.')}
    const related=document.querySelector('[data-related-episodes]');if(related){related.replaceChildren();withSlug.filter(x=>x!==e).slice(-3).reverse().forEach(x=>related.append(card(x)));}
    const url=location.href;const wa=document.getElementById('share-whatsapp');if(wa)wa.href='https://wa.me/?text='+encodeURIComponent(url);const li=document.getElementById('share-linkedin');if(li)li.href='https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(url);
    document.getElementById('copy-episode')?.addEventListener('click',()=>{navigator.clipboard?.writeText(url).then(()=>put('#copy-status','Link copied')).catch(()=>put('#copy-status','Copy the address from the browser bar'))});
  }
})();
