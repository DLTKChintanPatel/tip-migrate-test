// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { ChIdentification } from 'src/sm_client/app/common/dataservice/domain/ChIdentification.model';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { ChType } from 'src/sm_client/app/common/dataservice/domain/ChType.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type ChEscalationDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class ChEscalationDomain extends EventQueueService<ChEscalationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<ChIdentification, ChEscalationDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (ChIdentification) [];
    recordEdited: boolean;
    currentSelectedRecord: ChIdentification;
    originalGridData: (ChIdentification) [];
    newRecord: boolean;
    queryData: queryType;
    userData: queryType;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    loadChType: boolean;
    chTypeList: ChType[];
    showClear: boolean;
    toggleBtn: string;

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'CHfrmChEscalation508';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.chescalation", "ESCALATION");
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = {};
        this.loadChType = true;
        this.chTypeList = [];
        this.clearQueryData();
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

    setOriginalGridData(originalGridData: ChIdentification[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: ChIdentification[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: ChIdentification) {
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

    getTabInfoList() {
        return this.tabInfoList;
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
    }

    getNewRecord(userData: any) {
        return {
            "whoModified": userData.loginId
        };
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
        this.queryData = {     
            "selectedStatus":        [ "NEW", "WE", "WCA", "WA", "WCL" ],
            "allOpenStatusSelected": true 
        };
        this.userData = {     
            "selectedStatus":        [ "NEW", "WE", "WCA", "WA", "WCL" ],
            "allOpenStatusSelected": true 
        };
        this.showClear = true;
    }

}

interface queryType {
    chType?: string[];
    typeDesc?: string;
    chnumber?: string;
    nextEscDateFrom?: Date;
    nextEscDateTo?: Date;
    selectedStatus?: string[];
    allOpenStatusSelected?: boolean;
}
