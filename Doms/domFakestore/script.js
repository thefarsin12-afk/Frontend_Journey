// fetch("https://fakestoreapi.com/products").then(res=>res.json()).then(data=>populateproduct(data))

async function getallproductsAPI(){

    let response = await fetch("https://fakestoreapi.com/products")

    let data = await response.json()

    populateproduct(data)

    populatecategory(data)
}

getallproductsAPI()


function populateproduct(products){

    let htmldata = ``

    for(let p of products){

        htmldata+=`

         <div class="col item" data-cat="men">
                <article class="product h-100 d-flex flex-column" data-id="1">
                    <img src="${p.image}"
                        alt="Fjallraven Foldsack backpack">
                    <div class="p-3 d-flex flex-column flex-grow-1">
                        <small class="text-secondary">${p.category}</small>
                        <h2 class="title mt-1">${p.title}</h2>
                        <details class="mb-2">
                            <summary><span class="clamp">${p.description}</span></summary>
                        </details>
                        <div class="mt-auto">
                            <div role="img" aria-label="Rated 3.9 out of 5"><span class="stars"
                                    style="--rate:3.9">${p.rating.rate}</span> <small>(${p.rating.count})Buyers </small></div>
                            <div class="d-flex justify-content-between align-items-center mt-2"><span
                                    class="price">${p.price}</span><a href="#" class="btn btn-buy">Add to cart</a></div>
                        </div>
                    </div>
                </article>
            </div>
        
        `
    }

    document.querySelector("#root").innerHTML=htmldata


}


function populatecategory(products){

    let allcategory = new Set(products.map(c=>c.category))

    let htmldata = ``

    for(let c of allcategory){

        htmldata +=`

            <button onclick="filterproduct(event)" class="btn btn-outline-secondary rounded-pill px-4" value="${c}">${c}</button>
        
        `
    }

    document.querySelector("#category").innerHTML=htmldata
}


function filterproduct(event){

    let category = event.target.value

    let productBycategory = products.filter(p=>p.category==category)

    populateproduct(productBycategory)


}