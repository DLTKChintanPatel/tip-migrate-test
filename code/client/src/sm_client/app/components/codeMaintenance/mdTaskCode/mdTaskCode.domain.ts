// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { GTaskCode } from 'src/sm_client/app/common/dataservice/domain/gTaskCode.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type MdTaskCodeDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class MdTaskCodeDomain extends EventQueueService<MdTaskCodeDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GTaskCode, MdTaskCodeDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (GTaskCode) [];
    recordEdited: boolean;
    currentSelectedRecord: GTaskCode;
    originalGridData: (GTaskCode) [];
    newRecord: boolean;
    queryData: queryDataType = {usingChildren: false}; //Add properties, or create a separate type for queryData
    userData: queryDataType;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;

    // app.controller not migrated, hard coding to mock coming from DM until migration of app.controller is complete. MUST BE REMOVED UPON FULL MIGRATION.
    fromModule: string = 'DM';
    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'MDfrmGTaskCodes953';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.codemaintenance.mdtaskcode", "TASK_CODE");
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.queryData = {
            active: true,
            usingChildren: false
        };
        // Hardcoding until App controller is migrated. check clearQueryData() below for more information.
        this.queryData.appliesToDM = true;
        
        this.userData = {
            active: true,
            usingChildren: false
        };
        this.userData.appliesToDM = true;

        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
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

    setOriginalGridData(originalGridData: GTaskCode[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GTaskCode[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GTaskCode) {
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
            businessUnit:             userData.businessUnit,
            appliesToDM:              this.fromModule == 'DM' ? 'T' : 'F',
            appliesToCM:              'F',
            taskPlanCompletion:       "P",
            revisedBy:                userData.loginId,
            appliesToAPQ:             this.fromModule == 'APQ' ? 'T' : 'F',
            header:                   'F',
            riskAssesmentRequired:    'F',
            alwScheduleStatImpactApq: 'F',
            taskApprovalRequired:     'F'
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
            usingChildren: false,
        };
        this.userData = {
            active: true,
            usingChildren: false,
        };

        // app controller is not yet migrated, hardcoding "coming from DM" until migration is complete.
        this.setDefaultFieldValues(); 
    }

    setDefaultFieldValues() {
        if (this.fromModule == 'DM') {
            this.queryData.appliesToDM = true;
            this.queryData.appliesToAPQ = undefined;
        } else if (this.fromModule == 'APQ') {
            this.queryData.appliesToAPQ = true;
            this.queryData.appliesToDM = undefined;
        } else {
            this.queryData.appliesToAPQ = undefined;
            this.queryData.appliesToDM = undefined;
        }
    }

}

type queryDataType = {
    taskCode?: string;
    taskDesc?: string
    appliesToDM?: boolean;
    active?: boolean;
    exportType?: string;
    appliesToAPQ?: boolean;
    appliesToCM?: boolean;
    header?: boolean;
    riskAssesmentRequired?: boolean;
    alwScheduleStatImpactApq?: boolean;
    usingChildren?: boolean;
    taskApprovalRequired?: boolean;
}
