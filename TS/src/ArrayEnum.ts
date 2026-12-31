   // useing Type  
    type Chai ={
        name : string;
        price : number
    }
    
    const menu: Chai[]= [
        {name:"Altamas", price:33}

        
    ]

    // using Interface

    interface cofee {
        name : string;
        price : number
    }
    
   let cofees  : cofee[] =[
    {name: "altamas", price: 21}
   ]

   cofees.map((m)=>{
    console.log(m.name, m.price)
   })

   //////

    const cities : readonly string[] = ["Delhi","mominpur"]

    const table : number[][] =[
        [1,2,3],
        [2,3,54]
    ]

    let chaiType : [string, number];
    chaiType =["masala",20]
    

    let number  : number[] = [10,20,30];
    let name: string[] = ["Altamas","bhai"];
    let chai: string[] = ["al"];

    let numbers : Array<number> = [10,20]
    let names : Array<string> = ["Altamas"]

    // diffrent arrays type 

    let marks: number[] = [20,30,40];
    let fruits : string[] = ["apple","bahi"]
    let boolean : boolean[] = [true, false, true]

    // union type 
    let data:(string|number)[] =[
        "altamas",
        22,
        "BCA",
        100
    ]
    let students: (number| string)[] =[
        44,
          
          "slkfdls"
    ]
    let show:(number| string)[] =[
        20,
        "hiii"

    ]

    // Readonly Array
//  readonly array me existing value modify nahi kar sskate hai 

let nums: readonly number[] = [10,20,30] //not modify 
// nums.push(40)



