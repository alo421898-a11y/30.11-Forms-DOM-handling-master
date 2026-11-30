// Task 1: readName (Easy)
// Greet the user with the name from the input.
//
// - Read the value inside the click listener.
// - The message is "Hello, " and the name.
//
// Expected result:
// Type "Aisha" and click: "Hello, Aisha".

// your code


const name=document.getElementById("name");
const greet=document.getElementById("greet");
const message=document.getElementById("message");

greet.addEventListener('click', (e)=>{
    greet.textContent='greet again';
    message.textContent=`Hello, ${name.value}`;
})