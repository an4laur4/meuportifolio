import styles from './Contato.module.css';
import { FaPhoneAlt, FaEnvelope, FaInstagram, FaGithub } from "react-icons/fa";
 
function Contato(){
    return(
        <>
           
            <h1 id='contato' className={styles.contato}>Contato</h1>
            <section className={styles.contatocontainer}>
                <h2>Contato</h2>
                    <div className={styles.contatoitens}>
                        <div className={styles.contatoitem}>
                            <FaPhoneAlt />
                            <span>+55 (14) 99139-4404</span>
                        </div>
                        <div className={styles.contatoitem}>
                            <FaEnvelope />
                            <span>ana.l.silveira11@aluno.senai.br</span>
                        </div>
                        <div className={styles.contatoitem}>
                            <FaInstagram />
                            <span>@analaura</span>
                        </div>
                        <div className={styles.contatoitem}>
                            <FaGithub />
                            <span>github.com/an4laur4</span>
                        </div>
                    </div>
            </section>
        </>
    )
}
 
export default Contato