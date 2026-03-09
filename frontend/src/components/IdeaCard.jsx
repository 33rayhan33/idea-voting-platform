
function IdeaCard({idea,vote}){

return(
<div className="card">

<h3>{idea.title}</h3>
<p>{idea.desc}</p>

<div className="voteRow">
<button onClick={()=>vote(idea.id)}>⬆ Vote</button>
<span>{idea.votes}</span>
</div>

</div>
)
}

export default IdeaCard;
