import { Injectable } from "@angular/core";
import { DomainInterface } from "../../../interfaces/domain.interface";

@Injectable({
    providedIn: 'root',
})
export class SupplierRecoveryDomain implements DomainInterface{
    businessUnit: any;

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear() {
    }

}