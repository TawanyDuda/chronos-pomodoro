import styles from './Heading.module.css';

type HeadingProps = {
    children: React.ReactNode; //qualquer coisa que o react consiga renderizar como children
};

export function Heading({children}: HeadingProps ) {
    return <h1 className={styles.heading}>{children}</h1>;
}