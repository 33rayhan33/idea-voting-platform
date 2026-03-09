
import { useState } from "react";
import IdeaCard from "../components/IdeaCard";

function IdeaBoard({user}){

const [ideas,setIdeas] = useState([]);
const [title,setTitle] = useState("");
const [desc,setDesc] = useState("");

function addIdea(e){
e.preventDefault();

const newIdea={
id:Date.now(),
title,
desc,
votes:0,
voters:[]
};

setIdeas([newIdea,...ideas]);
setTitle("");
setDesc("");
}

function vote(id){

setIdeas(prev =>
prev.map(i=>{
if(i.id===id && !i.voters.includes(user)){
return{
...i,
votes:i.votes+1,
voters:[...i.voters,user]
}
}
return i
})
)

}

return(
<div>

<form className="ideaForm" onSubmit={addIdea}>
<input placeholder="Idea title"
value={title}
onChange={(e)=>setTitle(e.target.value)}
/>

<textarea placeholder="Idea description"
value={desc}
onChange={(e)=>setDesc(e.target.value)}
/>

<button>Add Idea</button>
</form>

<div className="ideaGrid">
{ideas.map(i=>(
<IdeaCard key={i.id} idea={i} vote={vote}/>
))}
</div>

</div>
)
}

export default IdeaBoard;
