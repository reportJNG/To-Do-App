'use client'
import styles from './About.module.css'
import { useRouter } from 'next/navigation';
import { FiInstagram , FiGithub   } from 'react-icons/fi';
export default function About(){
const Router = useRouter();
    return(
       <div className={styles.container} id='about'>
  <p className={styles.txt}>TO-Do App By Hamza Dev</p>

  <div className={styles.socials}>
    <button><FiInstagram onClick={()=>window.open('https://www.instagram.com/re_hamza_0/')}/></button>
    <button><FiGithub  onClick={()=>window.open('https://github.com/reportJNG')}/></button>
  </div>


</div>
    )
}