// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { GStandardText } from 'src/sm_client/app/common/dataservice/domain/gStandardText.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type StandardTextDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class StandardTextDomain extends EventQueueService<StandardTextDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GStandardText, StandardTextDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (GStandardText) [];
    recordEdited: boolean;
    currentSelectedRecord: GStandardText;
    originalGridData: (GStandardText) [];
    newRecord: boolean;
    queryData: QueryDataType; //Add properties, or create a separate type for queryData
    userData: QueryDataType;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    standardTextUpdated: boolean;

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'MDfrmStandardText953';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.codemaintenance.standardtext", "STANDARD_TEXT");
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
        this.userData = {
            active: true,
            usingChildren: false
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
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

    setOriginalGridData(originalGridData: GStandardText[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GStandardText[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GStandardText) {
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
        this.standardTextUpdated = true;
        return {
            whoModified:                 userData.loginId,
            businessUnit:                userData.businessUnit,
            appliesToAmCriteriaValue:    false,
            appliesToAmResultValue:      false,
            appliesToChProductValue:     false,
            appliesToChComplaintValue:   false,
            appliesToChEvalValue:        false,
            appliesToChCauseValue:       false,
            appliesToChCloseValue:       false,
            appliesToGtCriteriaValue:    false,
            appliesToGtResultValue:      false,
            appliesToSnTestInspValue:    false,
            appliesToIpCriteriaValue:    false,
            appliesToIpResultValue:      false,
            appliesToIpFaiScopeValue:    false,
            appliesToRiCriteriaValue:    false,
            appliesToRiResultValue:      false,
            appliesToCaDiscrepancyValue: false,
            appliesToCaCauseValue:       false,
            appliesToCaFollowupValue:    false,
            standardTextComments:        '',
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

type QueryDataType = GStandardText & {
    active: boolean;
    usingChildren: boolean;
    [key: string]: any;
}
