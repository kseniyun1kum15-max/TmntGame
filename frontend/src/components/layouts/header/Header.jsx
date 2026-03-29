import { useState, useEffect } from 'react';
import { getCurrentUser } from '../../../api/users';
import Profile from '../../common/Profile/Profile';
import styles from './Header.module.css';

const Header = () => {
    const [currency, setCurrency] = useState(0);
    const [notifications, setNotifications] = useState(0);

    useEffect(() => {
        loadUserData();
    }, []);

    const loadUserData = async () => {
        try {
            const userData = await getCurrentUser();
            setCurrency(userData.currency || 0);
            // TODO: загрузить количество уведомлений
            setNotifications(0);
        } catch (err) {
            console.error('Не удалось загрузить данные:', err);
        }
    };

    return (
        <header className={styles.header}>
            <div className={styles.logo}>
                <img src="/src/assets/Icon/logoGame.svg" alt="Logo" className={styles.logoImage} />
                <span className={styles.logoText}>TMNT Game</span>
            </div>

            <div className={styles.actions}>
                <div className={styles.currency}>
                    <span className={styles.currencyIcon}>💰</span>
                    <span className={styles.currencyAmount}>{currency}</span>
                </div>

                <button className={styles.shopButton}>
                    <span className={styles.shopIcon}>🛒</span>
                    <span>Магазин</span>
                </button>

                <div className={styles.notifications}>
                    <span className={styles.notificationIcon}>🔔</span>
                    {notifications > 0 && (
                        <span className={styles.notificationBadge}>{notifications}</span>
                    )}
                </div>

                <Profile />
            </div>
        </header>
    );
};

export default Header;
