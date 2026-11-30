const request = require("request")

const geocode = (address , callback)=>{

const geocodeUrl = "https://api.mapbox.com/geocoding/v5/mapbox.places/" + address + ".json?limit=1&session_token=IYVQb6PQVRHWgtFX46vET.0&access_token=pk.eyJ1IjoiaGlzaGFtYWhtZWQiLCJhIjoiY212cGR0Yno1MDBncTJ4c2RnMnR3c2h2NyJ9.lBMzR7Ml5KOMFQ3INOt0jQ"


request ({url : geocodeUrl  , json : true} , (error , response)=>{


if (error){
    callback ("unable to connect geocode service" , undefined)
}
else if (response.body.message){
    callback (response.body.message , undefined)
}
else if (response.body.features.length == 0){
    callback ("cant find location" , undefined)
}
else {
    callback (undefined , {
        latitude : response.body.features[0].center[0],
        longtitude : response.body.features[0].center[1]
    })
}
})

}

module.exports = geocode