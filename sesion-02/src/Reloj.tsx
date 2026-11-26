import { useState, useEffect } from 'react'

function Reloj() {

    const ahora = new Date();
    const [hora, setHora] = useState(ahora.getHours());
    const [minutos, setMinutos] = useState(ahora.getMinutes());
    const [segundos, setSegundos] = useState(ahora.getSeconds());
    
    useEffect(() => {
        const timer = setInterval(() => {
            const ahora = new Date();
            setHora(ahora.getHours());
            setMinutos(ahora.getMinutes());
            setSegundos(ahora.getSeconds());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div>
            <h1>Reloj</h1>
            <h2>
                {String(hora).padStart(2, '0')}:
                {String(minutos).padStart(2, '0')}:
                {String(segundos).padStart(2, '0')}
            </h2>
        </div>
    );
}

export default Reloj;
