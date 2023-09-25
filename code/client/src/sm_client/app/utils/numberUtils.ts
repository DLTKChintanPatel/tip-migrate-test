export function convertToNonnegativeInteger(value) {
    let isNegativeInteger: boolean = /^-\d+$/.test(value);
    if(isNegativeInteger) {
        return Math.abs(Number(value));
    }
    return value;
}