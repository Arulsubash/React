import {useNavigate, useParams} from 'react-router-dom';
import useFetch from "/src/useFetch.jsx"
import axios from 'axios';
function StudentCard() {

    const {id} = useParams();
    const navigate = useNavigate();
    const [data, error] = useFetch(`http://localhost:3000/students/${id}`);

    const deleteRecord = async () => {
        let choice = confirm("The record permenently deleted, Are you sure do you want to continue.");
        if(choice){
            await axios.delete(`http://localhost:3000/students/${id}`);
            alert("Record Deleted.");
            navigate("/students");
            
        }
    }

    return(
        <div className="card shadow-sm m-10">
           {data && <div className="card-body text-center d-flex align-items-center">
                <img
                src={data.profileImage}
                className="rounded-circle mb-3 profile"
                alt="Student" />

                <h5 className="card-title">{data.fullName}</h5>
                <p className="text-muted">ID: {data.id}</p>

                <span className="badge bg-primary">{data.depatment}</span>
                <span className="badge bg-success">Year {data.year}</span>

                <div className="mt-3 d-flex gap-5">
                    <button className="btn btn-warning btn-sm" onClick={()=> navigate(`/form/update/${id}`)}>Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={deleteRecord}>Delete</button>
                </div>
            </div> }
        </div>
    )
}

export default StudentCard