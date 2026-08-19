import styles from "./page.module.css"

export default function Home() {
  return (
    <div>
      <h1 className={styles.titulo1}>Seja Bem-Vindo!</h1>
      <h2 className={styles.titulo2}>Seu site de viagens favorito</h2>
      <p className={styles.p}>Latun é uma plataforma de viagens desenvolvida para ajudar usuários a encontrar 
        destinos, planejar roteiros e organizar suas próximas aventuras de forma simples e intuitiva. 
        O site oferece uma experiência moderna para explorar opções de viagens e facilitar o planejamento.

      </p>
      
    </div>
  );
}
