var users=[
    {id:100,name:"vipin",title:"ui",loaction:"tcr",salary:567890},
    {id:100,name:"jipin",title:"ui/ux",loaction:"tcr",salary:567890},
    {id:100,name:"cipin",title:"backend",loaction:"tcr",salary:567890},
    {id:100,name:"dipin",title:"devops",loaction:"tcr",salary:567890},
    {id:100,name:"vijay",title:"devops",loaction:"tcr",salary:567890},
    {id:100,name:"shyam",title:"ai",loaction:"tcr",salary:567890},
    {id:100,name:"tom",title:"ai",loaction:"tcr",salary:567890},
    {id:100,name:"tom",title:"ai",loaction:"tcr",salary:567890},
    {id:100,name:"tom",title:"ai",loaction:"tcr",salary:567890},
] 

function populateusers(){

    let htmldata = ``
    
    for(let user of users){

        htmldata += `
        
       <div class="col-4 p-3">

                <div class="card" style="width: 18rem;">
                    <div class="card-header">
                        ${user.name}
                    </div>
                    <ul class="list-group list-group-flush">
                        <li class="list-group-item">${user.title}</li>
                        <li class="list-group-item">${user.loaction}</li>
                        <li class="list-group-item">${user.salary}</li>
                    </ul>
                </div>

            </div>

        `
    }

    document.querySelector("#root").innerHTML=htmldata
}

populateusers()