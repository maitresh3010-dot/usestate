// import React, { useState } from 'react'

// const App = () => {
//   const [num, setNum]= useState(10) 
//   const [name , setName]= useState("maitresh")
//   const [age,setage]=useState(19)
//   function changenum(){
//     setNum(30)
//   }
//   function changename(){
//     setName(" shivesh")
//   }
//   function changeage(){
//     setage(17)
//   }
//   return (
//     <div>
//       <h1>value of num {num}</h1>
//       <h1>my name is :{name}</h1>
//       <h1>my age is :{age}</h1>
//       <button onClick={changenum}>click</button>
//       <button onClick={changename}>click</button>
//       <button onClick={changeage}>click</button>
//     </div>
//   )
// }

// export default App
 

// import React, { useState } from 'react'

// const App = () => {
//   const [num, setNum] = useState(0)
//   function increaseNum(){
//     setNum(num+1)
//   }
//   function decreaseNum(){
//     setNum(num-1)
//   }
//   function jupmNum(){
//     setNum(num+5)
//   }
//   function decby5
// (){
//   setNum(num-5)
// }  return (
//     <div>
//       <h1>{num}</h1>
//       <button onClick={increaseNum}>increase</button>
//       <button onClick={decreaseNum}>decrease</button>
//        <button onClick={jupmNum}>jumpby 5</button>
//        <button onClick={decby5}>decrease by 5</button>
//     </div>
//   )
// }

// export default App


// import React, { useState } from 'react'

// const App = () => {
//   const [ num , setNum]= useState([10,20,30])
//   const btnClicked=()=>{
//    const newNUm= [...num]
//    newNUm.push(50)
//    setNum(newNUm)
    
//   }
//   return (
//     <div>
//       <h1>{num.join(', ')}</h1>
//       <button onClick={btnClicked}>click</button>
//     </div>
//   )
// }

// export default App


import React from 'react'

const App = () => {
  const [num, setnum] = useState({suer:'maitresh', age:19})
  const changeName = ()=>{
    setnum( prev =>({...prev, suer:'shivesh'}))
  }
  return (
    <div>
      <h1> {num.suer}, {num.age}</h1>
      <button onClick={changeName}>click</button>
    </div>
  )
}

export default App
