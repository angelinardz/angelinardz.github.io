const clock = new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',hour:'numeric',minute:'2-digit'});
function showTime(){document.querySelector('time').textContent=clock.format(new Date())}
showTime();
setInterval(showTime,10000);
document.querySelector('#inbox').addEventListener('click',function(){
 this.textContent=this.parentNode.classList.toggle('unread')?'Mark as read':'Simulate new email'
});
document.querySelector('.list').addEventListener('change',()=>{
 document.querySelector('output').textContent=document.querySelectorAll('.list :checked').length+'/3'
});

const themeButton = document.querySelector('#theme');
function syncTheme(){
  const night = document.documentElement.dataset.theme === 'night';
  themeButton.setAttribute('aria-pressed', String(night));
  themeButton.title = night ? 'Switch to day mode' : 'Switch to night mode';
}
syncTheme();
themeButton.addEventListener('click', () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'night' ? 'day' : 'night';
  syncTheme();
  try { localStorage.setItem('portfolio-theme', root.dataset.theme) } catch {}
});

const glove = document.querySelector('#hook svg');
document.querySelector('#hook').addEventListener('click', () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  glove.animate(['rotate(0deg)','rotate(-21deg)','rotate(20deg)','rotate(-15deg)','rotate(12deg)','rotate(0deg)']
    .map(transform => ({transform})), {duration:850, easing:'ease-in-out'});
});
