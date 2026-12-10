import Navbar from "./Navbar.jsx"
import { useNavigate } from "react-router-dom"
import { useState } from 'react';
import axios from 'axios';

const info = {
    id: "",
    fullName: "",
    email: "",
    phone: "",
    department: "",
    year: "",
    AdmissionDate: "",
    profileImage: null
}

function StudentForm() {
    const navigate = useNavigate();
    const [student, setStudent] = useState(info);

    const handleSubmit = async () => {
        axios.post("http://localhost:3000/students", student);
        setStudent(info);
    }

    function handleInput(event) {
        const { name, value } = event.target;
        setStudent({ ...student, [name]: value });
    }

    return(
        <>
        <Navbar name="Add Student"></Navbar>
        <div className="card shadow m-10">
            <div className="card-header">
                <h4>Add Student</h4>
            </div>

            <div className="card-body">
                <form onSubmit={handleSubmit}>
                
                <div className="mb-3">
                    <label className="form-label">Id</label>
                    <input name="id" value={student.id}
                    type="number"
                    className="form-control"
                    placeholder="Enter your id"
                    required onChange={handleInput} />
                </div>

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
                    required name="AdmissionDate" value={student.AdmissionDate} onChange={handleInput} />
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

                    <button type="button" className="btn btn-secondary" onClick={()=> navigate("/")}>
                    Cancel
                    </button>
                </div>
                </form>
            </div>
        </div>
        </>
    )
}

export default StudentForm 