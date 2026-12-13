import { useState } from "react";

function Count(){
    const [count, setCount ] = useState(0);

    return (
        <>
        <p>Count : {count}</p>
        <button onClick={() => setCount(count + 1)}>+1</button>
        <button onClick={() => setCount(0)} className="btn btn-primary ms-2">Reset</button>
        </>
    )
}

export default Count

