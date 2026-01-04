import Typography from '@mui/material/Typography'
import React, { useEffect, useState } from 'react'
import Table from '../components/Table'
import FloatButton from '../components/FloatButton'
import Box from '@mui/material/Box'
import axios from 'axios'
import { host } from '../components/api'
export default function View() {

   const [expense,setExpense]=useState([]);
const fetchData=async()=>{
  try {
    const res =await axios.get(`${host}/view`);
    if(res.data.success){
    setExpense(res.data.data)
    }
    // console.log(first)
  
  } catch (error) {
    console.log(error)
    toast.error(res.data.message)
  }
}
console.log("This is expense",+expense)
  //  useEffect
  useEffect(()=>{
    fetchData();

  },[])
  return (
    <div>
        <Typography sx={{textAlign:'center',fontWeight:'bold',fontColor:'orange'}}>
            Expence Tracker
        </Typography>
        <Box>
            <Table fetchData={expense}/>
            <FloatButton/>
        </Box>
    </div>
  )
}
