const form = document.getElementById("admissionForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let course = document.getElementById("course").value;

    if(name === "" || email === "" || phone === "" || course === "Select Course"){

        message.innerHTML = "Please fill all fields.";
        message.style.color = "red";
        return;
    }

    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!email.match(emailPattern)){

        message.innerHTML = "Please enter a valid email.";
        message.style.color = "red";
        return;
    }

    let phonePattern = /^[0-9]{10}$/;

    if(!phone.match(phonePattern)){

        message.innerHTML = "Phone number must be 10 digits.";
        message.style.color = "red";
        return;
    }

    message.innerHTML = "Admission Form Submitted Successfully!";
    message.style.color = "green";

    alert("Your admission form has been submitted successfully.");

    form.reset();

});