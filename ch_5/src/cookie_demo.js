var expr=require("express")
var app=expr()

var cp=require("cookie-parser")
app.use(cp())
// app.get("/cookie",(req,res)=>{

//     res.cookie("fname","Express")/* syntax to set cookie =>res.cookie("name","value"),to read data=> req.cookies(),to delete cookie=>res.clearCookie("name") */
//     res.cookie("lname","js")
//     res.cookie("id","2")
//     res.cookie("email","abc@gmail.com")
//     res.clearCookie("fname") //to delete fname cookie


//     res.send(req.cookies)
// })

app.get("/cookie",(req,res)=>{

   
    res.cookie("id","2",{"expires":new Date(Date.now()+10000)}) // to remove cookie after mili 10000 second
    res.cookie("email","abc@gmail.com",{maxAge:2000})// to remove cookie after mili 10000 second

    
    res.send(req.cookies)
})

app.listen(8089)