import React from 'react'

export default function ({ img, firstName, lastName, age, gender, email, phone }) {
    return (
        <>
            <div className='card min-w-120 flex rounded-2xl justify-between p-4 bg-white'>
                <div className='cardImage'>
                    <img src={img} alt="" />
                </div>
                <div className='text'>
                    <p className='text-[18px] '><span className='font-bold text-black tracking-[1px]'>Name:</span> {firstName}  {lastName} </p>
                    <p>{age} <span className='font-bold tracking-[1px] '>Years Old</span> </p>
                    <p><span className='font-bold tracking-[1px] '>Gender:</span> {gender} </p>
                    <div>
                        <p>{email} </p>
                        <p>Tel: {phone} </p>
                    </div>
                </div>
            </div>
        </>
    )
}