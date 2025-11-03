import styles from './Home.module.css';
import Topbar from '@/Mini-Conmponents/Topbar';
import About from '@/Mini-Conmponents/About';
export default function Home(){
    

    return(

        <div className={styles.container}>
        <Topbar/>

        <div className={styles.landpage} id='home'>
  <h2 className={styles.title}>Welcome to Your Free To-Do App!</h2>  

  <p>Organize your tasks with ease.</p>
  <p>Add new items quickly.</p>
  <p>Edit existing tasks effortlessly.</p>
  <p>Delete tasks you no longer need.</p>
  <p>Categorize tasks to stay on top of your priorities.</p>
</div>

        <About id='about'/>    
        </div>
    )
}