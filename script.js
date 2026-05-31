// Contact Form Validation

document
.getElementById("contactForm")
.addEventListener("submit", function(event){

    event.preventDefault();

    let name =
    document.getElementById("name").value;

    let email =
    document.getElementById("email").value;

    let phone =
    document.getElementById("phone").value;

    let message =
    document.getElementById("message").value;

    if(
        name === "" ||
        email === "" ||
        phone === "" ||
        message === ""
    ){
        alert("Please fill all fields");
        return;
    }

    let emailPattern =
    /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!email.match(emailPattern)){
        alert("Enter valid email");
        return;
    }

    alert("Form Submitted Successfully");
});


// TO DO LIST

function addTask(){

    let taskInput =
    document.getElementById("taskInput");

    let task =
    taskInput.value;

    if(task === ""){
        alert("Please enter task");
        return;
    }

    let li =
    document.createElement("li");

    li.innerHTML =
    task +
    ' <button onclick="removeTask(this)">Remove</button>';

    document
    .getElementById("taskList")
    .appendChild(li);

    taskInput.value = "";
}

function removeTask(button){
    button.parentElement.remove();
}