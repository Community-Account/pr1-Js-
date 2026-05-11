function outer() {
  const a = 10;
  const b = 20;
  const c = 30;

  console.log("--- Scope & Closures ---");
  console.log("Outer variables:", a, b, c);

  function inner() {
    const d = 100; 
    console.log("Inner accessing outer:", a, b, c);
    console.log("Inner accessing local d:", d);
  }

  inner();
  
}
outer();


console.log("\n--- Functions & Recursion ---");
const sayHello = () => {
  console.log("Hello");
};
sayHello();

function fact(n) {
  if (n <= 1) return 1;
  return n * fact(n - 1);
}
const factRes = fact(5);
console.log("Factorial of 5:", factRes); 


console.log("\n--- Arithmetic ---");
function sum(a, b) {
  return a + b;
}
const sumRes = sum(10, 20);
console.log("Sum result (10+20):", sumRes);
console.log("Direct sum call (100+200):", sum(100, 200));
console.log("\n--- Array Methods ---");
const arr = [10, 50, 30, 80, 100, 15];
console.log("Original Arr:", [...arr]);

const arr1 = [100, 200, 300];
arr.pop();          
arr.shift();        
arr.unshift(1000);  
arr.push(500);      
arr.reverse();      

console.log("Modified Arr:", arr);
console.log("Length:", arr.length);
console.log("Index of 100:", arr.indexOf(100)); 

const arr2 = arr.concat(arr1);
console.log("Concatenated Array:", arr2);
console.log("Joined String:", arr.join(" - "));


console.log("\n--- String & Object Methods ---");
const str = "test12@gmail.com ";
const str1 = "jhgjhg";

const test2 = str.trim();
const test3 = str.indexOf("@");
const test4 = str.charAt(10); 
const test5 = str.replace("@", "#");
const test6 = str.includes("@");
const test7 = str.startsWith("t");
const test8 = str.split("");      
const test9 = str.slice(1, 4);
const test10 = str.substring(0, 4) + "****";

console.log("Trimmed:", test2);
console.log("Index of @:", test3);
console.log("Char at index 10:", test4);
console.log("Replaced @:", test5);
console.log("Includes @:", test6);
console.log("Starts with 't':", test7);
console.log("Sliced (1,4):", test9);
console.log("Masked:", test10);


const obj = { id: 1, name: "JavaScript", version: 20 };
const objStr = JSON.stringify(obj);

console.log("\nObject Keys:", Object.keys(obj));
console.log("Object Values:", Object.values(obj));


Object.freeze(obj); 
obj.version = 30;  
delete obj.name;    
console.log("Frozen Object (no changes allowed):", obj);
console.log("Entries:", Object.entries(obj));
console.log("Has property 'name'?", obj.hasOwnProperty("name"));
console.log("Is 'name' in obj?", "name" in obj);
