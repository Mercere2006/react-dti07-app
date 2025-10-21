import React from 'react'
import DtiHeader from '../components/DtiHeader'
import { useState, useEffect } from 'react'

export default function DtiPage02() {
  const [title, setTitle] = useState('')
  const [fullName, setFullName] = useState('')
  const [faculty, setFaculty] = useState('')
  const [showWelcome, setShowWelcome] = useState('')

  useEffect(() => {
    showAll()
  }, [title, fullName, faculty])

  const showAll = () => {
    if(title === '' || fullName === '' || faculty === '') {
      return
    }
    setShowWelcome(`สวัสดีคุณ ${title} ${fullName} คณะ ${faculty}`)
  }
  const handleWelcomeClik = () => {
    //Validate
    if(title === '' || fullName === '' || faculty === '') {
      alert('กรุณาตรวจสอบการป้อนและเลือกข้อมูลให้ครบ !')
      return
    }
    
    setShowWelcome(`สวัสดีคุณ ${title} ${fullName} คณะ ${faculty}`)
    
  }

  return (
    <div>
      <DtiHeader title="DTI PAGE B" detail="Hey...^^" />
      <div className='mt-10 text-center text-blue-600 text-2xl font-bold'>
        การจัดการ State กับ From
      </div>

      <div className='mt-10 w-8/12 border-2 border-gray-200 mx-auto p-8 shadow-lg rounded-xl flex flex-col'>
        <label>คำนำหน้า</label>  
        <div className='flex gap-2'>
          <input onChange={(e)=>setTitle(e.target.value)} 
                type="radio" name='dtiTitle' value="นาย"/> นาย
          <input onChange={(e)=>setTitle(e.target.value)} 
                type="radio" name='dtiTitle' value="นาง"/> นาง
          <input onChange={(e)=>setTitle(e.target.value)} 
                type="radio" name='dtiTitle' value="นางสาว"/> นางสาว
        </div>
        <label>ป้อนชื่อ</label>
        <input value={fullName} onChange={(e)=>setFullName(e.target.value)} 
              type="text" className='border-2 border-gray-200 rounded p-2 mt-2 mb-5' />
        <label>คณะ</label>
        <select value={faculty} onChange={(e)=>setFaculty(e.target.value)} 
                className='border-2 border-gray-200 rounded p-2 mt-2 mb-5'>
          <option value="-">กรุณาเลือกคณะ</option>
          <option value="ศิลปศาสตร์และวิทยาศาสตร์">ศิลปศาสตร์และวิทยาศาสตร์</option>
          <option value="บริหารธุรกิจ">บริหารธุรกิจ</option>
          <option value="วิศวกรรมศาสตร์">วิศวกรรมศาสตร์</option>
          <option value="นิติศาสตร์">นิติศาสตร์</option>
        </select>
        <button onClick={handleWelcomeClik} 
                className='bg-blue-600 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded'>
          Welcome
        </button>
        <h1 className='text-center font-bold text-3xl text-red-600 mt-10'>
          {showWelcome}
        </h1>
      </div>
    </div>
  )
}
