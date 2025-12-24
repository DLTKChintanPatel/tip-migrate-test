export function listNullOrEmpty(list: any[]): boolean {
    return list == null || list.length == 0;
}

export function isValueInList(cType: any, filters: any[]): boolean {
    return !listNullOrEmpty(filters) && filters.find(f => f === cType) != null;
}

export function isSubset<T>(A: T[], B: T[]): boolean {
    const BSet = new Set(B); // Convert B to a Set for O(1) lookups
    return A.every(item => BSet.has(item));
  }