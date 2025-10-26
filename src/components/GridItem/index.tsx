import { Level } from "../../helpers/imc"
import styles from "../GridItem/GridItem.module.css";
import upImage from "../../assets/images/up.png";
import downImage from "../../assets/images/down.png";

type Props={
    item: Level
}
/*Outra forma de fazer na div gridicon 
    <img src={ item.icon === 'up' ? upImage : downImage} alt="" width="30"/>
*/
export function GridItem ( {item}: Props ){
    return(
        <div className={styles.main} style={{backgroundColor: item.color}}>
            <div className={styles.gridIcon}>
                {item.icon === 'up' && <img src={upImage} alt="" width="30"/>}
                {item.icon === 'down' && <img src={downImage} alt="" width="30"/>}
            </div>
            <div className={styles.gridTitle}>
                {item.title}
            </div>
            {item.yourImc && 
                <div className={styles.YourImc}>Seu IMC é de {item.yourImc} kg/m²</div>
            }
            <div className={styles.gridInfo}>
                <>
                    Imc está entre <strong>{item.imc[0]}</strong> e <strong>{item.imc[1]}</strong>
                </>
            </div>
        </div>
    )
}