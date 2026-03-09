
import { useState } from "react";
import IdeaBoard from "./pages/IdeaBoard";
import Login from "./pages/Login";

function App(){

  const [user,setUser] = useState(null);

  if(!user){
    return <Login setUser={setUser}/>
  }

  return (
    <div className="container">
      <header>
        <h1>Idea Voting Platform</h1>
        <p>Welcome {user}</p>
      </header>
      <IdeaBoard user={user}/>
    </div>
  )
}

export default App;
