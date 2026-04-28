var expr=require("express")
var app=expr()
app.get("/",function(req,res)
{
    res.set("content-type","text/plain")
    //res.send("hello world") write with end
    res.write("good morning")
    //res.send("bye") trow error not allow to write any other type
    res.send()
})
app.listen(3000)
