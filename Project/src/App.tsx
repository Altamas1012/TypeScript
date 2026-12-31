
import { useState } from 'react'
import  type{ Job } from './types/Job'

import JobForm from './components/JobForm'

function App() {
  const [jobs, setJobs] = useState<Job[]>(
    [
      { 
          id: 1,
    company:"Google",
    position: "Developer",
    status:"Applied",
    salary: 50000,
    appliedDate: "2026-30-12"
  },
{
     id: 2,
    company:"accencher",
    position: "Backend",
    status:"Interview",
    salary: 90000,
    appliedDate: "2026-30-10"

},

{
     id: 3,
    company:"microLTD",
    position: "DataScience",
    status:"Select",
    salary:100000,
    appliedDate: "2025-6-10"

},
{
     id: 4,
    company:"microSoft",
    position: "DataScience",
    status:"Reject",
    salary:10000,
    appliedDate: "2024-6-10"

}


    ]
  )

  return (
    <div className='container mt-4'>
      
      <h1>JobTrack Dashboard</h1>

       <JobForm onAddJob={(newJob) =>{
        setJobs((prevJob) => [
          ...prevJob, newJob
        ])
      }} />

      <h3>Total Jobs:{jobs.length}</h3>

     

      <div className='row'>

        {jobs.map((job)=>(

          <div className='col-md-4 mb-3' key={job.id}>

            <div className='card p-3'>
              <h4>{job.company}</h4>
              <p>{job.position}</p>
              <p>{job.salary}</p>
              <p>{job.status}</p>
              <button className='btn'>Applied Now</button>

              

            </div>
          </div>
        ))}

      </div>
      


    </div>
  )
}

export default App
