export function isNullOrEmpty(field: any) {
    return (field == null || field == '' || (field == 0 && typeof field !== "string"));
}

export function isNullOrEmptyString(field: any) {
    return field == null || field == "";
}

export function objectIsEmpty(obj: any) {
    return (!obj || Object.keys(obj).length <= 0);
}

export function isNullOrEmptyZeroAsNotNull(field: any) {
    return field == undefined || field == null || field === "";
}

 export function isNullOrUndefined(field) {
    return (field == null || field == undefined);
}

export function isObjectNullOrEmpty(obj: any) {
    return objectIsEmpty(obj) || obj == null
}