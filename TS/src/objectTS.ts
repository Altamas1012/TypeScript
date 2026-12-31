
const chai ={
    name : "masalachai",
    price : 33,
    isHot : true
}


let tea:{
    name :string;
    price: number;
    isHot: boolean
}



tea={
    name : "Gingar wali",
    price: 44,
    isHot: true
}
type chai ={
    name : string 
    price: number
    isHot: boolean


}

 const updatchai = (updates: Partial<chai>)=>{

    console.log("updating chai with",updates);



 }

 updatchai({price: 30});
 updatchai({name:"gingertea"});
 updatchai({isHot:true})
 console.log(updatchai);


 
 type code={
    name : string
    price:number 
 }

 type BasicCodeInfo = Pick<code, "name"|"price">;

 const chaiInfo: BasicCodeInfo ={
    name:"lemon Tea",
    price:33

 }

 console.log(chaiInfo)

 
 
 
