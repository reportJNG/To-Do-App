'use client'
import Creating from '@/Mini-Conmponents/Creating';
import Search from '@/Mini-Conmponents/Search';
import styles from './Work.module.css'
import { useState } from 'react';
import {FiEdit, FiDelete} from 'react-icons/fi'
import Failed from '@/Mini-Conmponents/Failedms';
import Succsessms from '@/Mini-Conmponents/Succsessms';
import Delete from '@/Mini-Conmponents/Delete';
import Edit from '@/Mini-Conmponents/Edit';
export default function Work(){
    const [created,setCreated]=useState(false);
    const [cancled,setCancled]=useState(false);
    const [creatingpros,setCreatingpros]=useState(false);
    const categories = ['A', 'B', 'C'];
    const [searched,setSearched]=useState('');
    const [title, setTitle] = useState('');
    const [text, setText] = useState('');
    const [category, setCategory] = useState('');
    const [all, setAll] = useState([]);
    const [showsucc,setShowsucc]=useState(false);
    const [showf,setShowf]=useState(false);
    const [deleting,setdeleting]=useState(false);
    const [editing,setEditing]=useState(false);
    const [finishedit,setFinishedit]=useState(false);
    const [falseinsert,setFalseinsert]=useState(false);
    var c=0;
    var e=0;
    const save=()=>{
        if(text==='' || title==='' ||category===''){
            setFalseinsert(true);
            setCreatingpros(false);
             setTitle('');
        setCategory('');
        setText('');
            setTimeout(()=>{
                    setFalseinsert(false);
            },3000)
            return null
        }
        setCreated(true);
        setCreatingpros(false);
        setAll(prev=>[...prev ,{t:title,x:text,c:category}]);
        setShowsucc(true);
        setTimeout(()=>{
            setShowsucc(false);
        },3000)
        setTitle('');
        setCategory('');
        setText('');
        
    }
    const unsave=()=>{
        setCancled(true);
        setCreatingpros(false);
        setEditing(false);
    }
    const del=(temp)=>{
        setdeleting(true);
        c=temp;
        }
        const confirmed=()=>{
                    setAll(prev => prev.filter((_,i)=>i!==c))
                    setdeleting(false);
                    setShowf(true);
                    setTimeout(() => {
                        setShowf(false)
                    }, 3000);

        }
        const edits=(i)=>{
            e=i;
            setEditing(true);
        }
        const commit=()=>{
                if(text==='' || title==='' ||category===''){
            setFalseinsert(true);
            setEditing(false);
             setTitle('');
            setCategory('');
             setText('');
            setTimeout(()=>{
                    setFalseinsert(false);
            },3000)
            return null
        }
        setAll(prev => prev.map((val, i) => 
  i === e ? { t: title, x: text, c: category } : val
));        
setEditing(false);
setFinishedit(true);

setTimeout(()=>{
setFinishedit(false);
},3000)
  setTitle('');
        setCategory('');
        setText('');
}
    return(
        <div className={styles.container}>

            <div className={styles.title}>Feel Free To Do What You Want</div>
            <button className={styles.button} onClick={()=>setCreatingpros(true)}>Create</button>
            <div className={styles.search}><Search values={categories} setSearched={setSearched} /></div>
            <div className={styles.allcreated}>
  {all.map((val, i) => (
            searched ===val.c ? 
          <div key={i} className={styles.item}>
            <strong><h4>Title :</h4>{val.t}</strong><h4>To Do :</h4>{val.x} <h4>Category :</h4>[{val.c}] <button onClick={()=>edits(i)}><FiEdit/></button> <button onClick={()=>del(i)}><FiDelete/> </button>
          </div>: ''
        ))}            </div>
        

        {creatingpros && < Creating setCreated={save} setCancled={unsave} categories={categories} setCategory={setCategory} setText={setText} setTitle={setTitle} title={title} category={category} text={text}/>}
        {showsucc && <Succsessms txt={'ADDED Succsesfully'}/>}
        {showf&& <Failed txt={'Deleted Succsesfully'}/>}
        {deleting && <Delete erase={confirmed} cancle={()=>setdeleting(false)}/>}
        {editing && < Edit setCreated={commit} setCancled={unsave} categories={categories} setCategory={setCategory} setText={setText} setTitle={setTitle} category={category} title={title} text={text}/>}
                {finishedit&& <Succsessms txt={'Edited Succsesfully'}/>}
{falseinsert&& <Failed txt={'Empty slots'}/>}
        </div>
        
    )
}