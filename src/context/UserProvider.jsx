import { useState } from 'react'
import { UserContext } from './UserContext'

function UserProvider({ children }) {
  const [username, setUsername] = useState('React Learner')

  return (
    <UserContext.Provider value={{ username, setUsername }}>
      {children}
    </UserContext.Provider>
  )
}

export default UserProvider
