import { useState } from 'react'

function Counter() {


    const [username, handleusername] = useState("");

    function updateusername() {
        handleusername("bittu")
    }
    const [count, setCount] = useState(0);
    let increaseCount = () => {
        setCount((count) => count + 1)
    }

    let decreaseCount = () => {
        setCount((count) => count - 1)
    }

    return <>

        <main id="home" className="main-content">
            <section className="container py-5">
                <div>counter components</div>
                <div>current number : {count} </div>

                <button onClick={increaseCount}>increase</button>
                <button onClick={decreaseCount}>decrease</button>
            </section>
        </main>

    </>
}

export default Counter