// import styles from './Habilidades.module.css';



// function Habilidades({titulo, descricao}){
//     return(
//         <div>
//             <h2 className={styles.habilidades}>Habilidades</h2>
//             <section className={styles.card}>

//                 <h3>{titulo}</h3>
//                 <p>HTML - 85%</p>
//                 <p>CSS - 90%</p>
//                 <p>C# - 75%</p>
//                 <p>{descricao}</p>

//                 <div className={styles.card_footer}>
//                     <div className={styles.card_icones}>
                      

//                     </div>
//                 </div>

//             </section>
//         </div>
        
//     )
// }

// export default Habilidades

import styles from './Habilidades.module.css';
import { FaHtml5, FaCss3Alt, FaReact, FaDatabase } from "react-icons/fa";
 
function Habilidades(){
    return(
        <>
           
            <h1 id='habilidades' className={styles.habilidades}>Habilidades</h1>
            <section className={styles.habilidadescontainer}>
                <h2>habilidades</h2>
                    <div className={styles.habilidadesitens}>
                        <div className={styles.habilidadesitem}>
                            <FaHtml5 />
                            <span>HTML - 85%</span>
                        </div>
                        <div className={styles.habilidadesitem}>
                            <FaCss3Alt />
                            <span>CSS - 90%</span>
                        </div>
                        <div className={styles.habilidadesitem}>
                            <FaReact />
                            <span>REACT - 70%</span>
                        </div>
                        <div className={styles.habilidadesitem}>
                            <FaDatabase />
                            <span>DATABASE - 60%</span>
                        </div>
                    </div>
            </section>
        </>
    )
}
 
export default Habilidades