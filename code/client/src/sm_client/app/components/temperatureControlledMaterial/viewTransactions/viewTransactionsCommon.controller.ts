import { UIRouter } from "@uirouter/core";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import BaseComponentController from "../../baseComponent.controller";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { ViewTransactionsDomain } from "./viewTransactions.domain";
import { ViewTransactionsService } from "./viewTransactions.service";
import { ViewTransactionDTO } from "src/sm_client/app/common/dataservice/dto/viewTransactionDTO.model";

export class ViewTransactionsCommonController extends BaseComponentController {
    constructor(public name: string, public uiRouter: UIRouter,
        public domain: ViewTransactionsDomain, public tipSharedService: TipSharedService,
        public viewTransactionsService: ViewTransactionsService) {
        super(name, tipSharedService.angularDataService, uiRouter, domain, tipSharedService);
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

    setRecord(record: ViewTransactionDTO) {
        this.domain.currentSelectedRecord = record;
        this.domain.dispatchEvent("RECORD_CHANGED");
    }

    allowPrev () {
        return ( this.domain.viewTransactionsListGridData && this.domain.currentRecordIndex > 0 ) ? true : false;
    }

    allowNext () {
        return ( this.domain.viewTransactionsListGridData && this.domain.currentRecordIndex < ( this.domain.viewTransactionsListGridData.length - 1 ) ) ? true : false;
    }
}