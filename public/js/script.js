let form = document.getElementById("f1")
let country = document.getElementById("country")
let info = document.getElementById("info")

form.addEventListener("submit",(e)=>{
    e.preventDefault()
    weatherFun()
   
})

const error = document.getElementById("error")
const latitude = document.getElementById("latitude")
const longitude = document.getElementById("longitude")
const forecast = document.getElementById("forecast")
const locationMsg = document.getElementById("location")

const weatherFun = async ()=>{
   try{
    const count = country.value
    const res  = await fetch('http://localhost:5000/weather?address='+count)
    const data =await res.json()
    console.log(data)
    if(data.error){
        error.innerHTML = data.error
       error.style.display = 'block'
       info.style.display = 'none'
    }
    else{
        locationMsg.innerHTML=`Country: ${data.location}`
        latitude.innerHTML = `Latitude: ${data.latitude}`
        longitude.innerHTML = `Longitude: ${data.longitude}`
        forecast.innerHTML = `Temperature: ${data.forecast}`

        info.style.display='block'
        error.innerHTML = ''
          error.style.display = 'block'
    }
     form.reset()
   }
   catch(e){
    console.log(e)
   }
}
