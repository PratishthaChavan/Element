
import { useState } from 'react'
import './App.css'
import { ElementList } from './elementlist'

function App() {
const [selected,setSelected] = useState("");
const [type,setType] = useState("")
  console.log(ElementList.type)
 const colorType = (type) => {
  switch (type){
    case "Metals":
       return "bg-gray-600";
    case "Non-Metalic":
       return "bg-blue-500";
    case "Metaloid":
        return "bg-red-700";
    default:
       return "bg-blue-600"
  }
 }
  const block = ["S","d","P"]

  return (
    <>
    
    <div className="flex overflow-x-auto p-4 gap-8">
  {block.map((blockname) => {
    const filtered = ElementList.filter((el) => el.blocks === blockname);
    return (
      <div key={blockname} className="flex-shrink-0">
        <h1 className='text-center'>{blockname}</h1>
        <div
          className={`grid gap-1
            ${blockname === "S" ? "grid-cols-2 grid-rows-7" : ""}
            ${blockname === "d" ? "grid-cols-10" : ""}
            ${blockname === "P" ? "grid-cols-6" : ""}
          `}
        >
          
          {filtered.map((element, index) => (
            <div
              key={index}
              className={`w-21 h-20 p-2 rounded ${colorType(element.type)}  cursor-pointer`}
              onClick={() => setSelected(element)}
            >
              <div className="flex justify-between text-white text-sm  flex-shrink-0">
                <p>{element.Symbol}</p>
                <p>{element.Atomic_number}</p>
              </div>
              <p className="text-white text-center  text-xs mt-1">{element.Name}</p>
            </div>
          ))}
        </div>
      </div>
    );
  })}
</div>

    
      {selected && (
  <div className="mt-6 flex justify-center ">
    <div className="text-center p-4 border rounded bg-white ">
      <h2 className="text-xl font-bold text-blue-700 mb-2">{selected.Name}</h2>
      <img
        src={selected.image}
        className="w-64 h-64 object-contain"
        alt={selected.Name}
      />
    </div>
  </div>
)}
     
    

    </>
  )
}

export default App
