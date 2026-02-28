import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {
  let users = [
    {
      img: "https://media.istockphoto.com/id/2185885914/photo/young-asian-computer-programmer-sitting-with-crossed-arms-in-modern-office.jpg?s=1024x1024&w=is&k=20&c=E9Xdqgwb9mZP1EtUuS2RtGyDQNV4k7BDGH2dK-sylCw=",
      intro : "",
      opinion :"Satisfaid"
    },
       {
      img: "https://media.istockphoto.com/id/2233679894/photo/focused-software-developer-working-on-laptop-with-code-displayed-on-screen-in-modern-office.jpg?s=1024x1024&w=is&k=20&c=imzaIwhSg9cXALgqQ3E2MLWY4_X5bUqDVVAfKsxE_1A=",
      intro : "",
      opinion :"NiceOne"
    },
       {
      img: "https://plus.unsplash.com/premium_photo-1670520076618-6d9d27954371?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8cHJvZmVzc2lvbmFsJTIwZGV2ZWxvcGVycyUyMG1hbnxlbnwwfHwwfHx8MA%3D%3D",
      intro : "",
      opinion :"NotBad",
    },
      {
      img: "https://images.unsplash.com/photo-1599110364868-364162848518?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro : "",
      opinion :"OPest",
    }
  ]
  return (
    <div >
    <Section1 users ={users}/>
      <Section2/>
      
    </div>
  )
}

export default App
