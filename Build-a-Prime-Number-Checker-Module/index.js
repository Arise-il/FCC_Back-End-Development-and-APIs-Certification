function isPrime(nbr){
    if (nbr === 1)
        return false;
    for(let i = 2; i <= nbr; i++){
        if (i === nbr)
            continue;
        if (nbr % i === 0)
            return false;
    }
    return true;
}

module.exports = {
    isPrime
};