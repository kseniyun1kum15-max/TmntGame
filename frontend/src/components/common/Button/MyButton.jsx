import styles from './MyButton.module.css';
import { Link } from 'react-router-dom';

const MyButton = ({children, className, style, to, onClick}) => {
    if (to) {
        return(
            <Link to={to} className={styles[className]} style={{...style, textDecoration: 'none'}}>
                {children}
            </Link>
        )
    }
    
    return(
        <button className={styles[className]} style={style} onClick={onClick}>
            {children}
        </button>
    )
}

export default MyButton;