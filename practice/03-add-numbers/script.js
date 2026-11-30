// Task 3: addNumbers (Easy)
// Show the sum of two inputs.
//
// - Convert both values with Number().
//
// Expected result:
// 5 and 10, then click: "Total: 15".

// your code

const first=document.getElementById("first");
const second=document.getElementById("second");
const total=document.getElementById("total");
const add=document.getElementById("add");

add.addEventListener('click',(a)=>{
    total.textContent=Number(first.value)+Number(second.value)
})