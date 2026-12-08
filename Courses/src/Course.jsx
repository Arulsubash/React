import {useState} from 'react';
import {dataContext} from './App.jsx'
import {useContext, useRef} from 'react'

function Course(props) {

    const refData = useRef(0);
    console.log(refData.current);
    const data = useContext(dataContext);

    const [price, setPrice] = useState(props.price);

    function applyDisc(discount) {
        let final = price - discount;
        setPrice(final);
    }

    return (
        <div className = "card">
            <img src={props.img} alt=""></img>
            <h3>{props.name}</h3>
            <p>{price}</p>
            <p>{data}</p>
            <button onClick={()=> applyDisc(20)}>Apply Discount</button>
            <button onClick={() => props.delete(props.id)}>Delete</button>
        </div>
    );
}

export default Course