
interface book{
    name: string
    price:number
    copy?: boolean
}

const file:book={
    name:"my chize",
    price: 150

}

interface shop{
    readonly id : number
    name: string
}
const s: shop = {id:1,name:"my book"}
//s.id = 2

interface Discountcalculator{
    (price:number): number 
}
 const apply50 : Discountcalculator = (p) => p* 0.5

                      
 // without generic
  
 function print(value:any): any{
    return value

 }

 console.log(print(100))
 console.log(print("hii"))

 // with  generic

 function prints<T>(vlaue:T):T{
    return vlaue

 }

 console.log(prints<number>(100));
 console.log(prints<string>("hello bhai"))


 function add<T>(value: T):T{
    return value;

 }
 add(100)  // T aoutomaticaly number

 add("hello")  // T aoutomaticaly string


// Generic with array

// function getFirst<T>(itmes: T[]):T {
    
//     return itmes[0]
  
    
// }

// console.log(getFirst<number>([10,20]))

// console.log(getFirst<string>(["apple","mohit"]))


 
interface Box<T> {
    value: T
}

let box1: Box<number> = {
    value:100
}

let box2: Box<string> ={
    value: "hii"
}

















 

 
 
   
 
