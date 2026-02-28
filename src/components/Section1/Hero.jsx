
import Left from './Left'
import Right from './Right'

const Hero = (props) => {
  return (
    <div className='h-[80vh] w-screen px-15 flex justify-between gap-10'>
       <Left/>
        <Right users={props.users}/>
    </div>
  )
}

export default Hero
