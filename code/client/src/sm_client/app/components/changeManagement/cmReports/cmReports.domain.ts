import { Injectable } from "@angular/core";
import { DomainInterface } from "../../../interfaces/domain.interface";

@Injectable({
    providedIn: 'root',
})

export class CmReportsDomain implements DomainInterface {
    businessUnit: string,
    supplierRestrictionObj: any,
    activeCmTypes: string[],
    allCmTypes: string[];

    constructor () {
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {}
}