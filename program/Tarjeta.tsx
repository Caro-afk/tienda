interface TarjetaProps{
    nombre: string
    edad: number

}

function Tarjeta(props: TarjetaProps) {
    return(
        <div style = {{
            border: "2px solid #333",
            padding: "20px",
            borderRadius: '10px',
            maxWidth: '400px',
            margin: '20px auto',
            fontFamily: 'arial'
        }}>
            <h1>{props.nombre}</h1>
            <p><strong>Edad:</strong> {props.edad}</p>
        </div>
    )
}

export default Tarjeta