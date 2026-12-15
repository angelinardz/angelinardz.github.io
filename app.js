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
