// Task 2: emptyCheck (Easy)
// Greet the user, or ask for the name when the input is empty.
//
// - Use trim() on the value.
// - Empty value: "Please type your name".
// - Otherwise: "Hello, " and the name.
//
// Expected result:
// Only spaces and click: "Please type your name".
// "  Omar  " and click: "Hello, Omar".

// your code

const name=document.getElementById("name");
const greet=document.getElementById("greet");
const message=document.getElementById("message");


greet.addEventListener('click', (e)=>{
    const empty=name.value.trim();

    if (empty===""){
    message.textContent="Please type your name";
}else{
     message.textContent=`Hello, ${name.value}`;
}
   
})