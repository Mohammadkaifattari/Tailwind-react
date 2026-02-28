
import Card from './Card'

const Right = (props) => {
   console.log(props);
   
    
  return (
    <div className=' flex justify-between flex-nowrap overflow-x-auto gap-10 h-full w-2/3 rounded-4xl'>
    {props.users?.map((elem, index) => (
  <Card img ={elem.img} opinion ={elem.opinion} key={index} />
))}
     
    </div>
    
  )
}

export default Right
