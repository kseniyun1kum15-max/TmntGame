import { useState } from 'react';

import styles from './Card.module.css';

const Card = ({character, imageSrc, initialStats}) => {

    //Состояние характеристик
    const [stats, setStats] = useState(initialStats);
    const [upgradeStatName, setUpgradeStatName] = useState(null);

    const upgradeStat = (statName, newValue) => {
        setStats((prev) => ({...prev, [statName]: newValue}));
        setUpgradeStatName(statName);

        setTimeout(() => setUpgradeStatName(null), 300);
    };

    return(
        <div className={styles.card}>
            <img className={styles.image} src={imageSrc}/>

            <div class={styles.stats}>
                <div class={`${styles.stat}  ${styles.hp} ${upgradeStatName === 'hp' ? styles.upgrade : ''}`}>❤️ 90</div>
                <div class={`${styles.stat} ${styles.atk} ${upgradeStatName === 'atk' ? styles.upgrade : ''}`}>⚔️ 18</div>
                <div class={`${styles.stat} ${styles.spd} ${upgradeStatName === 'spd' ? styles.upgrade : ''}`}>🥷 7</div>
                <div class={`${styles.stat} ${styles.cost} ${upgradeStatName === 'cost' ? styles.upgrade : ''}`}>⚡ 4</div>
            </div>

            {/* <div className={styles.upgradeBtn}>
                <button onClick={() => upgradeStat("hp", stats.hp + 10)}>+HP</button>
                <button onClick={() => upgradeStat("atk", stats.atk + 2)}>+ATK</button>
                <button onClick={() => upgradeStat("spd", stats.spd + 1)}>+SPD</button>
            </div> */}
        </div>
    )
}

export default Card;