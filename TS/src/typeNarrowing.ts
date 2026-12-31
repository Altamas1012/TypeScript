
console.log("NEW BUILD CHECK");

let value: string | number = "Altamas"

function printValue(value: string | number){

    if(typeof value === "string"){
        console.log(value.toUpperCase())
    }
    else{
        console.log(value.toFixed(2))
    }

}

printValue("alta")
printValue(122)


function printId( id: string| number){
    if(typeof id=== "string" ){
        console.log(id.toUpperCase())

    }

    else{
        console.log(id);

    }


}

printId("Smooth Coding")
printId(10)

console.log("NEW BUILD CHECK")


 