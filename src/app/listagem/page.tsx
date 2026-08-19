import Grid from "../componentes/Grid"
import { viagens } from "../Data"

const Listagem = () => {
    return (
        <div>
            <h1>Para Onde Vamos?</h1>
            <Grid destinos={viagens} />
        </div>
    )
}

export default Listagem 