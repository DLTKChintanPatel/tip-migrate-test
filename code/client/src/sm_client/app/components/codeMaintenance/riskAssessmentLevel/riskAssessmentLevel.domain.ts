// LINT_TAG 40A1F853AD2AFEBE10D03F11384D5997FCCAF38492E247C04DAA82A521AED9D3
'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { GRiskAssessmentLevel } from 'src/sm_client/app/common/dataservice/domain/gRiskAssessmentLevel.model';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DomainInterface } from "../../../interfaces/domain.interface";

export type RiskAssessmentLevelDomainEventTypes = 'SAVE_DATA' | 'RECORD_CHANGED' | 'CANCEL_DATA' | 'CREATE_RECORD' | 'DELETE_RECORD';
const AP = new WeakMap();

@Injectable({
    providedIn: 'root',
})
export class RiskAssessmentLevelDomain extends EventQueueService<RiskAssessmentLevelDomainEventTypes, any> implements DomainInterface {
    businessUnit: string;
    recordEdited: boolean;
    newRecord: boolean;
    saveDataDisable: boolean;
    active: boolean;
    queryData: {usingChildren: boolean, riskAssessmentLevel: string, riskAssessmentDescription: string};
    userData: {usingChildren: boolean, riskAssessmentLevel: string, riskAssessmentDescription: string};
    viewOnly: boolean;
    originalGridData: GRiskAssessmentLevel [];
    gridSettings: {};
    gridDataResults: GRiskAssessmentLevel [];
    currentRecordIndex: number;
    currentSelectedRecord: GRiskAssessmentLevel;
    dataGrid: GridComponent;
    createNewDisable: boolean;
    deleteDisable: boolean;
    activeQuery:boolean;
    
    constructor () {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
        this.clear();
    }

    shouldClear(userData: any): boolean {
        return userData && this.businessUnit != userData.businessUnit;
    }

    clearQueryData() {
        this.queryData = {
            usingChildren: false,
            riskAssessmentLevel: null,
            riskAssessmentDescription: null,
        };
        this.userData = {
            usingChildren: false,
            riskAssessmentLevel: null,
            riskAssessmentDescription: null,
        };
    }

    createRecord() {
        this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    clear () {
        AP.set( this, {} );
        this.active = true;
        this.queryData = {
            usingChildren: false,
            riskAssessmentLevel: null,
            riskAssessmentDescription: null,
        };
        this.userData = {
            usingChildren: false,
            riskAssessmentLevel: null,
            riskAssessmentDescription: null,
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.gridSettings = {};
        this.gridDataResults = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = null;
        this.activeQuery = true;
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentRiskAssessmentLevelGridResults() {
        return this.gridDataResults;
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

    setOriginalGridData(originalGridData: GRiskAssessmentLevel[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentRiskAssessmentLevelGridResults(currentGridResults: GRiskAssessmentLevel[]) {
        this.gridDataResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GRiskAssessmentLevel) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }
}