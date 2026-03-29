import styles from './Login.module.css';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../../hooks';
import { loginUser } from '../../../api/auth';
import { validateLoginForm } from '../../../utils/validation';
import { ROUTES } from '../../../utils/constants';

const Login = () => {
    const navigate = useNavigate();
    const {login} = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Validate form
        const validation = validateLoginForm(email, password);
        if (!validation.isValid) {
            setError(validation.errors.email || validation.errors.password);
            setLoading(false);
            return;
        }

        try {
            const data = await loginUser(email, password);
            login(data.token);
            navigate(ROUTES.DASHBOARD);
        } catch(err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return(
        <div className={styles.wrapper}>
            <form onSubmit={handleSubmit} className={styles.form}>
                <h2>Вход</h2>
                <input
                    className={styles.input}
                    type='email'
                    placeholder='Email'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <div className={styles.passwordContainer}>
                    <input
                        className={styles.input}
                        type={showPassword ? 'text' : 'password'}
                        placeholder='Пароль'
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

                <button type="submit" className={styles.button} disabled={loading}>
                    {loading ? 'Загрузка...' : 'Войти'}
                </button>

                <Link to={ROUTES.REGISTER} className={styles.link}>Нет аккаунта? Зарегистрироваться</Link>
            </form>
        </div>
    )
}

export default Login;