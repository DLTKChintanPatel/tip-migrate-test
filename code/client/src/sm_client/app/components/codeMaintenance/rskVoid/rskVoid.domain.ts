import { Injectable, signal } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { BaseQueryData, DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { RskVoidDTO } from 'src/sm_client/app/common/dataservice/dto/rskVoidDTO.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type RskVoidDomainEventTypes = DomainEventTypes;

type RskVoidQueryDataType = BaseQueryData;

@Injectable({
  providedIn: 'root',
})
export class RskVoidDomain extends EventQueueService<RskVoidDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<RskVoidDTO, RskVoidDomainEventTypes> {
    readonly originalGridDataSignal = signal<RskVoidDTO[]>([]);
    readonly currentSelectedRecord = signal<RskVoidDTO>(null);
    readonly currentRecordIndex = signal(0);
    readonly currentGridResults = signal<RskVoidDTO[]>([]);
    readonly recordEdited = signal(false);
    readonly newRecord = signal(false);
    readonly viewOnly = signal(false);
    readonly dataGrid = signal<GridComponent>(null);

    queryData: RskVoidQueryDataType;
    businessUnit: string;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];

    get originalGridData() {
        return this.originalGridDataSignal();
    }
    set originalGridData(value: RskVoidDTO[]) {
        this.originalGridDataSignal.set(value);
    }

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'RSKfrmRskVoid1121';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("/app/rskvoid");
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

    setOriginalGridData(originalGridData: RskVoidDTO[]) {
        this.originalGridDataSignal.set(originalGridData);
    }

    setCurrentGridResults(currentGridResults: RskVoidDTO[]) {
        this.currentGridResults.set(currentGridResults);
    }

    setCurrentSelectedRecord(currentSelectedRecord: RskVoidDTO) {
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
            usingChildren : false
        };
    }
}
