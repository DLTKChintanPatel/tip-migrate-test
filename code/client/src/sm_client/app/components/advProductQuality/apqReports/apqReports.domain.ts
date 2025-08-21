import { Injectable } from "@angular/core";
import { DomainInterface } from "../../../interfaces/domain.interface";

@Injectable({
    providedIn: 'root',
})

export class ApqReportsDomain implements DomainInterface {
    businessUnit: string;
    supplierRestrictionObj: any;
    activeApqTypes: string[];
    allApqTypes: string[];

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