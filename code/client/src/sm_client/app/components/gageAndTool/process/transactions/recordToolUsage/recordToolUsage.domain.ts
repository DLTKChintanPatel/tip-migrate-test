// LINT_TAG 779276B6571385CDB0352C2076CC8B523DB42F5D4573EBA10947B9E72F72EA2A
'use strict';
import { Injectable } from '@angular/core';
import { DomainInterface } from "../../../../../interfaces/domain.interface";
@Injectable({
    providedIn: "root"
})

export class RecordToolUsageDomain implements DomainInterface{
    recordToolEdited: Boolean;
    originalGridData: any[];
    currentRecordIndex: number;
    currentSelectedRecord: any;
    workOrder: string;
    stepOrder: number;
    subStepOrder: number;
    toolNumber: string;
    operationCode: string;
    oldWorkOrder: string;
    workOrderMRUValues: string[];
    businessUnit: string;
    
    constructor() {
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear() {
        this.recordToolEdited = false;
        this.originalGridData = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = 0;
        this.workOrder = null;
        this.stepOrder = null;
        this.subStepOrder = null;
        this.toolNumber = null;
        this.operationCode = null;
        this.oldWorkOrder = null;
    }

    workOrderChanged(isUpdateWorkOrder = true) {
        if (isUpdateWorkOrder) {
            this.oldWorkOrder = this.workOrder;
        }
        this.operationCode = null;
        this.stepOrder = null;
        this.subStepOrder = null;
        this.toolNumber = null;
    }
}
