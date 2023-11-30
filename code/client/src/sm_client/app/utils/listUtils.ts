export function listNullOrEmpty(list: any[]) {
    return list == null || list.length == 0;
}

export function isValueInList(cType: string, filters: string[]): boolean {
    return filters.find(f => f === cType) != null;
}