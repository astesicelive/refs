let table_container = document.createElement('table');

let first_row = document.createElement('tr');
let first_row_cell = document.createElement('th');
first_row.appendChild(first_row_cell);

character_order.forEach((name) => {
  let txt = document.createTextNode(full_name[name].jp);
  let th = document.createElement('th');
  th.appendChild(txt);
  first_row.appendChild(th);
});
table_container.appendChild(first_row);

character_order.forEach((speaker) => {
  let row = document.createElement('tr');
  let current = document.createElement('th');
  let label = document.createTextNode(full_name[speaker].jp);
  current.appendChild(label);
  row.appendChild(current);
  
  character_order.forEach((target) => {
    let cur_txt = '';
    console.log(game[speaker]);
    try {
      if (speaker == target) {
        cur_txt = game[speaker][speaker][target].names[0] || '';
      } else {
        cur_txt = game[speaker][speaker][target].names.jp[0] || '';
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
