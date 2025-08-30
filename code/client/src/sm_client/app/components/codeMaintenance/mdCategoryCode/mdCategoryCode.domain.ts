// LINT_TAG 7DACEFDD6BEE16C786AD89CF8D0B74AECC660D05860D27E8F871B59AFFA26B86
'use strict';
import { Injectable } from '@angular/core';
import DataSource from 'devextreme/data/data_source';
import { GCategory } from 'src/sm_client/app/common/dataservice/domain/GCategory.model';
import {EventQueueService} from '../../../appEvent/event.queue.service';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DomainInterface } from "../../../interfaces/domain.interface";
export type MDCategoryCodeDomainEventTypes = 'CREATE_RECORD' |
    'RECORD_CHANGED' |
    'CANCEL_DATA' |
    'SAVE_DATA';

const AP = new WeakMap();
@Injectable({
    providedIn: 'root',
})
export class MDCategoryCodeDomain extends EventQueueService<MDCategoryCodeDomainEventTypes, any> implements DomainInterface{
    memoMap: Map<any,any>;
    active: boolean;
    queryData:  Query;
    userData: Query;
    originalGridData: (GCategory) [];
    currentMDCategoryCodeGridResults: (GCategory) [];
    booleanFields: (string)[];
    currentSelectedRecord: GCategory;
    saveDataDisable: boolean;
    currentRecordIndex: number;
    isNew: any;
    createNewDisable: boolean;
    deleteDisable: boolean;
    screenIsViewOnly: boolean;
    module: any;
    businessUnit: string;
    firstLoad: boolean;
    dataGrid: GridComponent;
    gridSettings: any;
    constructor() {
        super();
        this.clear();
    }
    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }
    shouldClear(userData: any): boolean {
        return !userData || !this.businessUnit || this.businessUnit !== userData.businessUnit;
    }
    getOriginalGridData() {
        return this.originalGridData;
    }
    getCurrentMDCategoryCodeGridResults() {
        return this.currentMDCategoryCodeGridResults;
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

    setOriginalGridData(originalGridData: GCategory[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentMDCategoryCodeGridResults(currentMDCategoryCodeGridResults: GCategory[]) {
        this.currentMDCategoryCodeGridResults = currentMDCategoryCodeGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GCategory) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }
    clearQueryData() {
        this.queryData = {
            active: true,
            countryName: null,
            mdCategoryCode: null,
            usingChildren: false,
            category: null,
            categoryDesc: null,
            appliesToCa: null,
            appliesToApq: null,
            appliesToFme: null,
            appliesToRsk: null,
            appliesToCm: null,
            appliesToSfe: null
        };
        this.userData = {
            active: true,
            countryName: null,
            mdCategoryCode: null,
            usingChildren: false,
            category: null,
            categoryDesc: null,
            appliesToCa: null,
            appliesToApq: null,
            appliesToFme: null,
            appliesToRsk: null,
            appliesToCm: null,
            appliesToSfe: null
        };
    }

    clear() {
        AP.set(this, {});
        this.memoMap = new Map();
        this.active = true;
        this.queryData = {
            active: true,
            countryName: null,
            mdCategoryCode: null,
            usingChildren: false,
            category: null,
            categoryDesc: null
        };
        this.userData = {
            active: true,
            countryName: null,
            mdCategoryCode: null,
            usingChildren: false,
            category: null,
            categoryDesc: null
        };
       
        this.originalGridData = [];
        this.currentMDCategoryCodeGridResults = [];
        this.booleanFields = this.getBooleanFields();
    }

    getBooleanFields() {
        return [
            "appliesToCa",
            "appliesToApq",
            "appliesToFme",
            "appliesToRsk",
            "appliesToCm",
            "appliesToSfe"];
    }
}
interface Query {
    active?: boolean, 
    countryName?: string, 
    mdCategoryCode?: string, 
    usingChildren?: boolean, 
    category?: string, 
    categoryDesc?: string,
    appliesToCa?: any,
    appliesToApq?: any,
    appliesToFme?: any,
    appliesToRsk?: any,
    appliesToCm?: any,
    appliesToSfe?: any
}
