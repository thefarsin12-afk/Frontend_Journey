// print 1800 to 2027 leap year 

year = 1800

while(year<=2027){

    if (year % 400 == 0 && year % 100 == 0 || year % 100 != 0 && year % 4 ==0){
        
        console.log(year);
    }
    year ++;
}