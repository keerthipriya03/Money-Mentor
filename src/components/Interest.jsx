import React from 'react'
import './styles.css'
import { useTranslation } from "react-i18next"

function Interest() {

  const { t } = useTranslation();
  const [principal, setPrincipal] = React.useState("");
  const [rate, setRate] = React.useState("");
  const [time, setTime] = React.useState("");
  const [interest, setInterest] = React.useState(null);

  const handleCalculate = () => {
    if (principal && rate && time) {
      const result = (principal * rate * time) / 100;
      setInterest(result.toFixed(2));
    } else {
      alert("Please fill all fields");
    }
  };

  const handleReset = () => {
    setPrincipal("");
    setRate("");
    setTime("");
    setInterest(null);
  };

  return (
    <div className='center-card'>
    <div className="card" style={{ width: '18rem', padding: '1rem' }}>
  <div className="card-body">
    <h5 className="card-title">{t("interestCalculator")}</h5>
    <h6 className="card-subtitle mb-2 text-muted">{t('interest')} {t('sentence')}</h6>

    <p className="card-text">
      <label>{t('principal')}</label><br />
      <input type="number" className="form-control mb-2" placeholder="Principal Amount" value={principal} onChange={(e) => setPrincipal(e.target.value)} />

      <label>{t('rate')}</label><br />
      <input type="number" className="form-control mb-2" placeholder="Enter Interest" value={rate} onChange={(e) => setRate(e.target.value)} />

      <label>{t('time')}</label><br />
      <input type="number" className="form-control mb-3" placeholder="Enter Time" value={time} onChange={(e) => setTime(e.target.value)} />
    </p>

    <div className="d-flex justify-content-between mb-3">
      <button className="btn btn-primary" onClick={handleCalculate}>
        {t('calculate')} {t('interest')}
      </button>
      <button className="btn btn-secondary" onClick={handleReset}>
        {t('reset')}
      </button>
    </div>

    {interest !== null && (
      <div className="calc-result">
        <h6 className="card-subtitle mb-2 text-success">{t('simpleInterest')} ₹{interest}</h6>
        <p className="card-text">{t('totalAmount')} ₹{(parseFloat(principal) + parseFloat(interest)).toFixed(2)}</p>
      </div>
    )}
  </div>
</div>
</div>
    // <div>
    //   <h1>{t("interestCalculator")}</h1>
    //   <p>{t("interest")} {t('sentence')}</p>
    //   {t('principal')} <input type="number" placeholder="Principal Amount" value={principal} onChange={(e)=> setPrincipal(e.target.value)} /><br />
    //   <label>{t('rate')} </label> <input type="float" placeholder="Enter Interest" value={rate} onChange={(e)=> setRate(e.target.value)} /><br />
    //   <label>{t('time')} </label> <input type="number" placeholder="Enter Time" value={time} onChange={(e)=> setTime(e.target.value)} /><br />
    //   <div className="calc-buttons">
    //     <button onClick={handleCalculate}>{t('calculate')} {t('interest')}</button>
    //     <button onClick={handleReset}>{t('reset')}</button>
    //   </div>
    //   {interest !== null && (
    //     <div className="calc-result">
    //       <h3>{t('simpleInterest')} ₹{interest}</h3>
    //       <p>{t('totalAmount')} ₹{(parseFloat(principal) + parseFloat(interest)).toFixed(2)}</p>
    //     </div>
    //   )}

    // </div>
  )
}

export default Interest
