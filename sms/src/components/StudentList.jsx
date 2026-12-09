import useFetch from "/src/useFetch.jsx"
import Navbar from "./Navbar.jsx"

function StudentList() {

    const [students, error] = useFetch("http://localhost:3000/students");

    setTimeout(() => {
        if(error) {
            alert(error);
        }
    }, 1000)

    return(
        <>
        <Navbar name="Students"></Navbar>
        <div className="container mt-4">

            <div className="m-5 d-flex flex-row gap-10 align-items-center justify-content-center ">
                <div className="col-md-4" style={{width: "500px"}}>
                <input
                    type="text"
                    className="form-control"
                    placeholder="Search students..."
                />
                </div>

                <div className="col-md-4">
                <select className="form-select">
                    <option>All Departments</option>
                    <option>Computer Science</option>
                    <option>Information Technology</option>
                    <option>Commerce</option>
                    <option>Mathematics</option>
                </select>
                </div>

                <div className="col-md-4">
                <select className="form-select">
                    <option>Sort By</option>
                    <option>Name A-Z</option>
                    <option>Name Z-A</option>
                    <option>Year Ascending</option>
                    <option>Year Descending</option>
                </select>
                </div>
            </div>

            { students && <div className="table-responsive">
                <table className="table table-striped table-hover align-middle">
                <thead className="table-dark">
                    <tr>
                    <th>Profile</th>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Year</th>
                    <th>Email</th>
                    <th>Phone</th>
                    </tr>
                </thead>

                <tbody>
                  { students.map((student) => <tr key={student.id}>
                    <td>
                        <img
                        src={student.profileImage}
                        alt="Student"
                        className="rounded-circle"
                        />
                    </td>
                    <td>{student.id}</td>
                    <td>{student.fullName}</td>
                    <td>{student.department}</td>
                    <td>{student.year}</td>
                    <td>{student.email}</td>
                    <td>{student.phone}</td>
                    </tr>)}
                </tbody>
                </table>
            </div>}

            {!students &&<div className="alert alert-info text-center m-10">
                No student records found.
            </div>}

        </div>
        </>
    )
}

export default StudentList