const express = require('express')
const app = express()
const port = process.env.PORT || 5000

const path = require("path")
const { title } = require('process')
const x = path.join(__dirname,"../public")
app.use(express.static(x))

// ////////////////////////////////////////////////////////////////////////

app.set('view engine','hbs')

const viewDirec = path.join(__dirname,'../temp1/views')
app.set('views',viewDirec)

const hbs = require('hbs')
const partialsPath = path.join(__dirname,'../temp1/partials')
hbs.registerPartials(partialsPath)

app.get('/',(req,res)=>{
    res.render('index')
})
// //////////////////////////////////////////////////

const geocode = require('./tools/geocode')
const forecast = require('./tools/forecastFile')

app.get('/weather',(req,res)=>{
    if(!req.query.address){
        return res.send({
            error:'You must provide address'
        })
    }
geocode(req.query.address,(error,data)=>{
     if(error){
            return res.send({error})
        }
     forecast(data.latitude,data.longitude,(error,forecastData)=>{
        if(error){
            return res.send({error})
        }
        res.send({
             location: req.query.address,
             latitude :data.latitude,
             longitude :  data.longitude,
             forecast : forecastData
        })
     })   
})

})



app.listen(port, () => {
    console.log('Server is running on port 5000');
});