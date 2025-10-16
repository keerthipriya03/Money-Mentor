import React from 'react'
import './styles.css'
import { useTranslation } from "react-i18next"

function Emi() {

  const { t } = useTranslation();
  const [principal, setPrincipal] = React.useState("");
  const [rate, setRate] = React.useState("");
  const [time, setTime] = React.useState("");
  const [emi, setEmi] = React.useState(null);

  const calculateEMI = () => {
    const r = rate / (12 * 100);
    const n = time * 12;
    const emiValue = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    setEmi(emiValue);
  };

  return (
    <div className='center-card'>
      <div className="card" style={{ width: '18rem', padding: '1rem' }}>
      <div className="card-body">
        <h5 className="card-title">{t("emiCalculator")}</h5>
        <h6 className="card-subtitle mb-2 text-muted">{t('emi')} {t('sentence')}</h6>
        <p className="card-text">
          <label>{t('principal')}</label><br />
          <input type="number" className="form-control mb-2" placeholder="Principal Amount" value={principal} onChange={(e) => setPrincipal(e.target.value)} />

          <label>{t('rate')}</label><br />
          <input type="number" className="form-control mb-2" placeholder="Enter Interest" value={rate} onChange={(e) => setRate(e.target.value)} />

          <label>{t('time')}</label><br />
          <input type="number" className="form-control mb-3" placeholder="Enter Time" value={time} onChange={(e) => setTime(e.target.value)} />
        </p>
        <div className="d-flex justify-content-between mb-3">
          <button className="btn btn-primary" onClick={calculateEMI}>
            {t('calculate')} {t('emi')}
          </button>
          <button className="btn btn-secondary" onClick={() => {setPrincipal(""); setRate(""); setTime(""); setEmi(null);}}>
            {t('reset')}
          </button>
        </div>
        {emi !== null && (
          <div className="calc-result">
            <h6 className="card-subtitle mb-2 text-success">{t('emiCalc1')} ₹{emi.toFixed(2)}</h6>
            <p className="card-text">{t('emiCalc2')} ₹{(emi * time * 12).toFixed(2)}</p>
          </div>
        )}
       {/* {emi && <ResultBox interest={emi.toFixed(2)} total={(emi * time * 12).toFixed(2)} />} */}
    </div>
    </div>
    </div>
  )
}

export default Emi
