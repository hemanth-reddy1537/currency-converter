const BASE_URL ="https://api.frankfurter.app/latest?amount=1&from="
let btn=document.querySelector("form button");
const fromCurr=document.querySelector(".form select");
const toCurr=document.querySelector(".To select");
const msg=document.querySelector(".msg");
let arrow=document.querySelector(".arrow");
const countryList={
    AUD: "AU", // Australia
  BGN: "BG", // Bulgaria
  BRL: "BR", // Brazil
  CAD: "CA", // Canada
  CHF: "CH", // Switzerland
  CNY: "CN", // China
  CZK: "CZ", // Czech Republic
  DKK: "DK", // Denmark
  EUR: "EU", // European Union
  GBP: "GB", // United Kingdom
  HKD: "HK", // Hong Kong
  HUF: "HU", // Hungary
  IDR: "ID", // Indonesia
  ILS: "IL", // Israel
  INR: "IN", // India
  ISK: "IS", // Iceland
  JPY: "JP", // Japan
  KRW: "KR", // South Korea
  MXN: "MX", // Mexico
  MYR: "MY", // Malaysia
  NOK: "NO", // Norway
  NZD: "NZ", // New Zealand
  PHP: "PH", // Philippines
  PLN: "PL", // Poland
  RON: "RO", // Romania
  SEK: "SE", // Sweden
  SGD: "SG", // Singapore
  THB: "TH", // Thailand
  TRY: "TR", // Turkey
  USD: "US", // United States
  ZAR: "ZA"  // South Africa
}
arrow.addEventListener("click",()=>{
    let a= fromCurr.value;
    fromCurr.value=toCurr.value;
    toCurr.value=a;
    updateFlag(fromCurr);
    updateFlag(toCurr);
    updateExchangeRate();
})
let dropdown=document.querySelectorAll(".drop-down select");

for (let select of dropdown){
    for(currCode in countryList){
    let newOption=document.createElement("option");
    newOption.innerText=currCode;
    newOption.value=currCode;
    if(select.name=="from" && currCode=="USD"){
        newOption.selected="selected"
    }
    else if(select.name=="to" && currCode=="INR"){
        newOption.selected="selected";
    }
    select.append(newOption);

    };
    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
    })
}

let updateFlag=(element)=>{
    let currCode=element.value;
    let countryCode=countryList[currCode];
    let imgUrl=`https://flagsapi.com/${countryCode}/flat/64.png`;
    let img=element.parentElement.querySelector("img");
    img.src=imgUrl;
}
let getApi=async (url,amountVal)=>{
    try{
        spinner.style.display="block";
        msg.innerText="";
        let response=await fetch(url);
        if(!response.ok){
            throw new Error ("Api error",response.status);
        }
        let data=await response.json();
        let rates=data.rates;
        let rate=rates[[toCurr.value.toUpperCase()]];
        if(!rate){
            throw new Error("Invalud currency conversions");
        }
        let finalAmt=rate*amountVal;
        console.log("amout value is after",finalAmt)
        msg.innerText=`${amountVal} ${fromCurr.value} = ${finalAmt.toFixed(2)}${toCurr.value}`;
    }
    catch(error){
        console.log("Error fetching",error);
    }
    finally{
        spinner.style.display="none";
    }

}
const updateExchangeRate=()=>{
    let amount=document.querySelector("form input");
    let amountVal=amount.value;
    console.log("amout value is ",amountVal)
    if(amountVal =="" || amountVal < 1){
        amtVal= 1;
        amount.value = "1";
    }
    console.log(fromCurr.value,toCurr.value)
    let url=`${BASE_URL}${fromCurr.value.toLowerCase()}&to=${toCurr.value.toLowerCase()}`
    getApi(url,amountVal);
    console.log(url);
    
}

let amount=document.querySelector("form input");
let spinner=document.createElement("div");
spinner.innerText="Loading...";
spinner.style.display="none";
spinner.style.color="blue";
msg.insertAdjacentElement("afterend",spinner);
amount.addEventListener("keydown",(evt)=>{
    if(evt.key == "Enter"){
        updateExchangeRate()
    }
    
})
btn.addEventListener("click",(evt)=>{
    evt.preventDefault();
    updateExchangeRate();
    
});



// window.addEventListener("load",()=>{
//     updateExchangeRate();
// })