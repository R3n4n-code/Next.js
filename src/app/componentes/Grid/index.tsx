import type { Destinos } from "@/Types/types"
import Card from "@/app/componentes/Card"
import styles from "./Grid.module.css"

type Props = {
    destinos: Destinos[]
}

const Grid = ({ destinos }: Props) => {
    return (
        <section className={styles.cards}>
            {destinos.map(destino => <Card key={destino.id} destinos={destino} />)}
        </section>
    )
}

export default Grid