import{ Destinos } from "@/Types/types"
import { viagens } from "@/app/Data"
import { notFound } from "next/navigation"
import styles from "./Detalhes.module.css"
import Image from "next/image"
type Props = {
   params: Promise<{ 
    slug: string
   }>
}
export const dynamic = 'force-static'

export async function GerarSlug() {
    return [
        {slug: "mexico" },
        {slug: "franca" },
        {slug: "italia" },
        {slug: "espanha" },
    ]
}

export async function DetalheViagem({ params }: Props) {
    
    const { slug } = await params;

    const dados: Destinos[] = viagens;

    const viagem = dados.find((dado) => dado.slug === slug);

    if (!viagem) {
        notFound();
    }

    return (
     <main className={styles.container}>
    <article className={styles.viagem}>
      <h1 className={styles.titulo}>{viagem.titulo}</h1>

      <Image
        src={viagem.imagem}
        alt={viagem.titulo}
        className={styles.imagem}
        width={2000}
        height={1500}
        loading="lazy"
      />

      <section className={styles.descricao}>
        <h2>Sobre o destino</h2>
        <p>{viagem.descricao}</p>
      </section>
    </article>
  </main>
);
}

export default DetalheViagem;