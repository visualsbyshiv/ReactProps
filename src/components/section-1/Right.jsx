import RightCard from "./RightCard";

const Right = (props) => {
  return (
    <div id="RightPart" className=' h-full w-3/4 p-6 flex overflow-x-auto flex-nowrap gap-10 '>
      {props.user.map(function(elem){
        return <RightCard img={elem.img} tag={elem.tag} color={elem.color} sr={elem.sr} />
      })}
   


    </div>
  )
}

export default Right
