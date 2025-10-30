// load data from server
async function loadData() {
  // make request
  let request = await fetch("/data/closet.json");
  
  // parse json
  let data = await request.json();
  return data;
}

// draws a single card
function drawCard(entry) {
  return `
	  <img src="/img/closet/${entry.Image}.jpg">
	  <b>${entry.Brand}</b>
	  <i>${entry.Item}</i>
  `
}

function chooseRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

// show random outfit
async function showRandomOutfit() {
  let entries = await loadData();
  let tops = entries.filter(entry => entry.Category === 'Top');
  let bottoms = entries.filter(entry => entry.Category === 'Bottom');
  let shoes = entries.filter(entry => entry.Category === 'Shoe');
  let topGrid = document.querySelector('#top');
  let bottomGrid = document.querySelector('#bottom');
  let shoeGrid = document.querySelector('#shoe');
  topGrid.innerHTML = drawCard(chooseRandom(tops));
  bottomGrid.innerHTML = drawCard(chooseRandom(bottoms));
  shoeGrid.innerHTML = drawCard(chooseRandom(shoes));
}

window.onload = showRandomOutfit;

// browse button
let browseButton = document.getElementById('browse')
browseButton.addEventListener('click', function(event) {
  event.preventDefault();
  showRandomOutfit();
})

// top arrow
let topForward = document.getElementById('topforward')

async function showRandomTop() {
  let entries = await loadData();  
  let tops = entries.filter(entry => entry.Category === 'Top');
  let topGrid = document.querySelector('#top');
  topGrid.innerHTML = drawCard(chooseRandom(tops));
}

topForward.addEventListener('click', showRandomTop)

// bottom arrow
let bottomForward = document.getElementById('bottomforward')

async function showRandomBottom() {
  let entries = await loadData();  
  let bottoms = entries.filter(entry => entry.Category === 'Bottom');
  let bottomGrid = document.querySelector('#bottom');
  bottomGrid.innerHTML = drawCard(chooseRandom(bottoms));
}

bottomForward.addEventListener('click', showRandomBottom)

// shoe arrow
let shoeForward = document.getElementById('shoeforward')

async function showRandomShoe() {
  let entries = await loadData();  
  let shoes = entries.filter(entry => entry.Category === 'Shoe');
  let shoeGrid = document.querySelector('#shoe');
  shoeGrid.innerHTML = drawCard(chooseRandom(shoes));
}

shoeForward.addEventListener('click', showRandomShoe)

// about popup
let aboutButton = document.getElementById('about')
let aboutWindow = document.querySelector('.aboutcloset')

function aboutPopUp() {
  aboutWindow.classList.toggle('show');
}

aboutButton.addEventListener('click', aboutPopUp)

