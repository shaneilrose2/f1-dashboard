import './Driver.css'

function Driver ({ data }) {
    return (
    
        <div className="driver-row">
            <span className="pos">{data.position} </span>
            <span className="name">{data.team_name} </span>
            <span className="points">{data.points}</span>
        </div>
    
    )
}

export default Driver