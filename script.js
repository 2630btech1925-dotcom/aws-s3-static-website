
function greetUser() {

    let name = document.getElementById("username").value;

    if (name.trim() === "") {
        document.getElementById("message").innerHTML =
            "Please enter your name!";
    }

    else {
        document.getElementById("message").innerHTML =
            "Welcome, " + name + "! Thanks for visiting CloudSpace.";
    }

}
