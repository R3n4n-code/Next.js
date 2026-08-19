import { Destinos } from "@/Types/types"
import styles from "./Card.module.css"
import Image from "next/image";
import Link from "next/link";
type Props = {
    destinos: Destinos
}

const Card = ({ destinos }: Props) => {
    const { id, imagem, titulo } = destinos
    return (
        <div key={id} className={styles.card}>
            <Link href={`/listagem/${destinos.slug}`} >
            <Image
                src={imagem}
                alt={titulo}
                width={400}
                height={300}
            />
            <div>
                <h3 className={styles.titulo}>{titulo}</h3>
            </div>
            
               Ver Mais
            </Link>
        
        </div>

    )
}

export default Card