import Button from "../Button/Button";
import s from './Rassylks.module.css'
export default function Rassylks(){
    return (
        <section className={s.rassylks}>
            <h1 className={s.title}>ПОДПИСКА НА РАССЫЛКУ</h1>
           <input type="email" placeholder="Email" />
           <input type="text" placeholder="Имя" />
          <button>ПОДПИСАТЬСЯ</button>
        </section>
    )
}