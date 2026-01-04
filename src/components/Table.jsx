import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { useState } from 'react';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

export default function BasicTable({fetchData}) {
  
const handleDelete=async(id)=>{
    try {
      const res = await axios.delete(`${host}/deleteData/${id}`)
      console.log("this is res",res)
      if(res.data.success)
        toast.success(res.data.message)
    } 
    catch (error) {
    }
  }
  const navigate=useNavigate();


console.log("fghnhhhhhn")
  
    // const [Data,setData]=useState([
        
    //         ])
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>SI.No (100g serving)</TableCell>
            <TableCell>Title</TableCell>
            <TableCell >Category</TableCell>
            <TableCell >Amount</TableCell>
            <TableCell >Date</TableCell>
            <TableCell >Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {fetchData.map((row,index) => (
            <TableRow
              key={row._id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {index+1}
              </TableCell>
              <TableCell component="th" scope="row">
                {row.title}
              </TableCell>
              <TableCell >{row.category}</TableCell>
              <TableCell >{row.amount}</TableCell>
              <TableCell >{row.createdAt}</TableCell>
              <TableCell >{row.updateAt}</TableCell>
             <TableCell >
              <Button color='secondary' onClick={()=>navigate(`/edit/${row._id}`)}>Edit</Button>
              <Button color='error' onClick={()=>handleDelete(`${row._id}`)}>Delete</Button>
              {/* <Button color='error' onClick={()=>handleDelete(`${row._id}`)}>Delete</Button> */}
             </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
