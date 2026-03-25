import styles from './Input.module.css';

const Input = ({ 
    type = 'text', 
    placeholder, 
    value, 
    onChange, 
    name,
    error,
    className,
    ...props 
}) => {
    return (
        <div className={styles.inputWrapper}>
            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                name={name}
                className={`${styles.input} ${error ? styles.error : ''} ${className || ''}`}
                {...props}
            />
            {error && <span className={styles.errorText}>{error}</span>}
        </div>
    );
};

export default Input;
