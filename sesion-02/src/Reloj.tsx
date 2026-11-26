import { useState, useEffect } from 'react'

function Reloj() {

    const [hora, setHora] = useState(new Date());
    
    useEffect(() => {
        const timer = setInterval(() => {
            setHora(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div>
            <h1>Reloj</h1>
            <p>{hora.toLocaleDateString()}</p>
        </div>
    );
}

export default Reloj;