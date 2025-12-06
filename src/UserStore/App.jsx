import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import UserList from './UserStore/UserList'
import AddUser from './UserStore/AddUser'
import EditUser from './UserStore/EditUser'

const App = () => {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<UserList />} />
          <Route path="/add" element={<AddUser />} />
          <Route path="/edit/:id" element={<EditUser />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App