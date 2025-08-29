import { useEffect, useState } from "react";
import Card from "../../componentes/Card";
import styles from './Projetos.module.css'
 
export default function Projetos(){
    const [repositorios, setRepositorios] = useState([])
 
    useEffect(()=> {
        const buscaRepositorio = async() => {
            const resposta = ( await fetch('https://api.github.com/users/an4laur4/repos'));
            const dados = await resposta.json();
            setRepositorios(dados)
        }
        buscaRepositorio()
    }, [])
   
 
    return(
 
       <section className={styles.projeto}>
            <h1 id="projetos" className={styles.projetoh1}>Projetos</h1>
           
               {
                    repositorios.length > 0 ? (
                        <section className={styles.lista}>
                            {
                                repositorios.map((repos) => (
                                    <Card
                                        key={repos.id}
                                        titulo={repos.name}
                                        descricao={repos.description}
                                        url={repos.html_url}
                                    />
                                ))
                            }
                        </section>
                    ) : (
                        <p>Carregando Repositórios...</p>
                    )
               }
           
        </section>
    )
}
 