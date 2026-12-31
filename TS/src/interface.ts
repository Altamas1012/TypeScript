
 type chaiorder = {
    type : string
    sugar: number
    
 }

 function makechai(order: { type: string; sugar: number}){
    console.log(order)
 }

 function servechai(order: {type: string; sugar: number;}){
    console.log(order)
 }

  type teaRecipe ={
    water: number
    milk: number

  }

  class masalachai implements teaRecipe{
    water = 100;
    milk = 40;

  }
  

  

 interface cupsize {
  size:  "small" | "large"
}

class chai implements cupsize{
    size: "small" | "large"= "large"
}
 
 type config ={
    readonly appName :string
    version : number
 }

 const cfg: config ={
    appName : "masterji",
    version: 1

 }

 interface  student{
    name : string
    age : number
    marks?: number
 }

 let student1 : student={
    name : "altmas",
    age: 22
    

 }
 console.log(student1)
  console.log("ts aagaya ab  jake");


 