// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { TempEmptyModel } from '../../../common/dataservice/domain/tempEmptyModel.model';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DomainEventTypes } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { RiCriteria } from 'src/sm_client/app/common/dataservice/domain/riCriteria.model';
import { DxoStateStoringModule } from 'devextreme-angular/ui/nested';

export type RiDefaultCriteriaDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class RiDefaultCriteriaDomain extends EventQueueService<RiDefaultCriteriaDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<TempEmptyModel, RiDefaultCriteriaDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (TempEmptyModel) [];
    recordEdited: boolean;
    currentSelectedRecord: TempEmptyModel;
    originalGridData: (TempEmptyModel) [];
    newRecord: boolean;
    queryData: { active: boolean; usingChildren: boolean;}; //Add properties, or create a separate type for queryData
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    riSetup: import("d:/Project/TipTech/TipGit/iframe/src/sm_client/app/common/dataservice/domain/riSetup.model").RiSetup;
    critRecord: any;
    allAttachmentBarSettings: any[];
    recordCreationInProcess: any;

    constructor () {
        super();
        // Country code is bu Independent, if your module is not bu independent set false here;
        this.buIndependent = true;
        
        // Set your menu access param key here
        this.menuAccessKey = 'ACfrmAcTempEmpty330';

        // Returns tab list of 3 tabs - Query, List, Form View - Check method info
        // In case your tabs are different add to the default list or prepare your own list.
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.codemaintenance.ridefaultcriteria", "RI_DEFAULT_CRITERIA");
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

    setOriginalGridData(originalGridData: TempEmptyModel[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: TempEmptyModel[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: TempEmptyModel) {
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
            active: true,
            usingChildren : false
        };
    }

}

export type RiCriteriaMultiTypeKeys = 'target' | 'bilateralTolerance' | 'negativeTolerance' | 'positiveTolerance'
| 'specMin' | 'specMax';

export type RiCriteriaAttachmentsType = {
    isVisibleAttachmentRevised?: string,
    isDmAttachmentRevised?: string,
    isInstAttachmentRevised?: string
};

export interface ExtendedRiCriteria extends Omit<RiCriteria, RiCriteriaMultiTypeKeys>,RiCriteriaAttachmentsType {
    'target'?: string | number;
    'bilateralTolerance'?: number | string;
    'negativeTolerance'?: number | string;
    'positiveTolerance'?: number | string;
    'specMin'?: number | string;
    'specMax'?: number | string;
}

export type LabelValueType = { label: string; value: string; }[];

