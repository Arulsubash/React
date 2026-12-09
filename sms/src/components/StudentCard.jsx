function StudentCard() {
    return(
        <div className="card shadow-sm m-10">
            <div className="card-body text-center d-flex align-items-center">
                <img
                src="https://via.placeholder.com/100"
                className="rounded-circle mb-3 profile"
                alt="Student" />

                <h5 className="card-title">Arun Kumar</h5>
                <p className="text-muted">ID: 1</p>

                <span className="badge bg-primary">Computer Science</span>
                <span className="badge bg-success">Year 1</span>

                <div className="mt-3 d-flex gap-5">
                    <button className="btn btn-warning btn-sm">Edit</button>
                    <button className="btn btn-danger btn-sm">Delete</button>
                </div>
            </div>
        </div>
    )
}

export default StudentCard