'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { Correct } from 'src/sm_client/app/common/dataservice/domain/Correct.model';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { CaType } from 'src/sm_client/app/common/dataservice/domain/CaType.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type CaEscalationDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class CaEscalationDomain extends EventQueueService<CaEscalationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<Correct, CaEscalationDomainEventTypes> {
    currentRecordIndex: number,
    currentGridResults: (Correct) [],
    recordEdited: boolean,
    currentSelectedRecord: Correct,
    originalGridData: (Correct) [],
    newRecord: boolean,
    queryData: CaEscalationQueryData,
    userData: CaEscalationQueryData,
    businessUnit: string,
    dataGrid: GridComponent,
    gridSettings: any,
    buIndependent: boolean,
    menuAccessKey: string,
    tabInfoList: TabInfo[],
    viewOnly: boolean,
    caTypeList: CaType[],
    allOpenStatusSelected: boolean,
    dateFields: string[];

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'CAfrmCaEscalation160';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.caescalation", "RESULT");
        this.dateFields = ['nextEscDate', 'caFlwActionDue', 'caDateReq', 'caExtension', 'customerDueDate'];
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.queryData = {};
        this.userData = {};
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.allOpenStatusSelected = true;
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: Correct[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: Correct[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: Correct) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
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

    getNewRecord(userData: any): Object {
        return {
            businessUnit: userData.businessUnit,
        }
    }

    getTabInfoList() {
        return this.tabInfoList;
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
    }

    setDataGrid(dataGrid: GridComponent) {
        this.dataGrid = dataGrid;
    }

    getDataGrid() {
        return this.dataGrid;
    }

    setViewOnly(viewOnly: boolean) {
        this.viewOnly = viewOnly;
    }

    isViewOnly() {
        return this.viewOnly;
    }

    setRecordEdited(recordEdited: boolean) {
        this.recordEdited = recordEdited;
    }

    isRecordEdited() {
        return this.recordEdited;
    }

    setNewRecord(newRecord: boolean) {
        this.newRecord = newRecord;
    }

    isNewRecord() {
        return this.newRecord;
    }

    clearQueryData(){
        this.queryData = {};
        this.userData = {};
        this.allOpenStatusSelected = false;
    }

}

interface CaEscalationQueryData {
    caType?: string[];
    canumber?: string;
    nextEscDate?: string;
    selectedStatus?: string[];
}
