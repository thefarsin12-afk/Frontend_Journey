async function convertcurrency(){

    let from = document.querySelector("#from").value

    let to = document.querySelector("#to").value

    let amount = document.querySelector("#amount").value

    let url = `https://api.restcountries.com/currencies/v1/convert?from=${from}&to=${to}&amount=${amount}`

    let headers = {"Authorization":"Bearer rc_live_53dda08154104ba0b1010a0c9bea9be8"}

    let response = await fetch(url,{headers})

    let data = await response.json()

    console.log(data.data.objects[0].result);

    let result = data.data.objects[0].result

    document.querySelector("#root").innerHTML=`<h4>${result}</h4>`

}

async function getCurrency(){

    let url = `https://api.restcountries.com/currencies/v1/symbols`

    let headers = {"Authorization":"Bearer rc_live_53dda08154104ba0b1010a0c9bea9be8"}

    let response = await fetch(url,{headers})

    let data = await response.json()

    let currencies = data.data.objects

    populatecurrency(currencies)

}

getCurrency()

function populatecurrency(currencies){

    htmldata = ``

    for (let c of currencies){

        htmldata += `
                <option value="${c.code}">${c.name}</option>

        `
    }

    document.querySelector("#from").innerHTML=htmldata
    
    document.querySelector("#to").innerHTML=htmldata
}