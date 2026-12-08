import { useState,useEffect } from 'react'
function useFetch(url) {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);

    useEffect(()=> {
        const controller = new AbortController();
        const signal = controller.signal;
        setTimeout( () => {
        fetch(url,{signal})
        .then((responses) => {
            if(!responses.ok) {
                throw Error("Data Couldn't received...");
            }
            return responses.json();
        }).then((data) => {
            setData(data);
        }).catch((error) => {
            setError(error.message);
        })}, 1000)

        return () => {
            console.log("Clean-up function called");
            controller.abort();
        }
    },[])

    return([data, error]);
}

export default useFetch