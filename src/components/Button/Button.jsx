import s from './Button.module.css'


export default function Button({text = "ПЕРЕЙТИ В КАТАЛОГ"}){
    return(
         <button className={s.btn}>{text}</button>
      
    )
}
