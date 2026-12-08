function User(props) {
    return (
        <div className="postBox">
            <h3>{props.userName}</h3>
            <h4>{props.id}</h4>
            <p>{props.mail}</p>
        </div>
    );
}

export default User;

