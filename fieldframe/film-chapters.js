/* Chapter times are filled from the final narration timeline before publishing. */
const film=document.querySelector('#fieldframe-film');
const chapterButtons=[...document.querySelectorAll('button[data-source-time]')];
chapterButtons.forEach(button=>button.addEventListener('click',()=>{
  film.currentTime=Number(button.dataset.time||button.dataset.sourceTime);
  film.play().catch(()=>{});
}));
film.addEventListener('timeupdate',()=>{
  let active=0;
  chapterButtons.forEach((button,index)=>{if(film.currentTime>=Number(button.dataset.time||button.dataset.sourceTime))active=index;});
  chapterButtons.forEach((button,index)=>button.setAttribute('aria-current',String(index===active)));
});
chapterButtons[0].setAttribute('aria-current','true');
