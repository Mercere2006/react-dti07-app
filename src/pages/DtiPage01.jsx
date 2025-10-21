import React from 'react'
import DtiHeader from '../components/DtiHeader'
import { useState ,useEffect } from 'react'

export default function DtiPage01() {
  // สร้าง State เพื่อจัดการกับข้อมูลใน component
  const [money, setMoney] = useState('')
  const [people, setPeople] = useState('')
  const [moneyShare, setMoneyShare] = useState('0.00')

  const calMoneyShare = () => {
    if(money === '' || people === '' || people == "0") {
      setMoneyShare('0.00')
      return
  }
    let moneyInput = parseFloat(money)
    let peopleInput = parseInt(people)
    let result = moneyInput/peopleInput
    setMoneyShare(result.toLocaleString("th-TH", {
      minimalFractionDigits: 2,
      maximumFractionDigits: 2
    }));
    };

  useEffect(() => {
    //จะทำงานตอน component หนึ่ง ๆ เริ่มทำงาน กับทุกครั้งที่ตัวแปรที่อยู่ใน [] มีการเปลี่ยนแปลง
    calMoneyShare()
  }, [money, people])
  const handleInputPeople = (e) => {
    setPeople(e.target.value)
  }
  const handleCalMoneyShareClik = () => {
    //Validate
    if(money === '' || people === '') {
      alert('กรุณาตรวจสอบการป้อนจำนวนเงินและจำนวนคน')
      return
    }
    if(people <= 0) {
      alert('จํานวนคนต้องมากกว่า 0')
      return
    }
    
    // คำนวณพร้อมกับกำหนดค่าให้กับ moneyShare

  }
  return (
    <div>
      <DtiHeader title='DTI PAGE A' detail='Hello...^^' />
      <div className='mt-10 text-center text-blue-600 text-2xl font-bold'>
        Money Share V.1.0
      </div>

      <div className='mt-10 w-8/12 border-gray-300 border-2 p-8 rounded-xl shadow-lg mx-auto flex flex-col'>
        <label>ป้อนเงิน</label>
        <input value={money} placeholder='0.00' 
              onChange={(e) => setMoney(e.target.value)} 
              type="number" className='border border-gray-200 p-2 mt-2 mb-5 rounded' />
        <label>ป้อนคน</label>
        <input value={people} placeholder='0' 
              onChange={ handleInputPeople} 
              type="number" className='border border-gray-200 p-2 mt-2 mb-5 rounded' />

        <button onClick={handleCalMoneyShareClik} 
                className='bg-blue-500 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded'>
          คำนวณ
        </button>

        <div className='text-center mt-5'>
          หารกันคนละ
          <span className='mx-5 text-2xl text-red-700 font-bold'>
            {moneyShare}
          </span>
          บาท
        </div>
      </div>
    </div>
  )
}
