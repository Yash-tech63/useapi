import React, { Suspense } from 'react'
import { use } from 'react';
const url = 'https://dummyjson.com/users'
const fetchData = () => fetch(url).then((response) => response.json());
console.log(fetchData);
const userResource = fetchData();

const App = () => {
  return (
    <div>
      <h1>use api in react</h1>
      <Suspense fallback={<h1>loading...</h1>} ><User userResource={userResource} /></Suspense>
    </div>
  )
}
const User = ({ userResource }) => {
  const userData = use(userResource) // use api
  console.log(userData.users);
  return (<>
    <h1>Users List</h1>
    {
      userData.users.map((user, id) => {
        return (
          <div key={id}>
            <h1> id : {user.id}-{user.firstName} {user.lastName} , {user.age}</h1>
          </div>
        )
      })
    }

  </>

  )
}

export default App
