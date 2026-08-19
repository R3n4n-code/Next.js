import Link from "next/link"
import styles from "./Header.module.css"
const Header = () => {
    return (
        <header>

            <nav className={styles.navbar}>
                <h1>Latun</h1>
                <Link href="/" className={styles.link}>
                    Inicio
                </Link>
                <Link href="/listagem" className={styles.link}>
                    Destinos
                </Link>
            </nav>
        </header>
    )
}
export default Header