export function convertToNonnegativeInteger(value) {
    let isNegativeInteger: boolean = /^-\d+$/.test(value);
    if(isNegativeInteger) {
        return Math.abs(Number(value));
    }
    return value;
}

export function removeTrailingZeros(number: number, fractionDigits: number) {
    if(typeof number === 'number') {
        return parseFloat(number.toFixed(fractionDigits));
    }
    return number;
}

export const positiveIntegerValidation = {
    max: 9999999999,
    min: 1,
    format: "#",
    onKeyDown: (args) => {
        if (args.event.key === '-') {
            args.event.preventDefault();
        }
    }
};

export function formatNumberValue(formatType: string, maxFractionDigits: number) {
    return {
            type: formatType,
            precision: maxFractionDigits
        };
}

export function isValidNumber(field: any): boolean {
    return field === 0 || !!field;
}