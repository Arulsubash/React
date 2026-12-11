import Navbar from "/src/components/Navbar.jsx"
import useFetch from "/src/useFetch.jsx"
import {useState, useEffect} from 'react'
import {useNavigate} from 'react-router-dom';

const department = [
    {
        name: "Computer Science"
    },
    {
        name: "Information Technology"
    },
    {
        name: "Commerce"
    },
    {
        name: "maths"
    }
];

function Home() {

    const navigate = useNavigate();

    const [students, error] = useFetch("http://localhost:3000/students");

    const [finalYear, setFinal] = useState([]);
 
    useEffect(()=> {
        if(students) {
            const result = students.filter((student) => student.year == "3")
            setFinal(result);
        }
    }, [students, error])

    if(!students) {
        return(<p>Data Loading...</p>)
    }

    return (
        <>
         <Navbar name="Home" id={students.length + 1}></Navbar>
         <div className="container mt-4">
            <h2 className="mb-4">Dashboard</h2>

           { students && <div className="row g-4">
                <div className="col-md-3" onClick={()=> navigate('/students')}>
                    <div className="card text-white bg-primary shadow">
                        <div className="card-body">
                            <h5 className="card-title">students</h5>
                            <h2>{students.length}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card text-white bg-success shadow">
                        <div className="card-body">
                            <h5 className="card-title">Departments</h5>
                            <h2>{department.length}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card text-white bg-danger shadow">
                        <div className="card-body">
                            <h5 className="card-title">Final Year</h5>
                            <h2>{finalYear.length}</h2>
                        </div>
                    </div>
                </div>
            </div>}
            { !students && <p>Loading Datas</p>}
        </div>
        </>
    )
}

export default Home