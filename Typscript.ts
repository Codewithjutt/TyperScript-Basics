let age:number=25;
let message:string="My First Ts Project"
console.log(age)
console.log(message)
// create object and assign value to it
const User1:{
    name:string,
    age:number
}={
    name:"John",
    age:25
}
console.log(User1,"create object and assign value to it")
// create Array and assign value to it>
const ProductArray:{
    name:string,
    age:number,
    title:string
}[]=[
    {name:"John",age:25,title:"First user"},
    {name:"Joh2n",age:25,title:"sirst user"},
    {name:"hohn",age:25,title:"tirst user"},
]
console.log(ProductArray,"Create Array and assign value to it")

// Create a greeting function.
function greeting(title:string):string{
    return `Welcome to ${title}`
}
console.log(greeting("TypeScript"))


// Type Comcepts 
type user={
    name:string,
    age:number
}
const User:user={
    name:"John",
    age:25
}
console.log(User,"Type")

// Interface Concept 
interface products{
    title:string,
    name:string,
    price:number
}
const Products:products={
    title:"School Fee",
    name:"John",
    price:25
}
console.log(Products,"Interface")

// 2. Union types
// A variable can have multiple possible types.
let id:string|number;
id=100;
id="A0A5"
// React.js
type Status = "loading" | "success" | "error";


// Type narrowing
function PrintId(id:string|number):void{
    if(typeof id==="string"){
        console.log(id.toLocaleUpperCase())
    }else{
        console.log(id.toFixed(0))
    }
}



// Day 2 practice
// Build a small product management data structure:
// - Product interface.
// - Product array.
// - Function to find a product by ID.
// - Union type for product status.

// Product interface 
interface productin{
    id:number,
    title:string,
    price:number
}
const Productin:productin[]=[
     {
    id: 1,
    title: "Laptop",
    price: 1000
  },
  {
    id: 2,
    title: "Phone",
    price: 500
  }
]
console.log(Productin,"Product interface Created and also saved into an array!")

// Now find a product by id
function findproduct(
    Productin:productin[],
    id:number
):productin | undefined{
//  Why Product | undefined?
// Because the product might not exist.
    return Productin.find((e)=>e.id===id)

}
console.log("Found Product Successfully :",findproduct(Productin,1))

// Create a status union.
type prodstatus= "available" | "out-of-stock" | "coming-soon";
let status:prodstatus="available"
























