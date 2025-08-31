// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { GSampleLevelsDTO } from 'src/sm_client/app/common/dataservice/domain/gSampleLevelsDTO.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type InspectionLevelDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class InspectionLevelDomain extends EventQueueService<InspectionLevelDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GSampleLevelsDTO, InspectionLevelDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (GSampleLevelsDTO) [];
    recordEdited: boolean;
    currentSelectedRecord: GSampleLevelsDTO;
    originalGridData: (GSampleLevelsDTO) [];
    newRecord: boolean;
    queryData: { active: boolean; usingChildren: boolean;};
    userData: { active: boolean; usingChildren: boolean;}; //Add properties, or create a separate type for queryData
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    customTabSettings: CustomTabInfoListSettings;
    loadData: boolean = true;

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'MDfrmInspectionLevel953';
        this.customTabSettings = this.setCustomTabSettings();
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList("app.codemaintenance.inspectionlevel", this.customTabSettings);
        this.clear();
    }

    setCustomTabSettings() {
        return [
            {
                "name": CODE_MAINTENANCE_TABS.LIST,
                "url": "list",
                "title": "LIST",
            },
            {
                "name": CODE_MAINTENANCE_TABS.FORM_VIEW,
                "url": "formview",
                "title": "INSPECTION_LEVEL",
            }
        ]
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.clearQueryData();
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
        this.loadData = true;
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

    setOriginalGridData(originalGridData: GSampleLevelsDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GSampleLevelsDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GSampleLevelsDTO) {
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
            businessUnit: userData.businessUnit,
            whoModified: userData.loginId,
            tipDefault: 'F',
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
            active: true,
            usingChildren : false
        };
        this.userData = {
            active: true,
            usingChildren : false
        };
    }

}
