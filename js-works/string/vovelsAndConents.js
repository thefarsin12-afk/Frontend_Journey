var word = "States the main point or focus of the paragraph"

const vovels = "aeious"
//count
v_count = 0
c_count = 0

for(let chara of word){

    // if(vovels.includes(chara)){

    //     v_count ++        
    // }

    // else{

    //     c_count ++
        
    // }
    console.log( vovels.includes(chara)?v_count++:c_count++);
    
}

