/*
1. Variables
2. Functions
3. Loops
4. Conditional St.
5. Error Handling
6. Event Listeners
7. Pop Ups
8. DOM
*/

//Keywords are reserved words in prog. lang. that you as a developer cannot use for anything else expect for what they have already been assigned for.

//const, var, let will let you define variables.
//number, decimals, char, sentence, Boolean (true/false), 

// let result_Of_Student = "pass";
// let age = 19;

//Functions

/*2 parts of the function
1. Function definition
2. Function CALL

Arguments/Parameters - Extra information you pass to the functions.
*/

// function greet_user( name ) {
//   console.log("Hello, welcome to my first website!! " + name);
// }

// greet_user("Ifrah");


// function add ( a , b ) {
//   let result = a + b;
//   return result;
// }

// let answer = add(20, 34);
// console.log("The answer is " + answer);

// let marks = 93; //number
// let attendance = "clear";

// if (marks > 90 && attendance == "clear") {
//   console.log("Congratulations, you have passed!!");
// }
  
// else if (marks > 80) {
//   console.log("You have passed, but work harder!!");
// }
  
// else {
//   console.log("Hard Luck, you failed!");
// }

//1. User - defined 
//2. In-built function

//3 types of pops that you can raise.

// alert("Welcome to my web page");

// let response = confirm("Do you want to continue?");
// console.log(response);

// let response = prompt("what is your name habibi?");
// console.log(response);


//DONKEY WORK
// console.log("1");
// console.log("2");
// console.log("3");
// console.log("4");
// console.log("5");

// console.log("Donkey work ends!!");

//SMART - LOOPS

// for (let i=2; i<=20;i=i+2) {
//   console.log(i);
// }

// let control_of_togglebtn = document.getElementById("toggle-theme");

// let control_of_edu = document.getElementById("edu");

// control_of_togglebtn.addEventListener("click", function(){
//   console.log("Toggle button was clicked!!!");
//   control_of_edu.innerHTML= "MASTI";
// });

/*Tasks that need JavaScript Implementation 
1. Make Toggle Theme Button work
2. Make the contact me Section work 
  2a. Make the form collect all the information entered by the user.
  2b. Create a Database backend and connect this app via API.

3. Make Admin Login Button work
4. Make Admin Login Section work
  4a. Checking the Username and password, only show user responses if the credentials are correct. 
  4b. Make Admin login section disappear and User responses section should be visible.

5. Fetch all messages from the DB and show them in the user responses section.
*/


/*
1. Variables
2. Functions
3. Loops
4. Conditional St.
5. Error Handling
6. Event Listeners
7. Pop Ups
8. DOM
*/

//Task - Making Toggle Btn work

let control_of_toggleBtn = document.getElementById("toggle-theme");

control_of_toggleBtn.addEventListener('click', function(){
  document.body.classList.toggle("dark-theme");
});


//Task - Making the admin login section work.

let control_of_admin_login_section = document.getElementById("admin-login");

function showAdminLogin(){
  control_of_admin_login_section.style.display = "block";
}


//Google Apps Script URL

let db_url = "https://script.google.com/macros/s/AKfycbzvTgd_ba1JKko35q3SfGyNueMCy9rmjxPi_4LGr_wbKBIYC-DwW0bzZG9E5Zufgz0j6Q/exec";

let adminToken = "";


//Task - Making Contact Form work.

let control_of_contactform = document.getElementById("contact-form");

control_of_contactform.addEventListener("submit", async function(event){
  event.preventDefault();

  let name = document.getElementById("name_input").value;
  let email = document.getElementById("email_input").value;
  let subject = document.getElementById("subject_input").value;
  let msg = document.getElementById("msg_input").value;

  try {

    let response = await fetch(
      db_url,
      {
        method: "POST",
        headers: {
          "Content-Type": "text/plain; charset=utf-8"
        },
        body: JSON.stringify({
          action: "submit",
          name: name,
          email: email,
          subject: subject,
          message: msg
        })
      }
    );

    let result = await response.json();

    if(result.success){
      alert("Message Submitted!");
      control_of_contactform.reset();
    }
    else{
      alert(result.message);
    }

  }

  catch(error){
    console.error(error);
    alert("Something went wrong, please try again later!");
  }

});


//Task - Making the admin login section work.

let control_of_admin_form = document.getElementById("admin-form");

let control_of_user_responses = document.getElementById("user-responses");

control_of_admin_form.addEventListener("submit", async function(event){

  event.preventDefault();

  let username = document.getElementById("input_username").value;

  let password = document.getElementById("input_password").value;

  try {

    let response = await fetch(
      db_url,
      {
        method: "POST",
        headers: {
          "Content-Type": "text/plain; charset=utf-8"
        },
        body: JSON.stringify({
          action: "login",
          username: username,
          password: password
        })
      }
    );

    let result = await response.json();

    if(result.success){

      alert("Access Granted!");

      adminToken = result.token;

      //Hide admin login and show user responses.

      control_of_admin_login_section.style.display = "none";

      control_of_user_responses.style.display = "block";

      //Fetch messages from Google Sheets.

      get_messages();

    }
    else{
      alert(result.message);
    }

  }

  catch(error){
    console.error(error);
    alert("Something went wrong, while trying to login!");
  }

});


//Task - Bring back the responses from the DB
//and show them in User responses.

async function get_messages(){

  try {

    let response = await fetch(
      db_url,
      {
        method: "POST",
        headers: {
          "Content-Type": "text/plain; charset=utf-8"
        },
        body: JSON.stringify({
          action: "getResponses",
          token: adminToken
        })
      }
    );

    let result = await response.json();

    if(!result.success){

      alert(result.message);

      return;
    }

    let control_of_user_responses_div =
      document.getElementById("user-messages");

    //Clear previously displayed messages.

    control_of_user_responses_div.innerHTML = "";

    result.responses.forEach(
      responses => {

        //Create a new div for each response.

        let control_of_new_div = document.createElement("div");

        let name_paragraph = document.createElement("p");

        let email_paragraph = document.createElement("p");

        let subject_paragraph = document.createElement("p");

        let message_paragraph = document.createElement("p");

        let date_paragraph = document.createElement("p");

        //Display response details.

        name_paragraph.textContent =
          "Name: " + responses.name;

        email_paragraph.textContent =
          "Email: " + responses.email;

        subject_paragraph.textContent =
          "Subject: " + responses.subject;

        message_paragraph.textContent =
          "Message: " + responses.message;

        date_paragraph.textContent =
          "Date: " + responses.timestamp;

        //Create a separator.

        let separator = document.createElement("hr");

        //Append paragraphs inside the new div.

        control_of_new_div.appendChild(name_paragraph);

        control_of_new_div.appendChild(email_paragraph);

        control_of_new_div.appendChild(subject_paragraph);

        control_of_new_div.appendChild(message_paragraph);

        control_of_new_div.appendChild(date_paragraph);

        control_of_new_div.appendChild(separator);

        //Append the new div inside user-messages.

        control_of_user_responses_div.appendChild(control_of_new_div);

      }
    );

  }

  catch(error){

    console.error(error);

    alert("Something went wrong, while fetching the user responses!");

  }

}
