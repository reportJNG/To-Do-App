'use client'
import styles from './Topbar.module.css';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
export default function Topbar(){
    const router = useRouter();
    const scrollSection =(id)=>{
        router.push(`#${id}`)
    }
    return(
        <div className={styles.container}>
            <div className={styles.logo}><Image src={'/logo.jpg'} width={60} height={90} alt='logo'/></div>
            <div className={styles.buttons}>
                <button onClick={()=>router.push('/')}>Home</button>
                <button onClick={()=>router.push('/Work')}>Work</button>
                <button onClick={()=>scrollSection('about')}>About</button>
            </div>
        </div>
    )
}