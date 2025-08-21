// LINT_TAG 45286C55F23008673A52E24424B11F646FEF4D64B1C6D211CB84CBEE709B05B2
'use strict';
import { Injectable } from '@angular/core';
import {EventQueueService} from '../../../../../appEvent/event.queue.service';
import { DomainInterface } from "../../../../../interfaces/domain.interface";

export type ConsumableTransactionEventType = "TRANSACTIONS_ADDED";

@Injectable({
    providedIn: "root"
})

export class ConsumableTransactionDomain extends EventQueueService<ConsumableTransactionEventType, any> implements DomainInterface {
    header: any;
    gtSetup: any;
    info: any;
    recordEdited: Boolean;
    stateChanging: Boolean;
    originalGridData: any[];
    gridDataResults: any[];
    currentSelectedRecord: any;
    businessUnit: string;
    userData: any;
    currentRecordIndex: number;
    gridSettings: any;
    transactionDate: Date;
    gtPwAdmin: any;
    requestingEmployee: any;
    invalidPassword: Boolean;
    currentUserData: any;
    mapSource: any;
    originalGridRecord: any;
    invalidHeader: any;

    constructor() {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return this.userData && userData && this.userData.businessUnit != userData.businessUnit;
    }

    clear () {
        this.header = {};
        this.gtSetup = {};
        this.requestingEmployee = {};
        this.clearTab();
    }

    clearTab() {
        this.info = {};
        this.recordEdited = false;
        this.stateChanging = false;
        this.originalGridData = [];
        this.gridDataResults = [];
        this.currentSelectedRecord = {};
    }

}
