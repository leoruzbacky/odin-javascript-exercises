const sumAll = function(a,b) {
    let result = 0;
        if (a < 0 || b < 0 || typeof a !== 'number' || 
            typeof b !== 'number' || a % 1 != 0 || b % 1 != 0){
            return 'ERROR'
        }

        else if (a < b){
            for (i=a; i<=b; i++){
                result = result + i;
            }
        }

        else if (b < a){
            for (i=b; i<=a; i++){
                result = result + i;
            }
        }
        return result
    
};

// Do not edit below this line
module.exports = sumAll;
