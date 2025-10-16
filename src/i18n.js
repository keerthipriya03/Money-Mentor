import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        title: "Smart Finance",
        interestCalculator: "Interest Calculator",
        emiCalculator: "EMI Calculator",
        sentence: "Calculator Section",
        principal: "Enter the Loan Amount: (₹)",
        rate: "Rate of Interest (%)",
        time: "Time (Years)",
        calculate: "Calculate",
        reset: "Reset",
        simpleInterest: "Simple Interest",
        totalAmount: "Total Amount",
        history: "History",
        emi: "EMI",
        interest: "Interest",
        emiCalc1: "Your Monthly EMI:",
        emiCalc2: "Total Payment (Principal + Interest):"
      },
    },
    hi: {
      translation: {
        title: "स्मार्ट फाइनेंस",
        interestCalculator: "ब्याज कैलकुलेटर",
        emiCalculator: "ईएमआई कैलकुलेटर",
        sentence: "कैलकुलेटर सेक्शन",
        principal: "ऋण राशि दर्ज करें: (₹)",
        rate: "ब्याज दर (%)",
        time: "समय (वर्षों में)",
        calculate: "गणना करें",
        reset: "रीसेट करें",
        simpleInterest: "सरल ब्याज",
        totalAmount: "कुल राशि",
        history: "इतिहास",
        emi: "ईएमआई",
        interest: "ब्याज",
        emiCalc1: "आपकी मासिक ईएमआई:",
        emiCalc2: "कुल भुगतान (मूलधन + ब्याज):"
      },
    },
    te: {
      translation: {
        title: "స్మార్ట్ ఫైనాన్స్",
        interestCalculator: "వడ్డీ కాలిక్యులేటర్",
        emiCalculator: "EMI కాలిక్యులేటర్",
        sentence: "క్యాల్క్యులేటర్ సెక్షన్",
        principal: "ఋణ మొత్తం నమోదు చేయండి: (₹)",
        rate: "వడ్డీ రేటు (%)",
        time: "సమయం (సంవత్సరాలు)",
        calculate: "కల్క్యులేట్ చేయి",
        reset: "రీసెట్ చేయి",
        simpleInterest: "సింపుల్ ఇంటరెస్ట్",
        totalAmount: "మొత్తం మొత్తం",
        history: "చరిత్ర",
        emi: "ఈఎంఐ",
        interest: "వడ్డీ",
        emiCalc1: "మీ నెలవారీ ఈఎంఐ:",
        emiCalc2: "మొత్తం చెల్లింపు (ప్రిన్సిపల్ + వడ్డీ):"
      },
    },
  },
  lng: "en",          // default language
  fallbackLng: "en",  // fallback if translation missing
  interpolation: { escapeValue: false },
});

export default i18n;
