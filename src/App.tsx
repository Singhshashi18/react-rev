// import React from 'react'
// import Greet from './Child'
// const App = () => {
//   return (
//     <div>
//       <Greet name="nitin " />
//     </div>
//   )
// }

// export default App

// import React from 'react'
// import Child from './Child'
// const App = () => {
//   const hello=()=>alert("hi from parent");
//   return (
//     <div>
//       <Child onclick={hello}/>
//     </div>
//   )
// }

// export default App


// import React from 'react'
// import Child from './Child'
// const App = () => {
//   const user="nitin";
//   return (
//     <div>
//       <Child user={user}/>
//     </div>
//   )
// }

// export default App
  

// import React from 'react'
// import { createContext } from 'react'

// import Child from './Child';
// import Baby from './baby';

//   //create context
//   export const userContext=createContext('');
// const App = () => {

//   const user="nitin";
//   return (
//     <userContext.Provider value={user}>
//        {/* <Child/> */}
//        <Baby/>
//     </userContext.Provider>
//   )
// }

// export default App


import React from 'react'
import { createContext } from 'react'
import Child from './Child';
//create context
export const userContext=createContext('');
export const themeContext=createContext('dark');
const App = () => {
  
  return (
    //wrap provider
<userContext.Provider value='nitin'>
  <themeContext.Provider value='light'>
    <Child/>
  </themeContext.Provider>
</userContext.Provider>
  )
}

export default App

