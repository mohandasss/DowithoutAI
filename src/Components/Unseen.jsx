import React from 'react'
import lol from "../assets/lol.jpeg"
const Unseen = () => {
  return (
    <div className='h-[500px] bg-gray-200'>
        <div className='flex gap-40 mx-56 py-24'>
            <img className='w-[600px] rounded-2xl' src={lol} alt="" />
            <div>
                <h1 className='text-5xl'>The unseen of spending three years at Pixelgrade</h1>
                <p className='text-gray-400 py-4'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam pulvinar sit amet risus pretium auctor. Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec elementum pulvinar odio.</p>
                <button className=" px-4 py-2.5 rounded-md text-xl text-white bg-green-500">Learn More</button>
            </div>
        </div>
        
    </div>
  )
}

export default Unseen