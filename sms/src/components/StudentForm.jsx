function StudentForm() {
    return(
        <div className="card shadow m-10">
            <div className="card-header">
                <h4>Add Student</h4>
            </div>

            <div className="card-body">
                <form>
                {/* Full Name */}
                <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input
                    type="text"
                    className="form-control"
                    placeholder="Enter full name"
                    />
                </div>

                {/* Email */}
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                    type="email"
                    className="form-control"
                    placeholder="Enter email"
                    />
                </div>

                {/* Phone Number */}
                <div className="mb-3">
                    <label className="form-label">Phone Number</label>
                    <input
                    type="tel"
                    className="form-control"
                    placeholder="Enter phone number"
                    />
                </div>

                {/* Department */}
                <div className="mb-3">
                    <label className="form-label">Department</label>
                    <select className="form-select">
                    <option>Computer Science</option>
                    <option>Information Technology</option>
                    <option>Commerce</option>
                    <option>Mathematics</option>
                    </select>
                </div>

                {/* Year */}
                <div className="mb-3">
                    <label className="form-label">Year of Study</label>
                    <select className="form-select">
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
                    />
                </div>

                {/* Profile Image */}
                <div className="mb-3">
                    <label className="form-label">Profile Image</label>
                    <input
                    type="file"
                    className="form-control"
                    accept="image/*"
                    />
                </div>

                {/* Buttons */}
                <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary">Submit</button>

                    <button type="button" className="btn btn-secondary">
                    Cancel
                    </button>
                </div>
                </form>
            </div>
        </div>
    )
}

export default StudentForm 