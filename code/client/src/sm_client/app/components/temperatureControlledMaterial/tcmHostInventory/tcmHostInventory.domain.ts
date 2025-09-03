import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { GLotTransactions } from "src/sm_client/app/common/dataservice/domain/gLotTransactions.model";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

type DomainEventTypes = "";

@Injectable({
    providedIn: 'root'
})
export class TcmHostInventoryDomain extends EventQueueService<DomainEventTypes, any> implements DomainInterface {

    currentTcmHostInventoryGridData: GLotTransactions[],
    currentSelectedRecord: GLotTransactions,
    currentSelectedIndex: number,
    businessUnit: string,
    tcmHostInventoryGridData: GLotTransactions[],
    gridSettings: any;
    
    constructor() {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any): void {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return userData && this.businessUnit && this.businessUnit != userData.businessUnit;
    }

    clear(): void {
        this.tcmHostInventoryGridData = [];
        this.currentTcmHostInventoryGridData = [];
        this.currentSelectedRecord = {};
        this.currentSelectedIndex = -1;
    }

    getOriginalGridData(): GLotTransactions[] {
        return this.tcmHostInventoryGridData;
    }

    getCurrentGridResults(): GLotTransactions[] {
        return this.currentTcmHostInventoryGridData;
    }

    getCurrentSelectedRecord(): GLotTransactions {
        return this.currentSelectedRecord;
    }

    getCurrentRecordIndex(): number {
        return this.currentSelectedIndex;
    }

    setCurrentGridResults(gridResults: GLotTransactions[]): void {
        this.currentTcmHostInventoryGridData = gridResults;
    }

    setCurrentSelectedRecord(record: GLotTransactions): void {
        this.currentSelectedRecord = record;
    }

    setCurrentRecordIndex(index: number): void {
        this.currentSelectedIndex = index;
    }

    setGridSetting(gridSettings): void {
        this.gridSettings = gridSettings;
    }

    getGridSetting(): any { 
        return this.gridSettings;
    }

}