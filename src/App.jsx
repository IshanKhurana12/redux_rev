import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { data } from './config'
import { useDispatch } from 'react-redux'
import { setQuantity } from './features/quantityManager'
function App() {
  const [count, setCount] = useState(0);

  const dispatch = useDispatch();
  function setItemsQuantity(){
    data.map((item)=>{
      dispatch(setQuantity({productId:item.id,quantity:item.qty}))
    })
  }

  const [cart,setCart]=useState([]);

  
  return (
    <>
   {data.map((item)=>(
    <div style={{border:'1px solid white',padding:'20px',margin:'20px'}} key={item.id}>
      <h2>{item.name}</h2>
      <p>Price: {item.price}</p>
    </div>
   ))}
    </>
  )
}

export default App
