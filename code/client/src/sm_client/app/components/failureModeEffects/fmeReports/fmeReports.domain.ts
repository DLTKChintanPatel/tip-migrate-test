'use strict';

import { Injectable } from '@angular/core';
import { DomainInterface } from "../../../interfaces/domain.interface";

@Injectable({
  providedIn: 'root',
})
export class FmeReportsDomain implements DomainInterface {
    businessUnit: string;
    supplierRestrictionObj: any;
    activeFmeTypes: string[];
    allFmeTypes: string[];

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
