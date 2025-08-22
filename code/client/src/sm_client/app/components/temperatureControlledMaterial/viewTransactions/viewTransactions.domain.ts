import { ViewTransactionDTO } from './src/sm_client/app/common/dataservice/dto/viewTransactionDTO.model';
import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { QueryBuilderConfig, QueryBuilderQueryType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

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
    gridSettings: any;
    moduleSetup: boolean;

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
        this.gridSettings = {};
    }
    
    getViewTransactionsListGridData(): ViewTransactionDTO[] {
        return this.viewTransactionsListGridData;
    }

    setViewTransactionsListGridData(viewTransactionsListGridData: ViewTransactionDTO[]): void {
        this.viewTransactionsListGridData = viewTransactionsListGridData;
    }

    getViewTransactionsListGridDataResult(): ViewTransactionDTO[] {
        return this.viewTransactionsListGridDataResult;
    }

    setViewTransactionsListGridDataResult(viewTransactionsListGridDataResult: ViewTransactionDTO[]): void {
        this.viewTransactionsListGridDataResult = viewTransactionsListGridDataResult;
    }

    getCurrentSelectedRecord(): ViewTransactionDTO {
        return this.currentSelectedRecord;
    }

    setCurrentSelectedRecord(currentSelectedRecord: ViewTransactionDTO): void {
        this.currentSelectedRecord = currentSelectedRecord ? currentSelectedRecord : {} as ViewTransactionDTO;
    }

    getCurrentRecordIndex(): number {
        return this.currentRecordIndex;
    }

    setCurrentRecordIndex(currentRecordIndex: number): void {
        this.currentRecordIndex = currentRecordIndex;
    }

    getGridSetting(): any {
        return this.gridSettings;
    }

    setGridSetting(gridSetting: any): void {
        this.gridSettings = gridSetting;
    }
}