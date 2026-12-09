window.addEventListener("DOMContentLoaded", function() {
  let current_lang = localStorage.getItem(`lang`);
  
  if (current_lang == 'en') {
    document.querySelector(`.tabl`).classList.add(`en`);
    document.querySelector(`.tabl`).classList.remove(`jp`);
    
    document.querySelector(`#en__button`).classList.add(`active`);
    document.querySelector(`#jp__button`).classList.remove(`active`);
  } else {
    document.querySelector(`.tabl`).classList.add(`jp`);
    document.querySelector(`.tabl`).classList.remove(`en`);
    
    document.querySelector(`#jp__button`).classList.add(`active`);
    document.querySelector(`#en__button`).classList.remove(`active`);
  };
  
  let button = document.querySelectorAll(`.language`);
  button.forEach((btn) => {
    btn.addEventListener('click', function() {
      document.querySelector(`#jp__button`).classList.toggle(`active`);
      document.querySelector(`#en__button`).classList.toggle(`active`);
      document.querySelector(`.tabl`).classList.toggle(`en`);
      document.querySelector(`.tabl`).classList.toggle(`jp`);
      
      let cur = document.querySelector(`.active`).getAttribute(`id`);
      if (/en/.test(cur)) {
        localStorage.setItem(`lang`, `en`);
      } else {
        localStorage.setItem(`lang`, `jp`);
      };
    });
  });
  
  let game_button = document.querySelectorAll(`.horizontal, .vertical`);
  game_button.forEach((btn) => {
    btn.addEventListener('click', function() {
      let c = btn.getAttribute(`id`);
      btn.classList.toggle(`active`);
      document.querySelector(`.tabl`).classList.toggle(c);
    });
  });
});
