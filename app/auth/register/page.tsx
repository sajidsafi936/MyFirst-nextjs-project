import React from 'react'
import Link from 'next/link'

const signup = () => {
  return (
    <div className='mx-auto mt-10 px-5 py-8 border-2 border-gray-100 rounded-2xl shadow-2xl w-100'>
      <div className='text-center mb-8'>
        <h1 className='text-2xl'>Create Account</h1>
        <h2 className='text-md text-gray-600'>Sign up to get started.</h2>
      </div>
      <div>
        <form className='flex flex-col gap-5'>
            <div className='flex flex-col gap-1'>
                <label htmlFor="name">Full name</label>
                <input type="text" className='border border-blue-300 rounded-md p-1'/>
            </div>
            <div className='flex flex-col gap-1'>
                <label htmlFor="email">Email</label>
                <input type="email" className='border border-blue-300 rounded-md p-1'/>
            </div>
            <div className='flex flex-col gap-1'>
                <label htmlFor="password">Password</label>
                <input type="password" className='border border-blue-300 rounded-md p-1'/>
            </div>
            <div className='mt-3 text-center'>
                <button className='bg-blue-500 py-2 px-1 w-full rounded-md text-white hover:bg-blue-600 cursor-pointer'>Submit</button>
            </div>
            <div className='text-center'>
                <p>Already have an account. <Link href="/auth/login" className='text-blue-500 hover:underline'>Login</Link></p>
            </div>
        </form>
      </div>
    </div>
  )
}

export default signup