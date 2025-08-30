// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import {GAutoLevelDTO} from "src/sm_client/app/common/dataservice/dto/gAutoLevelDTO.model";
import {GSampleLevels} from "src/sm_client/app/common/dataservice/domain/gSampleLevels.model";
import {GAqlSample} from "src/sm_client/app/common/dataservice/domain/gAqlSample.model";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type SampleAdjustDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class SampleAdjustDomain extends EventQueueService<SampleAdjustDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<TempEmptyModel, SampleAdjustDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (GAutoLevelDTO) [];
    recordEdited: boolean;
    currentSelectedRecord: GAutoLevelDTO;
    originalGridData: (GAutoLevelDTO) [];
    newRecord: boolean;
    queryData: SampleAdjustQueryData;
    userData: SampleAdjustQueryData;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    sampleMethod: (SampleMethod) [];
    sampleLevels: (GSampleLevels) [];
    aqlSample: (GAqlSample)[];
    aqlChoices: number[];
    levelChoices: (SampleMethod) [];
    typeOptions: string[] = ["AUTO", "Z1.4", "1916"];
    sampleType: string = "AUTO";

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'MDfrmAdjustLevel953';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.codemaintenance.sampleadjust", "FORM_VIEW");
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
            usingChildren: false,
            businessUnit: this.businessUnit,
            sampleType: "AUTO"
        };
        this.userData = {
            active: true,
            usingChildren: false,
            businessUnit: this.businessUnit,
            sampleType: "AUTO"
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

    setOriginalGridData(originalGridData: GAutoLevelDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GAutoLevelDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GAutoLevelDTO) {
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
            "whoModified": userData.loginId,
            "gAutoLevelPk": 0,
            "sampleType":   "AUTO",
            "businessUnit": userData.businessUnit,
            "tipDefault":   "F"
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
            usingChildren : false,
            sampleType: "AUTO",
            businessUnit: this.businessUnit
        };
        this.userData = {
            active: true,
            usingChildren : false,
            sampleType: "AUTO",
            businessUnit: this.businessUnit
        };
    }

}

export interface SampleMethod {
    name?: string;
    id?: string;
}

interface SampleAdjustQueryData {
    active?: true,
    usingChildren?: false
    autoLevel?: string;
    autoLevelDesc?: string;
    autoLevelOrder?: number;
    planCode?: string;
    inspectionLevel?: string;
    aql?: number;
    percentQty?: number;
    businessUnit?: string;
    tipDefault?: string;
    sampleType?: string;
    revisedBy?: string;
    dateRevised?: string;
}
