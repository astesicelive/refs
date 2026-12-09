let div_el = document.createElement('div');
div_el.setAttribute('class', 'tabl');

let table_container = document.createElement('table');

let first_row = document.createElement('tr');
let first_row_cell = document.createElement('th');
first_row.appendChild(first_row_cell);

character_order.forEach((cur) => {
  let general = info[cur];
  let th = document.createElement('th');
  th.setAttribute('class', `${general.game}__h`);
  
  ['jp','en'].forEach((lang) => {
    let div = document.createElement('div');
    div.setAttribute('class', lang);
    let list = general.name[lang];
    for (let i = 0; i < list.length; i++) {
      div.appendChild(document.createTextNode(list[i]));
      if (i + 1 < list.length) {
        div.appendChild(document.createElement('br'));
      };
    };
    th.appendChild(div);
  });
  
  first_row.appendChild(th);
});
table_container.appendChild(first_row);

character_order.forEach((speaker) => {
  let chara = info[speaker];
  
  let row = document.createElement('tr');
  let current = document.createElement('th');
  current.setAttribute('class', `${chara.game}__v`);
  
  ['jp','en'].forEach((lang) => {
    let div = document.createElement('div');
    div.setAttribute('class', lang);
    let label = chara.name[lang];
    for (let i = 0; i < label.length; i++) {
      div.appendChild(document.createTextNode(label[i]));
      if (i + 1 < label.length) {
        div.appendChild(document.createElement('br'));
      };
    };
    current.appendChild(div);
  });
  row.appendChild(current);
  
  character_order.forEach((target) => {
    let cur_txt = '';
    let cur_cell = document.createElement('td');
    ['jp','en'].forEach((lang) => {
      let div = document.createElement(`div`);
      div.setAttribute('class', lang);
      try {
        let sel = chara['field'][speaker][target].names;
        let list = sel;
        if (speaker != target) {
          list = sel[lang];
        };
        for (let i = 0; i < list.length; i++) {
          div.appendChild(document.createTextNode(`・ ${list[i] || ''}`));
          if (i + 1 < list.length) {
            div.appendChild(document.createElement('br'));
          };
        };
      } catch (e) {
        //console.error(e);
        div.appendChild(document.createTextNode(''));
      };
      cur_cell.appendChild(div);
    });
    cur_cell.setAttribute('class', `${chara.game}__v ${info[target].game}__h`);
    
    row.appendChild(cur_cell);
  });
  
  table_container.appendChild(row);
});

div_el.appendChild(table_container);
document.body.appendChild(div_el);
