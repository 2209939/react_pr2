import s from './Card.module.css'
export default function Card({ name, img }) {
    return (
        <div className={s.card}>
            <div className={s.img}>
                <img src={img} alt="#" />
            </div>
            <h4 className={s.title}>{name}</h4>
            <button className={s.btn3}>Подробнее</button>
        </div>
    )
}