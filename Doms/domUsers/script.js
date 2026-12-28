// var users=[
//     {id:100,name:"vipin",title:"ui",loaction:"tcr",salary:567890},
//     {id:100,name:"jipin",title:"ui/ux",loaction:"tcr",salary:567890},
//     {id:100,name:"cipin",title:"backend",loaction:"tcr",salary:567890},
//     {id:100,name:"dipin",title:"devops",loaction:"tcr",salary:567890},
//     {id:100,name:"vijay",title:"devops",loaction:"tcr",salary:567890},
//     {id:100,name:"shyam",title:"ai",loaction:"tcr",salary:567890},
//     {id:100,name:"tom",title:"ai",loaction:"tcr",salary:567890},
//     {id:100,name:"tom",title:"ai",loaction:"tcr",salary:567890},
//     {id:100,name:"tom",title:"ai",loaction:"tcr",salary:567890},
// ] 

fetch("https://jsonplaceholder.typicode.com/users").then(res=>res.json()).then(data=>populateusers(data))

function populateusers(users){

    let htmldata = ``
    
    for(let user of users){

        htmldata += `
        
       <div class="col-4 ">

                <div class="card" style="width: 18rem;">
                    <div class="card-header">
                        ${user.name}
                    </div>
                    <ul class="list-group list-group-flush">
                        <li class="list-group-item">${user.email}</li>
                        <li class="list-group-item">${user.phone}</li>
                        <li class="list-group-item">${user.website}</li>
                    </ul>
                </div>

            </div>

        `
    }

    document.querySelector("#root").innerHTML=htmldata
}

