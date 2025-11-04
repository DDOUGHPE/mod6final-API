HEY ITS TIM
I had a lot of fun with API project, this is what i felt like software development would feel like. I went with a 8 pack of APIS although i went thru at least 15 that i couldn't get configured. MOMA API is tricky because some entries don't have a image available. Other than that, enjoy!



CODE GRAVEYARD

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