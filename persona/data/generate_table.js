let table_container = document.createElement('table');

let first_row = document.createElement('tr');
let first_row_cell = document.createElement('th');
first_row.appendChild(first_row_cell);

character_order.forEach((cur) => {
  let txt = document.createTextNode(info[cur].name.jp);
  let th = document.createElement('th');
  th.appendChild(txt);
  first_row.appendChild(th);
});
table_container.appendChild(first_row);

character_order.forEach((speaker) => {
  let chara = info[speaker];
  
  let row = document.createElement('tr');
  let current = document.createElement('th');
  let label = document.createTextNode(chara.name.jp);
  current.appendChild(label);
  row.appendChild(current);
  
  character_order.forEach((target) => {
    let cur_txt = '';
    try {
      let sel = chara['field'][speaker][target].names;
      if (speaker == target) {
        cur_txt = sel.join('<br>') || '';
      } else {
        cur_txt = sel.jp.join('<br>') || '';
      };
    } catch (e) {
      console.error(e);
    };
    let cur_cell = document.createElement('td');
    cur_cell.appendChild(document.createTextNode(cur_txt));
    
    row.appendChild(cur_cell);
  });
  
  table_container.appendChild(row);
});

document.body.appendChild(table_container);
