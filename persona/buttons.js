window.addEventListener("DOMContentLoaded", function() {
  let lang = 'jp';
  let stored_lang = localStorage.getItem(`lang`);
  
  if (stored_lang == 'en') {
    lang = 'en';
  };
  document.querySelector(`.tabl`).classList.add(lang);
  document.querySelector(`#${lang}__button`).classList.add(`active`);
  
  let button = document.querySelectorAll(`.language`);
  button.forEach((btn) => {
    btn.addEventListener('click', function() {
      ['jp','en'].forEach((la) => {
        document.querySelector(`#${la}__button`).classList.toggle(`active`);
        document.querySelector(`.tabl`).classList.toggle(la);
      });
      
      let cur = document.querySelector(`.active`).getAttribute(`id`);
      if (/en/.test(cur)) {
        localStorage.setItem(`lang`, `en`);
      } else {
        localStorage.setItem(`lang`, `jp`);
      };
    });
  });

  let game_button = document.querySelectorAll(`.horizontal, .vertical`);

  game_button.forEach((c) => {
    let t = c.getAttribute(`id`);
    let loc_class = localStorage.getItem(t);
    if (loc_class == t) {
      document.querySelector(`.tabl`).classList.add(t);
      document.querySelector(`#${t}`).classList.add(`active`);
    };
  });
  
  game_button.forEach((btn) => {
    btn.addEventListener('click', function() {
      let c = btn.getAttribute(`id`);
      btn.classList.toggle(`active`);
      let t = document.querySelector(`.tabl`).classList;
      t.toggle(c);
      if (t.contains(c)) {
        localStorage.setItem(c, c);
      } else {
        localStorage.setItem(c, '');
      };
    });
  });
});
