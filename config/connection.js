const mongoose= require("mongoose")

const connectionString =process.env.CONNECTIONSTRING

mongoose.connect(connectionString).then((res)=>{
    console.log("MongoDb Connected with Cookpedia Server");
    
}).catch((err)=>{
    console.log("Connection Failed");
    console.log(err);
    
    
})