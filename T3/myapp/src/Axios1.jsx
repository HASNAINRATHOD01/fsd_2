import { useState, useEffect } from 'react'; 
import axios from 'axios'; 

export default function StudentList() { 
  const [student, setStudent] = useState([]); 

  useEffect(() => { 
    axios.get('/Student.json') 
      .then((res) => { 
        setStudent(res.data); 
      }) 
      .catch((err) => { 
        console.log(err); 
      }); 
  }, []); 

  return (
    <> 
      <h2>Student list</h2> 
      {student.map((s) => ( 
        <div key={s.id}> 
          <p>ID: {s.id}</p> 
          <p>Name: {s.name}</p> 
          <p>Course: {s.course}</p> 
          <hr /> 
        </div> 
      ))} 
    </>
  ); 
}
