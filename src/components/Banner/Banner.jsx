import Button from '../Button/Button'
import s from './Banner.module.css'

export default function Banner() {
    return (
        <section className={s.banner}>
            <div className="container">
                <div className={s.content}>
                    <h1 className={s.title}>НАСТОЯЩИЙ ВКУС ОТ ПЕРВОГО ЗЕРНЫШКА</h1>
                    <p className={s.subtitle}>
                        Отборные сорта из лучших плантаций мира,
                        <br />Которые мы доставляем прямиком к вам в чашку.
                    </p>
                    <Button text="В Каталог →" />
                </div>
            </div>
        </section>
    )
}