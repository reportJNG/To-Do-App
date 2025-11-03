import styles from './succsessms.module.css';

export default function Succsessms({txt}){
    return(
        <div className={styles.container}>
                <h4 className={styles.message}>{txt}</h4>
        </div>
    )
}