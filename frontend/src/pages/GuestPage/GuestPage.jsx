import Gallery from './components/Gallery/Gallery';
import MyButton from '../../components/common/Button/MyButton';
import styles from './GuestPage.module.css';
import DescriptionGame from './components/DescriptionGame/DescriptionGame';

const GuestPage = ({logo}) => {

    return(
        <div className={styles.page}>
            <div className={styles.container}>
                <header className={styles.header}>
                    <img src={logo}/>
                    <h1 className={styles.nameGame}>Teenage Mutant Ninja <span>Turtles</span></h1>
                </header>

                <main className={styles.content}>
                    <Gallery/>
                    <DescriptionGame/>
                    <div className={styles.buttonContainer}>
                        <MyButton 
                            to="/login"
                            className="buttonPrimary"
                            
                        >Play</MyButton>
                    </div>
                </main>

                <footer className={styles.footers}>

                </footer>
            </div>
            
        </div>
    )
}

export default GuestPage;