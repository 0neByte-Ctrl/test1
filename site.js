// Display resource modules from content.js. Use DOM methods so text remains safe to edit.
const cards = document.getElementById('cards');
for (const item of window.FIRST_FUTURES.pathways) {
  const card = document.createElement('article'); card.className = `card card-${['blue','orange','navy'].includes(item.color) ? item.color : 'blue'}`;
  const top = document.createElement('div'); top.className='card-top';
  const num = document.createElement('span'); num.className='card-num'; num.textContent=item.number;
  const arrow = document.createElement('span'); arrow.className='card-arrow'; arrow.setAttribute('aria-hidden','true'); arrow.textContent='↗'; top.append(num,arrow);
  const label=document.createElement('div'); label.className='card-label'; label.textContent=item.label;
  const title=document.createElement('h3'); title.textContent=item.title;
  const desc=document.createElement('p'); desc.className='card-description'; desc.textContent=item.description;
  const list=document.createElement('ul'); for(const topic of item.topics){const li=document.createElement('li'); li.textContent=topic; list.append(li)}
  const link=document.createElement('a'); link.className='card-link'; link.href=item.url; link.textContent=`Explore ${item.title} ↗`;
  card.append(top,label,title,desc,list,link); cards.append(card);
}
// Reveal only when motion is enabled; content is never hidden if JS fails.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target); }}), {threshold: .12});
  document.querySelectorAll('.card, .feature-copy, .closing').forEach(el => {el.classList.add('reveal'); observer.observe(el)});
}
