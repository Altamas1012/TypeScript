

export interface Job{

    id : number
    company: string
    position: string
    salary: number
    status: "Applied"| "Interview" | "Select" | "Reject" // union type

    appliedDate : string
  

}

 
