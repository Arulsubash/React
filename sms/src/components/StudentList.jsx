import useFetch from "/src/useFetch.jsx"
import Navbar from "./Navbar.jsx"
import { useState, useEffect } from "react"
import {useNavigate, Link} from 'react-router-dom'

function StudentList() {
    const navigate = useNavigate();

    const [students, setStudents] = useState([]);
    const [filteredStudents, setFilteredStudents] = useState([]);
    const [search, setSearch] = useState("");

    const [data, error] = useFetch("http://localhost:3000/students");

    const [filt, setFilt] = useState("All Departments");
    const [sort, setSort] = useState("Sort By");

    useEffect(() => {
        if (data && !error) {
            setStudents(data);
        }
    }, [data, error]);

    function handleSearch(event) {
        setSearch(event.target.value);
    }

    function handleFilt(event) {
        setFilt(event.target.value);
    }

    function handleSort(event) {
        setSort(event.target.value);
    }

    useEffect(() => {
        if (filt === "All Departments") {
            setFilteredStudents(students);
        }
        else {
            const filterResult = students.filter(
                student => student.department === filt
            );

            setFilteredStudents(filterResult);
        }

    }, [filt, students]);

    // Sorting
    useEffect(() => {

        let sortResult = [...filteredStudents];

        if (sort === "Year Ascending") {
            sortResult.sort((x, y) => x.year - y.year);
        }
        else if (sort === "Year Descending") {
            sortResult.sort((x, y) => y.year - x.year);
        }
        else if (sort === "Name A-Z") {
            sortResult.sort((x, y) =>
                x.fullName.localeCompare(y.fullName)
            );
        }
        else if (sort === "Name Z-A") {
            sortResult.sort((x, y) =>
                y.fullName.localeCompare(x.fullName)
            );
        }

        setFilteredStudents(sortResult);

    }, [sort]);

    useEffect(() => {
        let result = [...students]
        if (search !== "") {
            result = result.filter(
            student => student.fullName.toLowerCase().includes(search.toLowerCase())
        );
        setFilteredStudents(result);
    }
    }, [search])


    return (
        <>
            <Navbar name="Students" />
            <div className="container mt-4">
                <div className="m-5 d-flex flex-row gap-10 align-items-center justify-content-center">
                    <div className="col-md-4" style={{ width: "500px" }}>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search students..." value={search} onChange={handleSearch} />
                    </div>

                    <div className="col-md-4">
                        <select
                            className="form-select"
                            value={filt}
                            onChange={handleFilt}>
                            <option>All Departments</option>
                            <option>Computer Science</option>
                            <option>Information Technology</option>
                            <option>Commerce</option>
                            <option>Mathematics</option>
                        </select>
                    </div>

                    <div className="col-md-4">
                        <select
                        className="form-select"
                        value={sort}
                        onChange={handleSort}>
                            <option>Sort By</option>
                            <option>Name A-Z</option>
                            <option>Name Z-A</option>
                            <option>Year Ascending</option>
                            <option>Year Descending</option>
                        </select>
                    </div>
                </div>

                {error && (
                    <div className="alert alert-danger text-center">
                        Failed to load students.
                    </div>
                )}

                {data && filteredStudents.length > 0 && (
                    <div className="table-responsive">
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
                                {filteredStudents.map(student => (
                                    <tr key={student.id}>
                                        <td>
                                            <img
                                                src={student.profileImage}
                                                alt="Student"
                                                className="rounded-circle"/>
                                        </td>
                                        <td>{student.id}</td>
                                        <td onClick={()=> navigate(`/form/update/${student.id}`)}>{student.fullName}</td>
                                        <td>{student.department}</td>
                                        <td>{student.year}</td>
                                        <td>{student.email}</td>
                                        <td>{student.phone}</td>
                                        <td><button onClick={()=> navigate(`/student/${student.id}`)}>View Details</button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {data && filteredStudents.length === 0 && (
                    <div className="alert alert-info text-center m-10">
                        No student records found.
                    </div>
                )}

            </div>
        </>
    );
}

export default StudentList;