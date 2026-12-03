import React from 'react'
import Link from 'next/link'

const signin = () => {
  return (
    <div className='mx-auto mt-10 px-5 py-8 border-2 border-gray-100 rounded-2xl shadow-2xl w-100'>
      <div className='text-center mb-8'>
        <h1 className='text-2xl'>ClickLite</h1>
        <h2 className='text-md text-gray-600'>Sign in to your account.</h2>
      </div>
      <div>
        <form className='flex flex-col gap-5'>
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
                <p>Don&apos;t have an account. <Link href="/auth/register" className='text-blue-500 hover:underline'>signup</Link></p>
            </div>
            
        </form>
      </div>
    </div>
  )
}

export default signin
