// LINT_TAG DF59E0DDD5AA98D7997C7ACB48AD754CA31A41A3F23C0EC8ADD7E1F341B4F340
'use strict';
import { Component, OnDestroy, OnInit } from "@angular/core";
import { UIRouter } from "@uirouter/core";
import DataService from "src/sm_client/app/common/dataservice/dataService";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ViewTransactionsDomain } from './viewTransactions.domain';
import { ViewTransactionsService } from './viewTransactions.service';
import { ViewTransactionsCommonController } from './viewTransactionsCommon.controller';

@Component({
    selector: 'view-transactions',
    templateUrl: './viewTransactions.html'
})
export class ViewTransactionsComponent extends ViewTransactionsCommonController implements OnInit, OnDestroy {
    screenIsViewOnly: boolean;
    
    constructor(public dataService: DataService, 
        public domain: ViewTransactionsDomain,
        public uiRouter: UIRouter, public tipSharedService: TipSharedService,
        public viewTransactionsService: ViewTransactionsService) {
        super("viewTransactions", dataService, uiRouter, domain, tipSharedService, viewTransactionsService);

        this.screenIsViewOnly = true;
        if (this.userData.menuAccessMap.TCMfrmViewTransactions998 && this.userData.menuAccessMap.TCMfrmViewTransactions998.accessType == 'E') {
            this.screenIsViewOnly = false;
        }
    }

    ngOnInit(): void {
        super.onInit();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    prevRecord() {
        if (this.domain.viewTransactionsListGridData && this.domain.viewTransactionsListGridData.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.viewTransactionsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.viewTransactionsListGridData && this.domain.viewTransactionsListGridData.length > 1 && this.domain.currentRecordIndex < this.domain.viewTransactionsListGridData.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.viewTransactionsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.viewTransactionsListGridData && this.domain.viewTransactionsListGridData.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.viewTransactionsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.viewTransactionsListGridData && this.domain.viewTransactionsListGridData.length > 1) {
            this.domain.currentRecordIndex = this.domain.viewTransactionsListGridData.length - 1;
            this.setRecord(this.domain.viewTransactionsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent("RECORD_CHANGED");
    }

    allowPrev () {
        return ( this.domain.viewTransactionsListGridData && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.viewTransactionsListGridData && this.domain.currentRecordIndex < ( this.domain.viewTransactionsListGridData.length - 1 ) ) ? true : false;
    }

    printMaterialLabel() {
        if (this.objectIsEmpty(this.domain.currentSelectedRecord)) {
            return;
        }
        if (this.domain.currentSelectedRecord.statusType == "OUT") {
            this.domain.dispatchEvent('PRINT_LABEL');
            return;
        }
        this.domain.dispatchEvent('PRINT_LABEL');
        return;
    }

    allowViewOverride() {
        return this.domain.viewTransactionsListGridData && this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.tcmTransactionPk;
    }

    showViewOverrideList() {
        this.domain.dispatchEvent('VIEW_OVERRIDE');
    }
}

export default ViewTransactionsComponent;
