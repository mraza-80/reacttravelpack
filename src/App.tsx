import { useState } from 'react';
import "./index.css"

type ItemType = {
  id: number;
  description: string;
  quantity: number;
  packed: boolean;

};


const initialItems: ItemType[] = [
  { id: 1, description: "Passports", quantity: 2, packed: false },
  { id: 2, description: "Socks", quantity: 12, packed: false },
  { id: 3, description: "Beg", quantity: 2, packed: true },
];

function App() {

  return (
    <>

      <Logo />
      <Form />
      <Packingitem />
      <Stats />
    </>
  )
}

function Logo() {

  return (<h1>🚢 Far Way 🏛</h1>)
}


function Form() {

  const [description, setDescription] = useState("")

  const [quantity, setQuantity] = useState(0);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!description) return;
    console.log(`${quantity} ${description}`)
    const newItem = {
      description, quantity, package: false, id: Date.now()

    }
    console.log(newItem)

    setQuantity(1);
    setDescription("");

  }



  return (
    <form className='add-form' onSubmit={handleSubmit}> <h3> What you need for this trip</h3>
      <select value={quantity} onChange={(e) => setQuantity(+e.target.value)}>
        {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => <option value={num} key={num}>{num}</option>)}


      </select>
      <input type="text" placeholder=' item..' value={description} onChange={(e) => setDescription(e.target.value)} />
      <button>Add</button>

    </form >
  )
}

function Packingitem() {




  return (<div className='list'>

    <ul>
      {
        initialItems.map((item) => <Item item={item} key={item.id} />)
      }

    </ul>

  </div>)
}


function Item({ item }: { item: ItemType }) {

  return (<>


    <li><span style={item.packed ? { textDecoration: "line-through" } : {}}>{item.description}{item.quantity}</span></li>








  </>
  )

}


function Stats() {

  return (<footer className='stats'>
    You have X items on your list and you already packed
  </footer>)
}
export default App
