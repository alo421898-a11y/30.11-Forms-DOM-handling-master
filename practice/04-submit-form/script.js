// Task 4: submitForm (Easy)
// Handle the form submit without a page reload.
//
// - Listen for "submit" on the form.
// - Call event.preventDefault().
// - Show "Thank you, " and the name.
//
// Expected result:
// Type "Sara" and press Enter: "Thank you, Sara".
// The page does not reload.

// your code

const form=document.getElementById("form");
const name=document.getElementById("name");
const message=document.getElementById("message");


form.addEventListener('click', (e)=>{
    e.preventDefault();
    message.textContent=`Thank you, ${name.value}`;
})
