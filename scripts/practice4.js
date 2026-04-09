//save data
$("#saveBtn").click(function (e) {
    e.preventDefault();

    // get the values from the input fields
    const username = $("#username").val().trim();

    // save multiple records
    const user = {
        username: $("#username").val().trim(),
        name: $("#name").val().tirm(),
        age: $("#age").val(),
        password: $("#password").val().trim()
    };

    //save the value in local storage
    //save the values to local storage
    //localStorage.setItem("name", name);
    //localStorage.setItem("age", age);
    //localStorage.setItem("password", password);



    let users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));
    
    $("form").get(0).reset();
 


    //save the values to local storage
    localStorage.setItem("username", username);
    localStorage.setItem("name", name);
    localStorage.setItem("age", age);
    localStorage.setItem("password", password);

}); 



//Retieve data
$("#retrieveBtn").click(function (e) {
    e.preventDefault();

 // pull the information from local storage 
    const storedUsername = localStorage.getItem("username");
    const storedName = localStorage.getItem("name")
    const storedAge = localStorage.getItem("age")
    
    $("#username").val(username);

    const newCard = `
    <div class="card-body">
        <h5 class="card-tittle">${storedUsername} </h5>
        <p class="card-text">${storedName}</p>
        <p class="card-text">${storedAge}</p>
    </div> 
    `;
});

// Delete data
$("deleteBtn").click(function (e){
    e.preventDefault():
    const confirmation = confirm("Are your sure your want to delete the data?")
    if(confirmation){
        // by key 
        // localStorage.removetItem("username");
    }
});