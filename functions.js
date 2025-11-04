

// CAT PICTURE API
async function getCatPicture() {
  const catImgArea = document.getElementById("cat-output")
  const getCatButton = document.getElementById("cat-api")
  const api_key = "live_v5WcvXckQ0neka3iFtIXfIUhFlY3ALcFBHQoThKDNw8SPiihkslTV5GVSm883Hex";
  const url = `https://api.thecatapi.com/v1/images/search?limit=1`;
 fetch(url,{headers: {
      'x-api-key': api_key
    }})
 .then((response) => {
   return response.json();
 })
.then((data) => {
  let imagesData = data;
  imagesData.map(function(imageData) {
    
    let image = document.createElement('img');
    image.src = `${imageData.url}`;
    catImgArea.innerHTML = "";
    catImgArea.appendChild(image)
    // getCatButton.addEventListener("click");
});
})
};
// DOG PICTURE API
async function getdogPicture() {
  const dogImgArea = document.getElementById("dog-output")
  const getDogButton = document.getElementById("dog-api")
  const api_key = "live_mndM0r4hFHzs4FbA8rPaIiXg4UIGl5SZqqHwbnk9gM73XlpFwwJBOry7FzgkA4Ge";
  const url = `https://api.thedogapi.com/v1/images/search?limit=1`;
 fetch(url,{headers: {
      'x-api-key': api_key
    }})
 .then((response) => {
   return response.json();
 })
.then((data) => {
  let imagesData = data;
  imagesData.map(function(imageData) {
    
    let image = document.createElement('img');
    image.src = `${imageData.url}`;
    dogImgArea.innerHTML = "";
    dogImgArea.appendChild(image)
    // getDogButton.addEventListener("click");
});
})
};
// AURTHOR SEARCH API
async function bookSearch() {
const searcharea = document.getElementById("book-output")

const bookvalue = document.getElementById("bookvalue").value;
let url = `https://openlibrary.org/search/authors.json?q=${bookvalue}`

  try {
    const response = await fetch(url) 
    if(!response.ok) {
      throw new Error("Could not fetch resource");
    }
    const data = await response.json();
    const topwork = data.docs[0].top_work
    const authorname = data.docs[0].name;
    const authornameslot = document.getElementById("authorname")
    // const bookimg = data.docs.cover_i
    // const cover = document.getElementById("bookimg")
    // const fullname = data.docs.title
    // cover.src= bookimg;
    searcharea.innerHTML = `${topwork} by ${authorname}`
 }
  catch(error) {
    console.error(error);
  }

}
// POKEMON API
async function pokemonsearch() {
  const pokemonvalue = document.getElementById("pokemonsearch").value
  const pokearea = document.getElementById("poke-output")
  let url = `https://pokeapi.co/api/v2/pokemon/${pokemonvalue}`
  
  try {
    const response = await fetch(url)
    if(!response.ok) {
      throw new Error("Could not fetch from PokeAPI")
    }
    const data = await response.json();
      console.log(data)
    const pokesprite = data.sprites.front_default;
  
    let img = document.createElement('img')
    img.src = pokesprite
    pokearea.innerHTML = ""
    pokearea.appendChild(img)
    
  }
  catch(error) {
    pokearea.innerHTML = "Pokemon Name Invalid, check spelling or existence"
  }
}
// Weather APi
async function getWeather() {
fetch("https://api.open-meteo.com/v1/forecast?latitude=32.7668&longitude=-96.5992&hourly=temperature_2m,precipitation_probability&forecast_days=1&wind_speed_unit=mph&temperature_unit=fahrenheit")
.then((response) => {
  return response.json();
})
.then((data) => {
  const showtemparea = document.getElementById("weather-output")
  const currenttemp = data.hourly.temperature_2m[23]
  const temptime = data.hourly.time[23]

  showtemparea.innerHTML = `${currenttemp} Degrees in Mesquite Texas at ${temptime}`
})
};
// random MOMA art pic API
async function momaPic() {
    const min = 12000
    const max = 12999
    let randomIDnum = Math.floor(Math.random() * (max - min) + min) 
    const artpicarea = document.getElementById("phonespecs-output")
  fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${randomIDnum}`)
  .then((response) => {
    return response.json()
  })
  .then((data) => { 
    let artpic = data.primaryImage;
    let name = data.title;
    let img = document.createElement('img')
    img.src = artpic
    artpicarea.innerHTML = ""
    artpicarea.innerHTML = name
    artpicarea.appendChild(img)
  })
};
// superhero API (labeled coffee)
async function coffeePic() {
  const min = 1
  const max = 731
  let ranIDnum = Math.floor(Math.random() * (max - min) + min)
  const heropicarea = document.getElementById("coffee-output")
  fetch(`https://superheroapi.com/api.php/6c60ae831ef185aeca6cb43e9778ed1b/${ranIDnum}/biography`)
  .then((res) => {
    return res.json()
  })
    .then((data) => {
      console.log(data)
    let realname = data['full-name'];
    let name = data.name;
    let pub = data.publisher;
    heropicarea.innerHTML = `${realname} AKA ${name},  ${pub}`
  }
)};
// nbaroster API
async function nbaRoster() {
    const min = 1
    const max = 50
    let ranIDnum = Math.floor(Math.random() * (max - min) + min)

  fetch(`https://v2.nba.api-sports.io/teams?id=${ranIDnum}`, {
	"method": "GET",
	"headers": {
		"x-rapidapi-host": "v1.basketball.api-sports.io",
		"x-rapidapi-key": "5fc1fc7f521b01c7258774b96e299e7c"
	}
})
.then(response => {
  return response.json()
})
.then((data) => {
  console.log(data)
  const nbainfoarea = document.getElementById("nbaapi-output")
  const nbaconf = data.response[0].leagues.standard.conference
  const nbadiv = data.response[0].leagues.standard.conference
  const nbaname = data.response[0].name
  const nbalogo = data.response[0].logo
    let img = document.createElement('img')
    img.src = nbalogo
    nbainfoarea.appendChild(img)
    nbainfoarea.innerHTML = `${nbaname} ${nbaconf} Conference ${nbadiv} Division`
})
.catch(err => {
	console.log(err);
});
}

