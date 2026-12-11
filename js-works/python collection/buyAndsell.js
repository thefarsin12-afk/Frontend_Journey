var prices = [2,1,4,5,8]

var max_price = 0

for (let i=0;prices.length-1;i++){

    for(let j=i+1;j<prices.length;j++){

        let profit = prices[i]-prices[j]

        if (profit > max_price){

            max_price = profit
        }
        
    }
}
console.log(max_price);

