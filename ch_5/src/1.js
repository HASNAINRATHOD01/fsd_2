var expr=require("express")
var app=expr()
// app.use(expr.static(__dirname))
// app.use(expr.static(__dirname,
// {index:"1.html"}))
// app.use(expr.static("public",{index:"1.html"})) if .html file name is not index.html pass {indexL1.html}

// var path=require("path")
// var sp=path.join(__dirname,"../public")
// app.use(expr.static(sp,{index:"1.html"}))
// console.log(__dirname)
// console.log(sp)
// app.listen(8090)


/* use relative path 
app.use(expr.static("../public":{index:"1.html"})) */
app.use(expr.static("../public",{index:"1.html"}))
app.use(expr.static("../img"))
app.listen(2007)