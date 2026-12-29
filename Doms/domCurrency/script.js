async function convertcurrency(){

    let from = document.querySelector("#from").value

    let to = document.querySelector("#to").value

    let amount = document.querySelector("#amount").value

    let url = `https://api.restcountries.com/currencies/v1/convert?from=${from}&to=${to}&amount=${amount}`

    let headers = {"Authorization":"Bearer rc_live_53dda08154104ba0b1010a0c9bea9be8"}

    let response = await fetch(url,{headers})

    let data = await response.json()

    console.log(data);
    
}