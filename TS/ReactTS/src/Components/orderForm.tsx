
import type { PropsWithChildren, ReactNode } from "react";

interface CardProps extends PropsWithChildren {

    title : string ;
    footer? : ReactNode;

}


  export  function orderForm({title, footer} : CardProps ){

  return (

   <section>


    <h2>{title}</h2>
    
    <h2>{footer && <footer> {footer}</footer>}</h2>

   </section>




  )

}



interface User {
    name: string
    email: string
    age: number
}

const form  =  document.getElementById("myform") as HTMLFormElement 
const nameInput  = document.getElementById("name") as HTMLInputElement
const emailInput = document.getElementById("email") as HTMLInputElement
const ageInput = document.getElementById("hii") as HTMLInputElement

 form.addEventListener("submit", (event:SubmitEvent) =>{

    event.preventDefault();

    const user: User ={
        name: nameInput.value,
        email: emailInput.value,
        age: Number(ageInput.value)
       
    };

    console.log(user)
 })



 fetch("https://google.com")
 .then(response => response.json())
 .then(data =>{
    console.log(data)
 })
 .catch(error => {
    console.log(error);
 })



  











 
  
   

   
   
   







