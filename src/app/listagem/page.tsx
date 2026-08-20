import Grid from "@/app/componentes/Grid"
import { viagens } from "@/app/Data"

export const dynamic = 'force-static'

const Listagem = () => {
    return (
        <div>
            <h1>Para Onde Vamos?</h1>
            <Grid destinos={viagens} />
        </div>
    )
}

export default Listagem 