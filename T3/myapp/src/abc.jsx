function click(){
    function handleClick(){
        // alert("welcome to lju")
        alert("it is double clicked")
    }
    const mystyle={color:"white",backgroundColor:"black",padding:"10px 20px",margin:"200px", }
    return(<>
    <center>
        <button style={mystyle} onDoubleClick={handleClick}>Click</button>
    </center>
    </>)
}
export default click