// import React from 'react'

// const Greet = (props) => {
//   return (
//     <div>
//        <p>{props.name}</p>

      
//     </div>
//   )
// }

// export default Greet

// import React from 'react'

// const Child = ({onclick}) => {
//   return (
//     <div>
//       <button onClick={onclick}>
//         click me
//       </button>
//     </div>
//   )
// }

// export default Child


// import React from 'react'
// import Baby from './baby'
// type childProp={
//   user:string
// }
// const Child = ({user}:childProp) => {
//   return (
//     <div>
//       <Baby user={user}/>
//     </div>
//   )
// }

// export default Child

import React, { useContext } from 'react'
import { themeContext, userContext } from './App'

const Child = () => {
  //consume context directly
  const user=useContext(userContext);
  const theme=useContext(themeContext);
  return (
    <div>
      <h2>hello :{user}</h2>
      <h3>theme:{theme}</h3>
    </div>
  )
}

export default Child

