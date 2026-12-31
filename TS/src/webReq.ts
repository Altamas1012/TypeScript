


// import axios = require("axios")

import axios,{type AxiosResponse} from "axios"

interface todo{
    userId: number
    id: number
    title: string
    complited: boolean
}


 const fetchdata= async () =>{
    try {
        const response : AxiosResponse<todo> = await axios.get("https://jsonplaceholder.typicode.com/todo/1")

        console.log("Todo", response.data)

        
    } catch (error) {
      
       if(axios.isAxiosError(error)){
        console.log("Axios erro", error.message)

        if(error.response){
            console.log(error.response.status)
        }
       }
        
    }
 }


  



