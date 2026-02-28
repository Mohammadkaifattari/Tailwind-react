import { ArrowRight } from "lucide-react"


const Card = (props) => {
  return (
    <div className='h-full w-1/3 relative bg-amber-300 rounded-4xl overflow-hidden shrink-0 '>  
      <img className='h-full object-cover ' src={props.img}  alt="" />
       <div className=' absolute flex flex-col justify-between p-3  h-full w-full top-0 left-0 '>
        
        <p className='  rounded-full font-bold text-2xl bg-amber-50 h-10 w-10  flex justify-center items-center'>1</p>
        <div>
      <p className="my-5 font-semibold text-white">Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus, distinctio.</p>
      <div className="flex gap-20 ">
      <button className="bg-blue-500 text-white p-2 rounded-4xl font-semibold">{props.opinion}</button>
        <ArrowRight className="h-10 w-10 bg-blue-500 rounded-full text-white"/>
      </div>
      </div>
    </div>
     
    </div>
  )
}

export default Card
