
import { useState } from "react";

function Login({setUser}){

const [username,setUsername] = useState("");

const submit = (e)=>{
e.preventDefault();
setUser(username);
}

return(
<div className="center">
<h2>Login</h2>
<form onSubmit={submit}>
<input placeholder="Username"
value={username}
onChange={(e)=>setUsername(e.target.value)}
/>
<button>Enter</button>
</form>
</div>
)
}

export default Login;
