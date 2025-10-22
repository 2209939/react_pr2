import { products } from '../../data'
import Card from './Card/Card'
import s from './Catalog.module.css'
import img from '../../../public/sort.png'


export default function Catalog() {
    return (
        <div className={s.catalog}>
            <div className="container">
                <div className={s.catalog_inner}>
                    <h2 className={s.title}>Каталог</h2>
                    <div className={s.sort_filter}>
                        <div className={s.search}>
                            <input type="text" placeholder='Поиск' />
                        </div>
                        <div className={s.filter}>
                            <p className={s.filt}>Капучино</p>
                        </div>
                        <div className={s.filter}>
                            <p className={s.filt}>Латте</p>
                        </div>
                        <div className={s.filter}>
                            <p className={s.filt}>Раф</p>
                        </div>
                        <div className={s.filter}>
                            <p className={s.filt}>Зерновое кофе</p>
                        </div>
                        <p className={s.price}>Цена:</p>
                    </div>
                    <div className={s.row}>
                        {
                            products.map(product => {
                                return (
                                    <Card key={product.id} {...product} />
                                )
                            })
                        }
                    </div>
                </div>
            <p className={s.pereti}>Перейти в каталог</p>
            </div>
        </div>
    )
}