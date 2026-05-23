export const formatPrice = (value: number) : string | undefined => {
    if(value >= 10000000 ) {
        const cr = ( value / 10000000 ).toFixed(1).replace(/\.0$/, "");
        return `₹${cr}Cr`
    }

    if(value >= 100000 ) {
        const lack = ( value / 100000 ).toFixed(1).replace(/\.0$/, "");
        return `₹${lack}L`
    }
    return `₹${value.toLocaleString()}`
}