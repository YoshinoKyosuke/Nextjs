import styles from "./layout.module.css"
import utilStyles from "../src/styles/utils.module.css"

import Head from "next/head"
import Link from "next/link";

const name = "Kyosuke Yoshino";
export const siteTitle = "Next.js Blog"

function Layout({children, home}){
    
    return  (
        <div className= {styles.container}>
            <Head>
                <link rel= "icon" href = "/favicon.ico" />
            </Head>
        <header className= {styles.header}>
        {
            home ? (
                <>
                <img
                    src = "/images/profile.png"
                    className= {`${styles.headerHomeImage} ${utilStyles.borderCircle}`}
                    alt = {name}
                />
                <h1 className={utilStyles.heading2Xl}>{name}</h1>
                </>
            ):(
                <>
                <Link href = "/">
                <img
                src = "/images/profile.png"
                alt =""
                className= {`${styles.headerHomeImage} ${utilStyles.borderCircle}`}
                />
                </Link>
                <h2 className= {utilStyles.headingLg}>
                    <Link href = "/" legacyBehavior>
                    <a className= {utilStyles.colorInherit}>{name}</a>
                    </Link>
                </h2>
                </>
            )
        }
        </header>
        <main>{children}</main>
        {!home && (
            <div>
                <Link href = "/">ホームへ戻る</Link>
            </div>
        )}
        </div>
    )
}

export default Layout