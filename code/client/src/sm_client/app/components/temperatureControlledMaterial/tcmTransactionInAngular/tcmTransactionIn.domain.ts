import { Injectable } from "@angular/core";
import { SupplierRestrictionObj } from "src/sm_client/app/types/tipBasicTypes";

@Injectable({
    providedIn: 'root'
})
export class TcmTransactionInDomain implements DomainInterface {
    gridSettings(gridSettings: any, arg1: {}) {
        throw new Error('Method not implemented.');
    }
    userData: any;
    supplierRestrictionObj: SupplierRestrictionObj;
    supplierRestricted: boolean;
    mapSource: any;
    gtLocationList: any;

    constructor() { };

    onBusinessUnitUpdated(userData: any) {
        this.setUserData(userData);
    }

    setUserData(userData: any) {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit != userData.businessUnit);
    }

    clear() {
    }
}