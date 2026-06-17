import { useState, useEffect } from 'react'
import Card from './components/ProductCard'

function App() {
  const [users, setUsers] = useState([])
  const fetchProducts = async () => {
    const api = await fetch('https://dummyjson.com/users')
    const res = await api.json()
    setUsers(res.users)
  }
  useEffect(() => {
    fetchProducts()
  }, [])
  return (
    <div className='flex flex-wrap gap-5'>
      {users.map((item, intex) => {
        console.log(item)
        return <Card key={item.id} username={item.username} image={item.image} name={item.firstName + " " + item.lastName} email={item.email} phone={item.phone} />
      })}
    </div>
  )
}

export default App
