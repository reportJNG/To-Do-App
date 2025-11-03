import styles from './Search.module.css';

export default function Search({ values, setSearched }) {
  return (
    <div className={styles.container}>
      {values.map((val, i) => (
        <label key={i} className={styles.radioLabel}>
          <input
            type="radio"
            className={styles.radio} // local class
            name="category"
            value={val}
            onClick={()=>setSearched(val)}
          />
          {val}
        </label>
      ))}
    </div>
  );
}
