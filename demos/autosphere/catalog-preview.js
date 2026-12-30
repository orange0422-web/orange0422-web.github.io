'use strict';
// These are the three presentation cars already shown on the original homepage, not a database export.
const cars = [
  {id:'flyingspur',brand:'Bentley',model:'Flying Spur',year:'2021',photo:'featured-sedan',fuel_type:'Petrol'},
  {id:'autobiography',brand:'Range Rover',model:'Autobiography',year:'2022',photo:'featured-suv',fuel_type:'Not provided'},
  {id:'db11',brand:'Aston Martin',model:'DB11',year:'2020',photo:'featured-coupe',fuel_type:'Petrol'},
];
const params = new URLSearchParams(location.search);
const title = c => c.brand + ' ' + c.model;
const put = (root,sel,value) => {
  const node = root.querySelector(sel);
  if(node) node.textContent = value;
};
function setPhoto(node,c) {
  node.src = '../assets/images/' + c.photo + '.webp';
  node.alt = title(c);
}
const list = document.querySelector('.result-list');
if(list) {
  const model = (params.get('model') || '').trim().slice(0,100);
  const year = (params.get('year') || '').trim().slice(0,10);
  put(document,'[data-query-model]',model ? 'Model: ' + model : 'Any model');
  put(document,'[data-query-year]',year ? 'Year: ' + year : 'Any year');
  const selected = cars.filter(c => (!model || title(c).toLowerCase().includes(model.toLowerCase())) && (!year || c.year === year));
  if(!model && !year) list.append(document.querySelector('#no-query').content.cloneNode(true));
  else if(!selected.length) list.append(document.querySelector('#no-results').content.cloneNode(true));
  else {
    for(const c of selected) {
      const node = document.querySelector('#result-card').content.cloneNode(true);
      put(node,'[data-title]',title(c));
      put(node,'[data-year]',c.year);
      put(node,'[data-price]','—');
      put(node,'[data-location]','Not provided');
      put(node,'[data-fuel]',c.fuel_type);
      setPhoto(node.querySelector('[data-photo]'),c);
      node.querySelector('[data-detail]').href = 'car-detail.html?id=' + c.id;
      list.append(node);
    }
    document.querySelector('[data-more]').hidden = false;
  }
}
const detail = document.querySelector('[data-car]');
if(detail) {
  const c = cars.find(x => x.id === params.get('id'));
  if(!c) detail.after(document.querySelector('#car-missing').content.cloneNode(true));
  else {
    put(detail,'[data-title]',title(c));
    setPhoto(detail.querySelector('[data-photo]'),c);
    for(const field of detail.querySelectorAll('[data-value]')) field.textContent = c[field.dataset.value] || '—';
    detail.hidden = false;
  }
}
