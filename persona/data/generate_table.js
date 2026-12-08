let table_container = document.createElement('table');

let first_row = document.createElement('tr');
let first_row_cell = document.createElement('th');
first_row.appendChild(first_row_cell);

character_order.forEach((name) => {
  let txt = document.createTextNode(name);
  let th = document.createElement('th');
  th.appendChild(txt);
  first_row.appendChild(th);
});

table_container.appendChild(first_row);

document.body.appendChild(table_container);
