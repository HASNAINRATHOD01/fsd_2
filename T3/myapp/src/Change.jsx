function Change(){
    function handleChange(event){
        console.log(event.target.value)
    }
    return(<input type="text" name="uname" onChange={handleChange}/>)
}
export default Change