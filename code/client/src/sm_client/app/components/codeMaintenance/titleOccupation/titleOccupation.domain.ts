// LINT_TAG ACB20ECAD048A14D009AF7F21BDBF6801BF1F22BA7052DD25F7FF626894B9BC
'use strict';
import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import {EventQueueService} from '../../../appEvent/event.queue.service';
import { AcPersonnelTitle } from 'src/sm_client/app/common/dataservice/domain/acPersonnelTitle.model';
import { GOperationStatusHist } from 'src/sm_client/app/common/dataservice/domain/gOperationStatusHist.model';
import { DomainInterface } from "../../../interfaces/domain.interface";

export type TitleOccupationDomainEventTypes = 
    'TITLE_OCCUPATION_RECORD_CHANGED' |
    'CREATE_TITLE_OCCUPATION' | 
    'DELETE_TITLE_OCCUPATION'|
    'REACTIVATE_TITLE_OCCUPATION' |
    'SAVE_DATA'| 
    'CANCEL_CHANGES';

@Injectable({
  providedIn: 'root',
})
export class TitleOccupationDomain extends EventQueueService<TitleOccupationDomainEventTypes, any> implements DomainInterface {
    currentRecordIndex: number;
    recordEdited: boolean;
    currentSelectedTitleOccupationRecord: AcPersonnelTitle;
    titleOccupationGridData: (AcPersonnelTitle) [];
    isCreatingNewTitleOccupation: boolean;
    saveDataDisable: boolean;
    active: boolean;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    currentTitleOccupationGridResults: (AcPersonnelTitle) [];
    titleOccupationRecordEdited: boolean;
    
    constructor () {
        super();
        this.initializeDomain();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    initializeDomain() {
        this.recordEdited = false;
        this.isCreatingNewTitleOccupation = false;
        this.active = true;
        this.currentSelectedTitleOccupationRecord = null;
        this.titleOccupationGridData = [];
        this.currentTitleOccupationGridResults = [];
        this.saveDataDisable = true;

        this.currentRecordIndex = 0;
        this.isCreatingNewTitleOccupation = false;
        this.gridSettings = {};
        this.titleOccupationRecordEdited = false;
    }

    clear () {
        this.initializeDomain();
    }

    createRecord() {
        this.isCreatingNewTitleOccupation = true;
        this.dataModified();
    }

    dataModified() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
        this.recordEdited = false;
        this.isCreatingNewTitleOccupation = false;
        this.saveDataDisable = true;
    }

    getOriginalGridData() {
        return this.titleOccupationGridData;
    }

    getCurrentTitleOccupationGridResults() {
        return this.currentTitleOccupationGridResults;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedTitleOccupationRecord;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(titleOccupationGridData: AcPersonnelTitle[]) {
        this.titleOccupationGridData = titleOccupationGridData;
    }

    setCurrentTitleOccupationGridResults(currentTitleOccupationGridResults: AcPersonnelTitle[]) {
        this.currentTitleOccupationGridResults = currentTitleOccupationGridResults;
    }

    setCurrentSelectedRecord(currentSelectedTitleOccupationRecord: AcPersonnelTitle) {
        this.currentSelectedTitleOccupationRecord = currentSelectedTitleOccupationRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }
}
