

import React, { useState } from 'react'
import type { Job } from '../types/Job'

interface JobFormProps {
    onAddJob: (job: Job) => void

}




function JobForm({ onAddJob }: JobFormProps) {

    const [company, setCompany] = useState("");
    const [position, setPosition] = useState("");
    const [salary, setSalary] = useState("");
    const [status, setSataus] = useState("");
    const [appliedDate, setAppliedDate] = useState("");

    const handelSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const newJob: Job = {
            id: Date.now(),
            company,
            position,
            salary: Number(salary),
            status: "Applied",
            appliedDate
        }

        onAddJob(newJob);
        setCompany("");
        setPosition("");
        setSalary("");
        setAppliedDate("");
        setSataus("Applied")

    }

    return (

        <form onSubmit={handelSubmit} className='card p-4 mb-4'>

            <h3>Add new Job</h3>

            <input
                className='Form'
                placeholder='company name'
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                required
            />

            <input
                className='Form'
                placeholder='Position'
                value={company}
                onChange={(e) => setPosition(e.target.value)}
                required
            />

            <input
                className='Form'
                placeholder='salary'
                value={company}
                onChange={(e) => setSalary(e.target.value)}
                required
            />
             <input
                className='Form'
                placeholder='Appli'
                value={company}
                onChange={(e) => setSalary(e.target.value)}
                required
            />

            <input
                className='Form'
                placeholder='satetus'
                value={company}
                onChange={(e) => setSataus(e.target.value)}
                required
            />

            <select className="form-selected" value={status} onChange={(e) => setSataus(e.target.value as Job["status"])}>


                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Seleted</option>
                <option value="Rejected">Rejected</option>

                 </select>

                <input type="data" 
                className='form'
                value={appliedDate}
                onChange={(e) => setAppliedDate(e.target.value)}
                required
                />
                <button type='submit'>Add Job</button>


        </form>
    )
}

export default JobForm
