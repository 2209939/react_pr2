import Button from '../Button/Button'
import s from './Banner.module.css'
export default function Banner() {
    return (
        <section className={s.banner}>
            <h1 className={s.title}></h1>
            <Button/>
        </section>
    )


}