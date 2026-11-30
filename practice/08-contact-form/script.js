// Task 8: contactForm (Medium)
// Validate two fields, each with its own error.
//
// - Empty name: "Name is required" in #name-error.
// - Message shorter than 10 characters: "Message is too short" in #message-error.
// - Check both fields on every submit.
// - Both correct: show "Message sent" in #success and reset the form.
//
// Expected result:
// Submit empty: two errors.
// Correct data: no errors, "Message sent", empty fields.

// your code
const form=document.getElementById("form");
const name=document.getElementById("name");
const errorN=document.getElementById("name-error");
const text=document.getElementById("text");
const errorMess=document.getElementById("message-error");
const success=document.getElementById("success");

form.addEventListener('submit', (e)=>{
    e.preventDefault();
    let Valid=true;
    
    
   if(!name.value.trim()){
         errorN.textContent="Name is required";
        errorMess.textContent="";
        success.textContent="";
        Valid=false;
        
    }
    
    if(text.value.trim().length<10){
         errorN.textContent="";
        errorMess.textContent="Message is too short";
        success.textContent="";
         Valid=false;
        
    }
    
    
    if( Valid){
      errorN.textContent="";
        errorMess.textContent="";
     success.textContent = "Message sent";
    form.reset();
    }

      
    
})