

import './App.css'
import { useEffect, useState , useReducer} from "react";
import Card from './components/Card'




function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("https://dummyjson.com/users");
      const data = await res.json();

      setUsers(data.users); 
    }

    fetchData();
  }, []);

  return (
    <div className='flex flex-wrap justify-center'>
      {users.map((user) => (
<Card  img={user.image} firstName={user.firstName} lastName={user.lastName} age={user.age} gender={user.gender} email={user.email} phone={user.phone}/>
      ))}
    </div>
  );
}

export default App;