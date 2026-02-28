import { ArrowUpRight } from "lucide-react"


const Left = () => {
  return (
    <div className=' h-full w-90 flex flex-col justify-between '>
        <div  className='leading-1.5     '>
<h4 className='text-4xl font-semibold mb-5 '>Web Devlopers <br />Frontend Devlopers <br />FullStack Devlopers </h4>
<p className='text-2xl text-gray-800'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo saepe aliquid veniam accusamus natus nesciunt magnam incidunt, soluta libero vel.. </p>
      </div>
      <button>   <ArrowUpRight size={`70`} /></button>
      
    </div>

  )
}

export default Left
