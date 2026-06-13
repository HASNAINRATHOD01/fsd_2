const expr=require("express")
const app=expr()
const multer=require("multer")
app.use(expr.static("../public",{index:"form.html"}))
var store=multer.diskStorage({destination:"LJU",filrname:function(req,file,cd){
    cd(null,file.fieldname+Date.now()+".pdf")//  if set file name as original name (file.originalname)
}})
var uplpod=multer({storage:store})
app.post("/data",uplpod.array("mypic",5),(req,res)=>{
    files=req.files
    if(files){
        res.set("content-type","text/html")
        for( i of files){
            res.write("<h1>your file name as<span style='color:red'>"+i.originalname+"</span>has been uploded</h1>")
        }
        res.send()
    }
})
app.listen(2007)

//uplpod.array("mypic",5) chnage this line in exam 
//file .fieldname+Date.now()+".pdf" change in exam