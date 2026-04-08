import { useState, useEffect } from "react"
import Driver from "./Driver";
import "./Layout.css"

//const driverNo = [44, 63, 12, 16, 1, 3, 81, 31, 87,10,43,6,30,41,27,5,55,23,11,77,14,18]
const mockTeams = [
    { position: 1, team_name: "Red Bull Racing", points: 86 },
    { position: 2, team_name: "Ferrari", points: 71 },
    { position: 3, team_name: "McLaren", points: 55 }
];

function Layout () {
    const [ teamData, setTeamData ] = useState([]);
    const totalTeams = teamData.length;
    const totalPoints = teamData.reduce((acc, team) => acc + team.points, 0);
    const averagePoints = totalTeams > 0 ? (totalPoints / totalTeams).toFixed(1) : 0;
    const leader = teamData.length > 0 ? teamData[0].team_name : "N/A";

    const [search, setSearch] = useState("");

    const filteredData = teamData.filter((item) => {
        return item.team_name.toLowerCase().includes(search.toLowerCase())
    });

    useEffect(() => {
    const fetchTeamInfo = async () => {
        try {
            const response = await fetch(`https://api.openf1.org/v1/championship_constructors?session_key=9839`)
            
            if (!response.ok){
                throw new Error(`Server response: ${response.status}`)
            }

            const json = await response.json();

            if (Array.isArray(json)){
                const sorted = json.sort((a,b) => a.position - b.position)
                setTeamData(sorted)
            }
            else {
                setTeamData(mockTeams)
            }
            
            
            /*const responseStats = await fetch(`https://api.openf1.org/v1/championship_drivers?session_key=latest`)
            //const jsonStats = await responseStats.json();

            if (Array.isArray(jsonStats) && Array.isArray(jsonData)){
                const merged = jsonData.map(driver => {
                const driverStats = jsonStats.find(s => s.driver_number === driver.driver_number)
                    return {
                        ...driver,
                        points: driverStats ? driverStats.points_current : 0,
                        position: driverStats ? driverStats.position_current : 'N/A'
                    };
                })

                merged.sort((a,b) => a.position - b.position)
                setDriverData(merged) 
                setTeamData(mockTeams)*/

        }
        catch (error) {
            console.error("fetch failed: ", error)
            setTeamData(mockTeams)
        }
    }
        fetchTeamInfo();
    }, []);

    return (
        <div>
            <h1>Constructor Championship Standings</h1>
            <div className="stats-grid">
            <div className="stat-card">
                <h3>Total Teams</h3>
                <p>{totalTeams}</p>
            </div>
            <div className="stat-card">
                <h3>Avg Points</h3>
                <p>{averagePoints}</p>
            </div>
            <div className="stat-card">
                <h3>Leader</h3>
                <p>{leader}</p>
            </div>
            </div>

            <input
                type="text"
                placeholder="Search for team..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <div className="container">
                <div className="grid-header"> 
                    <span>POSITION</span>
                    <span>TEAM</span>
                    <span>PTS</span>
                </div>
                <div>
                {filteredData.map((team, index) => (
                    <Driver key={team.team_name} 
                        data={team}
                        position={index + 1} 
                    />
                ))}
                </div>
            </div>
        </div>
    );
}

export default Layout