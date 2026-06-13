export default function Form(){
    function handleSubmit(e){
        e.preventDefault()

        alert("Form submitted")
    }
        return (<form onSubmit={handleSubmit}>
            <input type="text" />
            <input type="submit" />
            </form>)
}
