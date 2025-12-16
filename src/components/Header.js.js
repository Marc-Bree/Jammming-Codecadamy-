import '../styles/Header.css';
import Jammming from '../static/images/JammmingTrans.png';

export default function Header() {
    return (
        <div className="header">
            <div className="headerContent">
                <div className="headerIcon">
                    <img src={Jammming} alt="Jammming Logo" className="logo" />
                </div>
            </div>
        </div>
    )
}