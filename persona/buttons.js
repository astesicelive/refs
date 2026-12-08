window.addEventListener("DOMContentLoaded", function() {
  let current_lang = localStorage.getItem(`lang`);
  
  if (current_lang == 'en') {
    document.querySelector(`.tabl`).addClass(`en`);
    document.querySelector(`.tabl`).removeClass(`jp`);
  };
  
  let language_ele = document.querySelectorAll(`.language.active`);
});
