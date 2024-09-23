export function listNullOrEmpty(list: any[]) {
    return list == null || list.length == 0;
}

export function isValueInList(cType: any, filters: any[]): boolean {
    return !listNullOrEmpty(filters) && filters.find(f => f === cType) != null;
}