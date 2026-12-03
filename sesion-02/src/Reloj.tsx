import { useState, useEffect } from 'react'

function Reloj() {

    const ahora = new Date();
    const [hora, setHora] = useState(ahora.getHours());
    const [minutos, setMinutos] = useState(ahora.getMinutes());
    const [segundos, setSegundos] = useState(ahora.getSeconds());
    const [instantes, setInstantes] = useState<string[]>( () => {
        const guardados = localStorage.getItem('instantes');
        return guardados ? JSON.parse(guardados) : [];
    });
    
    useEffect(() => {
        const timer = setInterval(() => {
            const ahora = new Date();
            setHora(ahora.getHours());
            setMinutos(ahora.getMinutes());
            setSegundos(ahora.getSeconds());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {

        localStorage.setItem('instantes', JSON.stringify(instantes));

    }, [instantes]);

    function guardarInstante() {
        const instante = new Date().toLocaleTimeString('es-ES', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hourCycle: 'h23',
        });
        setInstantes(anteriores => [...anteriores, instante]);
    }

    function borrarInstante(indiceABorrar: number) {
        setInstantes(anteriores =>
            anteriores.filter((_, indice) => indice !== indiceABorrar)
        );
    }

    return (
        <div>
            <h1>Reloj</h1>
            <h2>
                {String(hora).padStart(2, '0')}:
                {String(minutos).padStart(2, '0')}:
                {String(segundos).padStart(2, '0')}
            </h2>
            <button type="button" onClick={guardarInstante}>Guardar instante</button>
            <ul>
                {instantes.map((instante, indice) => (
                    <li key={indice}>{instante}
                        <button type="button" onClick={() => borrarInstante(indice)}>
                            Borrar
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Reloj;
