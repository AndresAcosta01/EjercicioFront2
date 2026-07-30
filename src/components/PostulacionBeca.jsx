import { useState } from "react"

const PostulacionBeca = () => {
    const [formulary, setFormulary] = useState({
        name: "",
        average: "",
        stratum: ""
    });

    const changeManage = (e) => {
        const { name, value } = e.target;

        setFormulary({
            ...formulary,
            [name]: value
        })
    };

    const submit = (e) => {
        e.preventDefault();
        setFormulary({
            name: "",
            average: "",
            stratum: ""
        });
        alert(`Postulación exitosa. Datos registrados:
Nombre: ${formulary.name}
Promedio: ${formulary.average}
Estrato: ${formulary.stratum}`)


    }
    return (
        <form onSubmit={submit}>
            <h1>Postulación de Becas</h1>
            <input type="text" placeholder="Nombre" name="name" value={formulary.name} onChange={changeManage} required />
            <br /><br />
            <input type="number" placeholder="Promedio" name="average" value={formulary.average} onChange={changeManage} required />
            <br /><br />
            <select name="stratum" value={formulary.stratum} onChange={changeManage} required>
                <option value="">Selecciona un estrato</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
            </select>
            <br /><br />
            <button type="submit" disabled={formulary.average !== "" && formulary.average < 3.5}>Enviar</button>
            <br /><br />
            <span style={{ color: 'red', display: formulary.average !== "" && formulary.average < 3.5 ? "block" : "none" }}>Atencion: El promedio mínimo de postulación es 3.5. El boton de envio permanecerá bloqueado.</span>
        </form>
    )
}

export default PostulacionBeca