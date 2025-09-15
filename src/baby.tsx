// import React from 'react'
// type babyProp ={
//     user:string
// }
// const Baby = ({user}:babyProp) => {
//   return (
//     <div>
//       <h1>hi :{user}</h1>
//     </div>
//   )
// }

// export default Baby



import React, { useContext } from 'react'
import { userContext } from './App'

const Baby = () => {
    //consume context directly
    const user=useContext(userContext)
  return (
    <div>
      hello:={user}
    </div>
  )
}

export default Baby

