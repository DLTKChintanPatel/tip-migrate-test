import { ViewTransactionDTO } from './../../../common/dataservice/dto/viewTransactionDTO.model';
import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { QueryBuilderConfig, QueryBuilderQueryType } from "../../tipBasicComponents/query-builder/query-builder.types";

export type ViewTransactionsDomainEventType = "RECORD_CHANGED" | "PRINT_LABEL" | "VIEW_OVERRIDE";

@Injectable({
    providedIn: 'root'
})
export class ViewTransactionsDomain extends EventQueueService<ViewTransactionsDomainEventType, any> implements DomainInterface {
    userData: any;
    currentSelectedRecord: ViewTransactionDTO;
    currentRecordIndex: number;
    addCol: any;
    isScreenReadOnly: boolean;
    queryArg: QueryBuilderConfig;
    qfQuery: QueryBuilderQueryType;
    lastQuery: QueryBuilderQueryType;
    viewTransactionsListGridData: ViewTransactionDTO[];       
    viewTransactionsListGridDataResult: ViewTransactionDTO[]; 

    constructor () {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.setUserData(userData);   
    }

    setUserData(userData: any) {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

    clear () {
        this.currentSelectedRecord = {} as ViewTransactionDTO;
        this.currentRecordIndex = 0;
        this.addCol = { "showLine": { 'val': true, 'display': 'ACTIVE' } };
        this.viewTransactionsListGridData = [];
        this.viewTransactionsListGridDataResult = [];
    }
}