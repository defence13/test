mapboxgl.accessToken = "pk.eyJ1IjoiYW5hbmR0aGFra2VyIiwiYSI6ImNqOWgwdTM0MTMybjQyd3J3ZGhtajRsNDMifQ.PnaJspdRrLYxLi7WDqo2Bw";
var map = window.map = new mapboxgl.Map({
    container: 'map',
    // style: 'mapbox://styles/mapbox/streets-v9',
    // style: 'mapbox://styles/mapbox/satellite-streets-v9',
    // style: 'mapbox://styles/mapbox/dark-v9',
    style: 'mapbox://styles/mapbox/streets-v11',
    center: [34.78865817346912, 48.38856254585163],
    zoom: 10.2
});

mapboxgl.setRTLTextPlugin('https://api.mapbox.com/mapbox-gl-js/plugins/mapbox-gl-rtl-text/v0.2.3/mapbox-gl-rtl-text.js');

const language = new MapboxLanguage();
let i = 0;
setInterval(function() {
  map.setStyle(language.setLanguage(map.getStyle(), language.supportedLanguages[i]));
  if (i >= language.supportedLanguages.length - 1) {
    i = 0;
  } else {
    i += 1;
  }
}, 2000);

map.on('load', () => {
        
  // var marker = new mapboxgl.Marker(makeMarker('', 'Boo!'))
  // // var marker = new mapboxgl.Marker(makeMarker('https://www.unixstickers.com/image/cache/data/stickers/pacman/Pacman-light-blue-inky.sh-600x600.png', 'Boo!'))
  //   .setLngLat([34.87, 49.49])
  //   .addTo(map);

  
  // var marker2 = new mapboxgl.Marker(makeMarker('', 'Ahhh!'))
  // // var marker2 = new mapboxgl.Marker(makeMarker('https://d2trtkcohkrm90.cloudfront.net/images/emoji/apple/ios-10/256/face-screaming-in-fear.png', 'Ahhh!'))
  //   .setLngLat([34.88, 49.48])
  //   .addTo(map);


  var stoyanka = new mapboxgl.Marker(makeMarker('stoyanka', 'images/2.png', 'Стоянка (D5, D8)', ['gun']))
    .setLngLat([34.76256884794738, 48.40356661815529])
    .addTo(map);

  var stoyanka_2 = new mapboxgl.Marker(makeMarker('stoyanka_2', 'images/2-1.png', 'Стоянка-2 (D5, D8)', ['gun']))
    .setLngLat([34.76638133381326, 48.40700514284622])
    .addTo(map);

  var taro = new mapboxgl.Marker(makeMarker('taro', 'images/2.png', 'Таро (D5, D8)', ['gun']))
    .setLngLat([34.78993970667204, 48.42484807871046])
    .addTo(map);

  var sadok = new mapboxgl.Marker(makeMarker('sadok', 'images/2-1.png', 'Садок (D5, D8)', ['gun']))
    .setLngLat([34.78298705864564, 48.407894033945695])
    .addTo(map);

  var ekvator = new mapboxgl.Marker(makeMarker('ekvator', 'images/2.png', 'Екватор (D4, D6, D7)', ['gun', 'side-l']))
    .setLngLat([34.78086759471768, 48.38688323839552])
    .addTo(map);

  var ekvator_2 = new mapboxgl.Marker(makeMarker('ekvator_2', 'images/2-1.png', 'Екватор-2 (D4, D6, D7)', ['gun']))
    .setLngLat([34.788942872311004, 48.38801869777991])
    .addTo(map);

  var betonka = new mapboxgl.Marker(makeMarker('betonka', 'images/2.png', 'Бетонка (D4, D6, D7)', ['gun']))
    .setLngLat([34.789195552558034, 48.36664775385081])
    .addTo(map);

  var blindazh = new mapboxgl.Marker(makeMarker('blindazh', 'images/2.png', 'Бліндаж (D4, D6, D7)', ['gun']))
    .setLngLat([34.81735251745287, 48.355791738260514])
    .addTo(map);

  var pasha = new mapboxgl.Marker(makeMarker('pasha', 'images/2-1.png', 'Паша (D4, D6, D7)', ['gun']))
    .setLngLat([34.785400572563425, 48.3483404189306])
    .addTo(map);

});

