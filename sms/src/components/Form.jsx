import { useState, useEffect } from 'react';
import axios from 'axios'; 
import { useNavigate, useParams} from "react-router-dom"

const info = {
    id: "",
    fullName: "",
    email: "",
    phone: "",
    department: "Select",
    year: "Select",
    admissionDate: "",
    profileImage: null
}

function Form(props) {

    const [student, setStudent] = useState(info);
    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();
        if(props.mode == "add") {
            await axios.post("http://localhost:3000/students", student);
            alert("Student Added");
            navigate("/students");
        }
        else {
            await axios.put(`http://localhost:3000/students/${props.id}`, student);
            alert("Record Updated");
            navigate("/students");
        }
    }

    function handleInput(event) {
        const { name, value } = event.target;
        setStudent({ ...student, [name]: value });
    }

    useEffect(()=> {
        if(props.mode == "update") {
            axios.get(`http://localhost:3000/students/${props.id}`)
            .then(response => setStudent(response.data))
            .catch(error => console.log(error));
        }
    }, [])

    return(
        <div className="card shadow m-10">
            {props.mode == "add" ? (<div className="card-header">
                <h4>Add Student</h4>
            </div>) : (
            <div className="card-header">
                <h4>Update Record</h4>
            </div>
            )}
            <div className="card-body">
                <form onSubmit={handleSubmit}>

                {/* Full Name */}
                <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input name="fullName" value={student.fullName}
                    type="text"
                    className="form-control"
                    placeholder="Enter full name"
                    required onChange={handleInput} />
                </div>

                {/* Email */}
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input name="email" value={student.email}
                    type="email"
                    className="form-control"
                    placeholder="Enter email"
                    required onChange={handleInput} />
                </div>

                {/* Phone Number */}
                <div className="mb-3">
                    <label className="form-label">Phone Number</label>
                    <input name="phone" value={student.phone}
                    type="tel"
                    className="form-control"
                    placeholder="Enter phone number"
                    required onChange={handleInput} />
                </div>

                {/* Department */}
                <div className="mb-3">
                    <label className="form-label">Department</label>
                    <select className="form-select" required name="department" value={student.department} onChange={handleInput}>
                    <option disabled>Select</option>
                    <option>Computer Science</option>
                    <option>Information Technology</option>
                    <option>Commerce</option>
                    <option>Mathematics</option>
                    </select>
                </div>

                {/* Year */}
                <div className="mb-3">
                    <label className="form-label">Year of Study</label>
                    <select className="form-select" required name="year" value={student.year} onChange={handleInput}>
                    <option disabled>Select</option>
                    <option value="1">Year 1</option>
                    <option value="2">Year 2</option>
                    <option value="3">Year 3</option>
                    </select>
                </div>

                {/* Admission Date */}
                <div className="mb-3">
                    <label className="form-label">Admission Date</label>
                    <input
                    type="date"
                    className="form-control"
                    required name="admissionDate" value={student.admissionDate} onChange={handleInput} />
                </div>

                {/* Profile Image */}
                <div className="mb-3">
                    <label className="form-label">Profile Image</label>
                    <input
                    type="file"
                    className="form-control"
                    accept="image/*" name="profileImage" value={student.profileImage} onChange={handleInput}
                    />
                </div>

                {/* Buttons */}
                <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary">Submit</button>

                    <button type="button" className="btn btn-secondary" onClick={()=> navigate("/students")}>
                    Cancel
                    </button>
                </div>
                </form>
            </div>
        </div>
    );
}

export default Form;