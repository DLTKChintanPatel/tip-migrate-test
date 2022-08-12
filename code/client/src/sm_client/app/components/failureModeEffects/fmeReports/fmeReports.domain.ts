// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { TempEmptyModel } from '../../../common/dataservice/domain/tempEmptyModel.model';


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