let units = [
  {
    "id": "stoyanka",
    "name": "СТОЯНКА (D5, D8)",
    "gun": "Browning M2",
    "city": "Титорове",
    "personnel": new Array(
      'мол.с-нт Ханко Олександр Миколайович',
      'ст.солд Курбала Іван Сергійович',
      'рядовий Чечель Сергій Митрофанович',
    ),
  },
  {
    "id": "taro",
    "name": "ТАРО (D5, D8)",
    "gun": "Browning M2",
    "city": "Базилівщина",
    "personnel": new Array(
      'ст.солд Захаренко Владислав Олександрович',
      'ст.солд Шакалій Вячеслав Іванович',
      'солд Тихонов Андрій Валерійович',
      'солд Гузь Володимир Володимирович'
    ),
  },
  {
    "id": "ekvator",
    "name": "ЕКВАТОР (D4, D6, D7)",
    "gun": "Browning M2",
    "city": "Пашена Балка",
    "personnel": new Array(
      'ст.солд Іванченко Михайло Іванович',
      'солд Майборода Ігор Анатолійович',
      'солд Майборода Дмитро Олегович',
      'солд Острога Олександр Володимирович'
    ),
  },
  {
    "id": "betonka",
    "name": "БЕТОНКА (D4, D6, D7)",
    "gun": "Browning M2",
    "city": "Базилівщина",
    "personnel": new Array(
      'солд Попов Святослав Сергійович',
      'солд Лісівець Денис Сергійович',
      'солд Летючий Руслан Валерійович',
      'солд Попов Сергій Володимирович'
    ),
  },
  {
    "id": "blindazh",
    "name": "БЛІНДАЖ (D4, D6, D7)",
    "gun": "Browning M2",
    "city": "Базилівщина",
    "personnel": new Array(
      'с-нт Бабіч Альона Ігорівна',
      'ст.солд Костюченко Владислав Юрійович',
      'солд Летючий Руслан Валерійович',
      'солд Мотієнко Олександр Іванович',
    ),
  },
  
]

// Dummy collision check
// In practice it's not great to read getBoundingClientRect every frame, since
// it may force a browser layout.
function collide(m1, m2) {
  var r1 = m1.getElement().getBoundingClientRect();
  var r2 = m2.getElement().getBoundingClientRect();
  console.log(m1.getElement(), m2.getElement())
  if (Math.abs(r2.x - r1.x) < 50 && Math.abs(r2.y - r1.y) < 50) {
    return true;
  } else {
    return false;
  }
}

function makeMarker(id, url, label, type) {
  var node = document.querySelector('#marker-base').cloneNode(true);
  node.style.display = 'block';
  node.querySelector('img').src = url;
  node.querySelector('.marker').setAttribute("id", id);
  // console.log(node.querySelector('.marker'));

  var cl = node.querySelector('.marker').classList;
  cl.add.apply(cl, type);

  // node.querySelector('.marker').classList.add(type);
  node.querySelector('.label').innerText = label;
  return node;
}

function makeMarkerLightbox() {

  var wrapDiv = document.querySelector('#marker-lightbox-list');

  for(var c in units) {
    // console.log(units[c]['id']);

    var lightbowContainer = document.createElement('div');
    lightbowContainer.id = 'unit-' + units[c]['id']; 
    lightbowContainer.className = "unit";
    
    var closeBtn = document.createElement('button');
    closeBtn.innerText = 'закрити';
    closeBtn.setAttribute('onclick', 'closeFunc()');
    lightbowContainer.appendChild(closeBtn);

    var title = document.createElement('h4');
    var name = document.createElement('span');
    name.innerText = units[c]['name'];
    var city = document.createElement('span');
    city.innerText = units[c]['city'];
    title.appendChild(name);
    title.appendChild(city);
    lightbowContainer.appendChild(title);

    var caption = document.createElement('p');
    caption.innerText = 'Озброєння: ' + units[c]['gun'];
    lightbowContainer.appendChild(caption);

    var list = document.createElement('ul');
    for (const element of units[c]['personnel']) {
      var li = document.createElement('li');
      li.innerText = element;
      list.appendChild(li);
    }
    lightbowContainer.appendChild(list);

    // newElement.innerHTML = units[c];
    wrapDiv.appendChild(lightbowContainer);
  }
}
makeMarkerLightbox();


function clickFunc(element) {
  var units = document.getElementsByClassName('unit');
  var markers = document.getElementsByClassName('marker');
  for (const element of units) {
    element.style.display = 'none';
  }
  for (const element of markers) {
    element.classList.remove("active");
  }
  element.classList.add("active");
  var lbx = document.querySelector('#unit-' + element.id);
  lbx.style.display = 'block';
}

function closeFunc(btn) {
  var units = document.getElementsByClassName('unit');
  var markers = document.getElementsByClassName('marker');
  for (const element of units) {
    element.style.display = 'none';
    element.classList.remove("active");
  }
  for (const element of markers) {
    element.classList.remove("active");
  }
}