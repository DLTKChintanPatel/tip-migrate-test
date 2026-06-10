import { Injectable, signal } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../../../appEvent/event.queue.service';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { BaseQueryData, DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../../../interfaces/codeMaintenanceDomain.interface';
import { RskRecord } from 'src/sm_client/app/common/dataservice/domain/rskRecord.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

type RskEscalationQueryData = BaseQueryData & {
    rskType?: any;
    rskNumber?: string;
    nextEscDate?: Date;
    selectedStatus?: string[];
}

export type RskEscalationDomainEventTypes = DomainEventTypes | "QUERY_TAB_CLEAR_CLICKED";

@Injectable({
  providedIn: 'root',
})
export class RskEscalationDomain extends EventQueueService<RskEscalationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<RskRecord, RskEscalationDomainEventTypes> {
    readonly originalGridDataSignal = signal<RskRecord[]>([]);

    // Signals with clean names for direct use
    readonly currentSelectedRecord = signal<RskRecord>(null);
    readonly currentRecordIndex = signal(0);
    readonly currentGridResults = signal<RskRecord[]>([]);
    readonly recordEdited = signal(false);
    readonly newRecord = signal(false);
    readonly viewOnly = signal(false);
    readonly dataGrid = signal<GridComponent>(null);
    readonly numberOfRecords = signal(0);

    // Non-signal properties
    queryData: RskEscalationQueryData = {};
    businessUnit: string;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];

    get originalGridData() {
        return this.originalGridDataSignal();
    }
    set originalGridData(value: RskRecord[]) {
        this.originalGridDataSignal.set(value);
    }

    constructor () {
        super();
        this.buIndependent = true;
        this.menuAccessKey = 'RSKfrmRskEscalation1121';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("/app/rskescalation", "RESULT");
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.clearQueryData();
        this.setRecordEdited(false);
        this.setNewRecord(false);
        this.setOriginalGridData([]);
        this.setCurrentGridResults([]);
        this.setCurrentSelectedRecord(null);
        this.setCurrentRecordIndex(0);
    }

    getOriginalGridData() {
        return this.originalGridDataSignal();
    }

    getCurrentGridResults() {
        return this.currentGridResults();
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord();
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex();
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: RskRecord[]) {
        this.originalGridDataSignal.set(originalGridData);
        this.numberOfRecords.set(originalGridData.length);
    }

    setCurrentGridResults(currentGridResults: RskRecord[]) {
        this.currentGridResults.set(currentGridResults);
        this.numberOfRecords.set(currentGridResults.length);
    }

    setCurrentSelectedRecord(currentSelectedRecord: RskRecord) {
        this.currentSelectedRecord.set(currentSelectedRecord);
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex.set(currentRecordIndex);
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    isBuIndependent() {
        return this.buIndependent;
    }

    getMenuAccessKey() {
        return this.menuAccessKey;
    }

    getTabInfoList() {
        return this.tabInfoList;
    }

    clearFlags() {
        this.setRecordEdited(false);
        this.setNewRecord(false);
    }

    getNewRecord(userData: any) {
        return {
            "whoModified": userData.loginId
        };
    }

    setDataGrid(dataGrid: GridComponent) {
        this.dataGrid.set(dataGrid);
    }

    getDataGrid() {
        return this.dataGrid();
    }

    setViewOnly(viewOnly: boolean) {
        this.viewOnly.set(viewOnly);
    }

    isViewOnly() {
        return this.viewOnly();
    }

    setRecordEdited(recordEdited: boolean) {
        this.recordEdited.set(recordEdited);
    }

    isRecordEdited() {
        return this.recordEdited();
    }

    setNewRecord(newRecord: boolean) {
        this.newRecord.set(newRecord);
    }

    isNewRecord() {
        return this.newRecord();
    }

    clearQueryData(){
        this.queryData = {
            active: true,
            usingChildren: false
        };
        this.dispatchEvent("QUERY_TAB_CLEAR_CLICKED");
    }

}
