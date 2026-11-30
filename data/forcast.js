const request = require("request")

const forcast = (latitude , longtitude , callback) => {
    
const url = "https://api.weatherapi.com/v1/current.json?key=5b2cd34994da417292c114305262610&q=" + latitude + "," + longtitude

request ({url , json : true} , (error , response) =>{

    if (error){
        callback ("unable to connect api service" , undefined)
    }
    else if(response.body.error){
        callback(response.body.error.message , undefined)
    }
    else{
        callback (undefined , response.body.location.name + " it is : " + response.body.current.condition.text + " and temp is : " + response.body.current.temp_c)
    }

} )

}

module.exports = forcast