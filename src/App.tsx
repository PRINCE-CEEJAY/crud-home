import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import Home from "@/features/Home"
import UsersList from "@/features/users/UsersList"

const App = () => {
  return (
  <Router>
    <Routes> 
      <Route path="/" element = {<Home/>}/>
      <Route path="/users" element = {<UsersList />}/>
    </Routes>
  </Router>    
  )
}

export default App