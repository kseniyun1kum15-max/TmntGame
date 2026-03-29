import styles from './Register.module.css';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../../../api/auth';
import { validateRegisterForm } from '../../../utils/validation';
import { ROUTES } from '../../../utils/constants';

const Register = () => {

    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        // Validate form
        const validation = validateRegisterForm(email, password);
        if (!validation.isValid) {
            setError(validation.errors.email || validation.errors.password);
            setLoading(false);
            return;
        }

        try {
            await registerUser(email, password);
            navigate(ROUTES.LOGIN);
        } catch(err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return(
        <div className={styles.wrapper}>
            <form onSubmit={handleSubmit} className={styles.form}>
                <h2>Регистрация</h2>

                <input
                    className={styles.input}
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <div className={styles.passwordContainer}>
                    <input
                        className={styles.input}
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Пароль"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                        type="button"
                        className={styles.togglePassword}
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
                    >
                        {showPassword ? '👁️' : '👁️‍🗨️'}
                    </button>
                </div>

                {error && <p className={styles.error}>{error}</p>}

                <button type="submit" disabled={loading} className={styles.button}>
                    {loading ? 'Загрузка...' : 'Зарегистрироваться'}
                </button>

                <Link to={ROUTES.LOGIN} className={styles.link}>Уже есть аккаунт? Войти</Link>
            </form>
        </div>
    )
}

export default Register;