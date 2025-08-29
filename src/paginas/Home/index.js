import styles from './Home.module.css';
import minhaFoto from '../../assets/minhaFoto.png';
import SobreMim from '../../componentes/SobreMim';
import Contato from '../../componentes/Contato';
import Projetos from '../../componentes/Projetos';
import Habilidades from '../../componentes/Habilidades';

function Home(){
    return(
        <div>
            <div className={styles.imagens}>
                <img className={styles.minhaFoto} src={minhaFoto} alt='Foto'/>
                <h1 className={styles.h1Primeiro}>meu nome é</h1>
                 <h1 className={styles.h1Segundo}>Ana Laura Silveira</h1>
            </div>
            <SobreMim/>
            <Projetos/>
            <Contato/>
            <Habilidades/>
            
                
        </div>
    )
}
export default Home




    