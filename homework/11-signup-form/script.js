// Task 11: signupForm (Medium)
// Validate a signup form with three fields.
//
// - Name: empty "Name is required", shorter than 2 "Name is too short".
// - Email: empty "Email is required", no "@" or "." "Enter a valid email".
// - Password: empty "Password is required", shorter than 8 "Use at least 8 characters".
// - Check all three fields on every submit. Write one check function per field.
// - All correct: show "Welcome, " and the name in #success, then reset the form.
//
// Expected result:
// Submit empty: three errors.
// Correct data: no errors, welcome message, empty fields.

// your code
const form=document.getElementById("form");
const name=document.getElementById("name");
const nameE=document.getElementById("name-error");
const success=document.getElementById("success");

const email=document.getElementById("email");
const emailE=document.getElementById("email-error");


const password=document.getElementById("password");
const passwordE=document.getElementById("password-error");

form.addEventListener('click', (e)=>{
    e.preventDefault();
    if(!name.value.trim()){
        nameE.textContent="Name is required";
        
        
    }
    if (name.value.trim().length<2){
        nameE.textContent="Name is too short";
        
    }
    
    if(!email.value.trim()){
        emailE.textContent="Email is required";
        return;
    }
   if(!email.value.trim().includes('@') || !email.value.trim().includes('.')){
         emailE.textContent="Enter a valid email";
        return;
        
    }

    if(!password.value.trim()){
        passwordE.textContent="Password is required";
        password.classList.add('invalid');
        
        
    }
   if(password.value.trim().length<8){
         passwordE.textContent="Use at least 8 characters";
         password.classList.add('invalid');
        
        
    }
    
      else{
       nameE.textContent="";
        emailE.textContent="";
        passwordE.textContent="";
        success.textContent="welcome ";
      }  
       
      
    
})





