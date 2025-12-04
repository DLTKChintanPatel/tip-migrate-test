export interface DomainInterface {
    onBusinessUnitUpdated(userData: any): any
    shouldClear(userData: any): boolean
    clear(): any
}