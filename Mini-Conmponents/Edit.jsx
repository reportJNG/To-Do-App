import { useState } from 'react';
import styles from './Edit.module.css';
import {FiX} from 'react-icons/fi'
 
export default function Edit({setCreated,setCancled,categories,setTitle,setText,setCategory,text,category,title}){


    const [tc,setTc]=useState('');
  
    return(
        <div className={styles.container}>
    <FiX className={styles.cancle} onClick={setCancled}/>
      <form className={styles.form}>
        <input
          type="text"
          id="title"
            className={styles.input}

          required
          maxLength={15}
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          id="to-do"
          required
            className={styles.input}

          maxLength={30}
          placeholder="To-Do"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className={styles.category}>
          <p>Select Category:</p>
          {categories.map((val, i) => (
            <label key={i} className={styles.radioLabel}>
              <input
                type="radio"
                      className={styles.radio}

                name="category"
                value={val}
                checked={category === val}
                onChange={(e) => setCategory(e.target.value)}
              />
              {val}
            </label>
          ))}
        </div>

       <button type="button" className={styles.btn} onClick={setCreated}>
  Save Changes
</button>
<button type="button" className={styles.btn} onClick={setCancled}>
  Cancel
</button>
      </form>
      
    </div>
    )
}