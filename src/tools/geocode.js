const request = require('request')
const geocode = (address,callback) =>{
const geocodeUrl= "https://nominatim.openstreetmap.org/search?q=" + encodeURIComponent(address) + "&format=json&limit=1"
 request({url:geocodeUrl,json:true,headers: {
            'User-Agent': 'MyWeatherNodeApp/1.0'
         }},(error,response)=>{

    if(error){
        callback('Unable to connect geocde service',undefined)
    }
     else if(response.body.html || response.statusCode !== 200){
        callback("Server error or invalid request", undefined)
    }
   else if(response.body.length === 0){
        callback("error location")
       }
       else{
           callback(undefined,{
             longitude : parseFloat(response.body[0].lon),
             latitude : parseFloat(response.body[0].lat)
           })
       }
})
}

module.exports = geocode