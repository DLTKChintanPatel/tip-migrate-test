// LINT_TAG ACB20ECAD048A14D009AF7F21BDBF6801BF1F22BA7052DD25F7FF626894B9BC
'use strict';
import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import {EventQueueService} from '../../../appEvent/event.queue.service';
import { GOperationStatus } from 'src/sm_client/app/common/dataservice/domain/gOperationStatus.model';
import { GOperationStatusHist } from 'src/sm_client/app/common/dataservice/domain/gOperationStatusHist.model';
import { DomainInterface } from "../../../interfaces/domain.interface";

export type CriteriaStatusDomainEventTypes = 
    'CRITERIA_STATUS_RECORD_CHANGED' |
    'SAVE_CRITERIA_STATUS_CHANGES';

@Injectable({
  providedIn: 'root',
})
export class CriteriaStatusDomain extends EventQueueService<CriteriaStatusDomainEventTypes, any> implements DomainInterface {
    currentRecordIndex: number;
    currentCriteriaStatusGridResults: (GOperationStatus) [];
    recordEdited: boolean;
    currentSelectedRecord: GOperationStatus;
    originalGridData: (GOperationStatus) [];
    newRecord: boolean;
    saveDataDisable: boolean;
    queryData: {
        active: boolean;
        usingChildren : boolean;
        [key: string]: any;
    };
    userData: {
        active: boolean;
        usingChildren : boolean;
        [key: string]: any;
    };
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    originalGridDataResults: (GOperationStatus) [];
    isScreenReadOnly: boolean;
    currentCriteriaStatusAuditTrailRecordIndex: number;
    currentCriteriaStatusAuditTrailGridResults: (GOperationStatusHist) [];
    currentSelectedCriteriaStatusAuditTrailRecord: GOperationStatusHist;
    originalCriteriaStatusAuditTrailGridData: (GOperationStatusHist) [];
    criteriaStatusAuditTrailDataGrid: GridComponent;
    criteriaStatusAuditTrailGridSettings: any;
    originalCriteriaStatusAuditTrailGridDataResults: (GOperationStatusHist) [];

    constructor () {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear () {
        this.recordEdited = false;
        this.newRecord = false;
        this.currentSelectedRecord = {};
        this.originalGridData = [];
        this.originalGridDataResults = [];
        this.isScreenReadOnly = false;
        this.queryData = {
            "active":        true,
            "usingChildren": false
        };
        this.userData = {
            "active":        true,
            "usingChildren": false
        };
        this.saveDataDisable = true;

        this.currentSelectedCriteriaStatusAuditTrailRecord = {};
        this.originalCriteriaStatusAuditTrailGridData = [];
        this.originalCriteriaStatusAuditTrailGridDataResults = [];
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentCriteriaStatusGridResults() {
        return this.originalGridDataResults;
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

    setOriginalGridData(originalGridData: GOperationStatus[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentCriteriaStatusGridResults(currentCriteriaStatusGridResults: GOperationStatus[]) {
        this.originalGridDataResults = currentCriteriaStatusGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GOperationStatus) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }
    
    getOriginalCriteriaStatusAuditTrailGridData() {
        return this.originalCriteriaStatusAuditTrailGridData;
    }

    getCurrentCriteriaStatusAuditTrailGridResults() {
        return this.currentCriteriaStatusAuditTrailGridResults;
    }

    getCurrentelSectedCriteriaStatusAuditTrailSRecord() {
        return this.currentSelectedCriteriaStatusAuditTrailRecord;
    }

    getCurrentCriteriaStatusAuditTrailRecordIndex() {
        return this.currentCriteriaStatusAuditTrailRecordIndex;
    }

    getCriteriaStatusAuditTrailGridSetting() {
        return this.criteriaStatusAuditTrailGridSettings;
    }

    setOriginalCriteriaStatusAuditTrailGridData(originalGridData: GOperationStatusHist[]) {
        this.originalCriteriaStatusAuditTrailGridData = originalGridData;
    }

    setCurrentCriteriaStatusAuditTrailGridResults(currentCriteriaStatusGridResults: GOperationStatusHist[]) {
        this.currentCriteriaStatusAuditTrailGridResults = currentCriteriaStatusGridResults;
    }

    setCurrentCriteriaStatusAuditTrailSelectedRecord(currentSelectedRecord: GOperationStatusHist) {
        this.currentSelectedCriteriaStatusAuditTrailRecord = currentSelectedRecord;
    }

    setCurrentCriteriaStatusAuditTrailRecordIndex(currentRecordIndex: number) {
        this.currentCriteriaStatusAuditTrailRecordIndex = currentRecordIndex;
    }

    setCriteriaStatusAuditTrailGridSetting(gridSetting) {
        this.criteriaStatusAuditTrailGridSettings = gridSetting;
    }
}