function all() {
  getCatPicture();
  getdogPicture();
  bookSearch();
  pokemonsearch();
  momaPic();
  coffeePic();
  nbaRoster();

}
  // .then((data) => {
  //   console.log(data)})  
  // } 
// console.log(response)
// // Attributes for timezone and location
// const latitude = response.latitude();
// const longitude = response.longitude();
// const elevation = response.elevation();
// const utcOffsetSeconds = response.utcOffsetSeconds();

// console.log(
// 	`\nCoordinates: ${latitude}°N ${longitude}°E`,
// 	`\nElevation: ${elevation}m asl`,
// 	`\nTimezone difference to GMT+0: ${utcOffsetSeconds}s`,
// );

// const hourly = response.hourly();

// // Note: The order of weather variables in the URL query and the indices below need to match!
// const weatherData = {
// 	hourly: {
// 		time: Array.from(
// 			{ length: (Number(hourly.timeEnd()) - Number(hourly.time())) / hourly.interval() }, 
// 			(_, i) => new Date((Number(hourly.time()) + i * hourly.interval() + utcOffsetSeconds) * 1000)
// 		),
// 		temperature_2m: hourly.variables(0).valuesArray(),
// 		precipitation: hourly.variables(1).valuesArray(),
// 		precipitation_probability: hourly.variables(2).valuesArray(),
// 		showers: hourly.variables(3).valuesArray(),
// 		rain: hourly.variables(4).valuesArray(),
// 	},
// };

// // 'weatherData' now contains a simple structure with arrays with datetime and weather data
// console.log("\nHourly data", weatherData.hourly)
  
// }















// async function getdogPicture() {
// const headers = new Headers({
//   "Content-Type": "application/json",
//   "x-api-key": "live_mndM0r4hFHzs4FbA8rPaIiXg4UIGl5SZqqHwbnk9gM73XlpFwwJBOry7FzgkA4Ge"
// });

// let requestOptions = {
//   method: 'GET',
//   headers: headers,
//   redirect: 'follow'
// };

// fetch("https://api.thedogapi.com/v1/images/search?size=med&mime_types=jpg&format=json&has_breeds=true&order=RANDOM&page=0&limit=1", requestOptions)
//   .then(response => response.json())
//   .then(result => console.log(result))
//   .catch(error => console.log('error', error))
// //   const xapikey = "live_mndM0r4hFHzs4FbA8rPaIiXg4UIGl5SZqqHwbnk9gM73XlpFwwJBOry7FzgkA4Ge" 
// //   const dogurl = "https://api.thedogapi.com/v1/images/search?limit=1"
//   const getdogbutton = document.getElementById("dog-api")
//   const dogimgarea = document.getElementById("dog-output")
// //   const respoLnse = await  fetch(dogurl,{headers: {
// //       'x-api-key': xapikey
// //     }})


// //   console.log(data)
//   const img = document.createElement("img")
//   img.src = data.url
//   getdogbutton.addEventListener("click", getdogPicture)
//   dogimgarea.appendChild(img)
// };

// const apikey = "5fc1fc7f521b01c7258774b96e299e7c"
// const response = await fetch("https://v2.nba.api-sports.io/leagues", requestOptions)

// async function getLines() {
// const response = await fetch("https://v2.nba.api-sports.io/leagues", requestOptions)

// let myHeaders = new Headers();
// myHeaders.append("x-rapidapi-key", "5fc1fc7f521b01c7258774b96e299e7c");
// myHeaders.append("x-rapidapi-host", "v2.nba.api-sports.io");

// let requestOptions = {
//   method: 'GET',
//   headers: myHeaders,
//   redirect: 'follow'
// };

// fetch("https://v2.nba.api-sports.io/leagues", requestOptions)
//   .then(response => response.text())
//   .then(result => console.log(result))
//   .catch(error => console.log('error', error));
// }





//     let myHeaders = new Headers();
// myHeaders.append("x-rapidapi-key", "5fc1fc7f521b01c7258774b96e299e7c");
// myHeaders.append("x-rapidapi-host", "v2.nba.api-sports.io");

// let requestOptions = {
//   method: 'GET',
//   headers: myHeaders,
//   redirect: 'follow'
// };




//     fetch("https://v2.nba.api-sports.io/leagues", requestOptions)
//   .then(response => response.text())
//   .then(result => console.log(result))
//   .catch(error => console.log('error', error));
// }
