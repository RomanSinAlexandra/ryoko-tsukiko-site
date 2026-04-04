import styles from './Button.module.css';

const Button = ({
  children,
  onClick,
  variant = 'primary',
  disabled,
  type = 'button'
}) => {
  return (
    <button
      type={type}
      className={`${styles.button} ${styles[variant]}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;