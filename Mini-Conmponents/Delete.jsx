import styles from './delete.module.css'

export default function Delete({erase,cancle}){

    return(
            <div className={styles.container}>
                <h2 className={styles.txt}> Are You Sure To Delete</h2>
                <button className={styles.btnyes} onClick={erase}>Yes</button>
                <button className={styles.btnno} onClick={cancle}>No</button>
            </div>
    )
}