function validateForm(event){
    event.preventDefault();
    let data = new FormData(event.target);
    let name = data.get("name").trim();
    let email = data.get("email").trim();
    if(!name){
        alert("Name must not be empty");
        return;
    }
    if(!/[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-zA-Z]{2,4}/.test(email)){
        alert("Email is invalid");
        return;
    }
    alert("Form Submitted")
}