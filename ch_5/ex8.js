//middlewhare
 var expr=require("express")
 var app=expr()
 const addName=(req,res,next)=>{
    req.name="abc"
    console.log("name added")

next()
}
const addCol=(req,res,next)=>{
    req.col="LJU"
    console.log("collage added")
    // next()
    res.send("end")// mcq
}
const marks=(req,res,next)=>{
    req.total=50+40
    console.log("marks added")
    next()
}
app.get("/student",addName,addCol,marks,(req,res)=>{

    res.send("student name:"+req.name+
             "student collage :"+req.col+
             "total marks :"+req.total)
}).listen(8001)