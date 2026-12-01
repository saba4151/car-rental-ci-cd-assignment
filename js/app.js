const cars = [
  {id:'1', name:'Toyota RAV4', type:'SUV', price:65, icon:'🚙'},
  {id:'2', name:'Nissan GT-R', type:'Sport', price:120, icon:'🏎️'},
  {id:'3', name:'Hyundai Elantra', type:'Sedan', price:45, icon:'🚘'},
  {id:'4', name:'Kia Sportage', type:'SUV', price:70, icon:'🚗'}
];
const params = new URLSearchParams(location.search);
const selected = cars.find(c => c.id === params.get('id')) || cars[0];
const $ = id => document.getElementById(id);
if ($('cars')) {
  const filter = $('filter');
  if (['all','SUV','Sport','Sedan'].includes(params.get('type'))) filter.value = params.get('type');
  function render() {
    const list = cars.filter(c => filter.value === 'all' || c.type === filter.value);
    $('cars').innerHTML = list.map(c => `<article class="car"><h2>${c.name}</h2><p>${c.type}</p><div class="car-picture">${c.icon}</div><p>Automatic · $${c.price}/day</p><a class="button" href="details.html?id=${c.id}">View details</a></article>`).join('');
    $('empty').hidden = list.length !== 0;
  }
  filter.addEventListener('change', render); render();
}
if ($('details')) {
  $('car-name').textContent = selected.name;
  $('car-picture').textContent = selected.icon;
  $('car-info').textContent = selected.type + ' · Automatic transmission · Air conditioning';
  $('car-price').textContent = '$' + selected.price + ' / day';
  $('rent').href = 'checkout.html?id=' + selected.id;
}
if ($('booking')) {
  $('summary').textContent = selected.name + ' — $' + selected.price + ' per day';
  function update(){ $('total').textContent = 'Total: $' + selected.price * Number($('days').value); }
  $('days').addEventListener('input', update); update();
  $('booking').addEventListener('submit', e => { e.preventDefault(); $('confirmation').textContent = 'Booking confirmed! (Demo)'; });
}
