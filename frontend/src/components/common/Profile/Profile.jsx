import { useState, useEffect } from 'react';
import { getCurrentUser, updateUserProfile } from '../../../api/users';
import styles from './Profile.module.css';

const DEFAULT_AVATAR = 'https://via.placeholder.com/150/4A90E2/ffffff?text=Player';

const Profile = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            const userData = await getCurrentUser();
            setUser(userData);
        } catch (err) {
            console.error("не удалось загрузить профиль");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className={styles.loading}>...</div>;
    }

    const displayAvatar = user?.avatar_url || DEFAULT_AVATAR;

    return (
        <div className={styles.profile}>
            <img
                src={displayAvatar}
                alt="Avatar"
                className={styles.avatar}
                onError={(e) => {
                    e.target.src = DEFAULT_AVATAR;
                }}
            />

            <span className={styles.username}>{user?.username || 'Player'}</span>
        </div>
    );
};

export default Profile;
