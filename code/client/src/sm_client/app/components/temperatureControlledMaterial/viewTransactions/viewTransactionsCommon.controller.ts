import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { Router } from '@angular/router';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ViewTransactionsDomain } from "./viewTransactions.domain";
import { ViewTransactionsService } from "./viewTransactions.service";
import { ViewTransactionDTO } from "src/sm_client/app/common/dataservice/dto/viewTransactionDTO.model";

export class ViewTransactionsCommonController extends BaseComponentController {
    constructor(public name: string, public navigationService: NavigationService,
        public domain: ViewTransactionsDomain, public tipSharedService: TipSharedService,
        public viewTransactionsService: ViewTransactionsService, public router: Router) {
        super(name, tipSharedService.angularDataService, navigationService, domain, tipSharedService, router);
    }

    prevRecord() {
        if (this.domain.viewTransactionsListGridDataResult && this.domain.viewTransactionsListGridDataResult.length > 1 && this.domain.currentRecordIndex > 0) {
            this.domain.currentRecordIndex--;
            this.setRecord(this.domain.viewTransactionsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    nextRecord() {
        if (this.domain.viewTransactionsListGridDataResult && this.domain.viewTransactionsListGridDataResult.length > 1 && 
            this.domain.currentRecordIndex < this.domain.viewTransactionsListGridDataResult.length - 1) {
            this.domain.currentRecordIndex++;
            this.setRecord(this.domain.viewTransactionsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    firstRecord() {
        if (this.domain.viewTransactionsListGridDataResult && this.domain.viewTransactionsListGridDataResult.length > 1) {
            this.domain.currentRecordIndex = 0;
            this.setRecord(this.domain.viewTransactionsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    lastRecord() {
        if (this.domain.viewTransactionsListGridDataResult && this.domain.viewTransactionsListGridDataResult.length > 1) {
            this.domain.currentRecordIndex = this.domain.viewTransactionsListGridDataResult.length - 1;
            this.setRecord(this.domain.viewTransactionsListGridDataResult[this.domain.currentRecordIndex]);
        }
    }

    setRecord(record: ViewTransactionDTO) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent("RECORD_CHANGED");
    }

    allowPrev () {
        return (this.domain.viewTransactionsListGridDataResult && this.domain.currentRecordIndex > 0);
    }

    allowNext () {
        return (this.domain.viewTransactionsListGridDataResult && this.domain.currentRecordIndex < (this.domain.viewTransactionsListGridDataResult.length - 1));
    }
}