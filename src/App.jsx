import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { data } from './config'
import { useDispatch, useSelector } from 'react-redux'
import { setQuantity,incrementQuantity,decrementQuantity } from './features/quantityManager'

function App() {
  const [count, setCount] = useState(0);

  const dispatch = useDispatch();

  const quantities=useSelector((state)=>state.quantityManager.quantities);
console.log(quantities);
  function inceaseQuantity(item){
    if(quantities[item.id]<item.qty){
     dispatch(incrementQuantity(item.id));
    }
  }

  function decreaseQuantity(item){
    if(quantities[item.id]>0){
     dispatch(decrementQuantity(item.id));
    }
  }

  function getSelectedItemQuantity(itemId){
    return selectedQuantity[itemId] || 0;
  }

  const [cart,setCart]=useState([]);

  const [selectedQuantity,setSelectedQuantity]=useState({});
  return (
    <>
   {data.map((item,index)=>(
    <div style={{border:'1px solid white',padding:'20px',margin:'20px'}} key={item.id}>
      <h2>{item.name}</h2>
      <p>Price: {item.price}</p>
    {
      quantities[item.id]>0? <div>
      <button onClick={()=>decreaseQuantity(item)}>-</button>
      <span style={{margin:'0 10px'}}>{quantities[item.id]}</span>
      <button onClick={()=>inceaseQuantity(item)}>+</button>
      </div>:
      <button onClick={()=>{
        dispatch(setQuantity({productId:item.id,quantity:1}))
      }}>Add to Cart</button>
    }
   
     
   
    </div>
   ))}
    </>
  )
}

export default App
