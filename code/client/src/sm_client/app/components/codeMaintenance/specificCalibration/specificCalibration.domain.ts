// LINT_TAG EC37660AEA8D1C69A521D4194273DC9AA4E0123FE0CF697AA0B7F275C4AC9570
'use strict';
import { Injectable } from '@angular/core';
import $log from 'hlog';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { GtCalCriteria } from 'src/sm_client/app/common/dataservice/domain/gtCalCriteria.model';
import { GtCritRequiredTools } from 'src/sm_client/app/common/dataservice/domain/gtCritRequiredTools.model';
import { OpCritRequiredTools } from 'src/sm_client/app/common/dataservice/domain/opCritRequiredTools.model';
import { GtCalCriteriaSpecificCalibrationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalCriteriaSpecificCalibrationRequestDTO.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';

const CC = new WeakMap();

export type SpecificCalibrationDomainEventType = 
    'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED' |
    'UPDATE_DOMAIN_OBJ' |
    'CREATE_NEW_CRIT' |
    'LANGUAGE_READY' |
    'COMMODITY_RECORD_CHANGED'
;

export type HeaderDataType =
    GtCalCriteria &
    {
        critStatus?: string;
    }
;

export type ModifiedCritRecordType = 
    GtCalCriteriaSpecificCalibrationRequestDTO &
    {
        reviewText?: string;
        isVisibleAttachmentRevised?: string;
        isDmAttachmentRevised?: string;
        isInstAttachmentRevised?: string;
        forceCompReplacementCount?: number;
        partNumber?: string;
        operationCode?: string;
        processCode?: string;
        customerNumber?: string;
        requireRevision?: string;
        isReviewTextRevised?: string;
        prvntIfPriorCritIncmp?: string;
        accountability?: string;
    }
;

export type GridDataType = 
    GtCalCriteria &
    {
        isReviewTextRevised?: string,
        isInstTextRevised?: string,
        critStatus?: string;
    }
;

export interface stringToBoolean {
    [index: string]: boolean;
}

export interface stringToString {
    [index: string]: string;
}

@Injectable({
    providedIn: 'root',
})
export class SpecificCalibrationDomain extends EventQueueService<SpecificCalibrationDomainEventType, any> implements DomainInterface {
    newQueryExecuted: boolean;
    createNewDisable: boolean;
    deleteDisable: boolean;
    saveDataDisable: boolean;
    recordCreationInProcess: boolean;
    doCreateNew: boolean;
    queryData: GtCalCriteriaSpecificCalibrationRequestDTO;
    criteriaGridData: GridDataType[]; // TODO: type check
    originalSelectedListRow: GridDataType; // TODO: type same as criteriaGridData
    selectedListRow: GridDataType;
    selectedRowIndex: number;
    currentCritRecordIndex: number;
    currentRecordIndex: number;
    originalGridData: GridDataType[];
    currentGridResults: GridDataType[]; // TODO: type same as criteriaGridData
    headerData: HeaderDataType; // TODO: type check again
    modifiedCritRecord: ModifiedCritRecordType; // TODO: type same as criteriaGridData
    locus: string;
    allAttachmentBarSettings: TipAttachmentSettings[];
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    allowCopyHeader: boolean;
    doCopyHeader: boolean;
    allowCopyWizardInCurrentScreen: boolean;
    query: any; // TODO: type check after migration list tab
    businessUnit: string;
    saveDisable: boolean;
    requiredToolsList: OpCritRequiredTools[];
    requiredToolChanged: boolean;
    accessType: string;
    toolNum: string;
    userAcceptedWarnings: string[];
    savedDataWarningMsgs: string[][];
    focusId: string;
    ipDto: any;/* TODO: type check */
    screenIsViewOnly: boolean;
    gridState: any;
    customDataEdited: boolean;
    historyGridState: any;
    currentSelectedCommodityRecord: any;

    constructor () {
        super();
        CC.set( this, {} );
        this.clearAll();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
    }

    shouldClear(userData: any): boolean {
        return !userData || !this.businessUnit || this.businessUnit !== userData.businessUnit;
    }

    clearAttachmentBarData() {
        this.allAttachmentBarComponents = [];
        this.allAttachmentBarSettings = [];
    }

    clearRequiredToolDataAndFlags() {
        this.requiredToolChanged = false;
        this.requiredToolsList = [];
    }

    clearQuery() {
        this.queryData = {};
        this.query = {
            "critCode":          null,
            "skillLevel":        null,
            "defectLocation":    null,
            "referenceLocation": null,
            "critDate":          null,
            "whoModified":       null,
            "critStatus":        null,
            "revisionRequired":  undefined,
            "active":            false
        };
    }
    
    clearFlags() {
        this.newQueryExecuted = false;

        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = false;
        this.recordCreationInProcess = false;
        this.doCreateNew = false;
    }

    clearGridData() {
        this.criteriaGridData = [];
        this.originalSelectedListRow = null;
        this.selectedListRow = null;
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.selectedRowIndex = -1;
        this.currentGridResults = [];
    }

    clearHeaderDataAndFlags() {
        this.headerData = {};
        this.allowCopyHeader = false;
        this.doCopyHeader = false;
    }

    clear () { // TODO: previous clear function
        this.clearGridData();
        this.clearHeaderDataAndFlags();
        this.allowCopyWizardInCurrentScreen = false;
    }

    clearAll() { // TODO: my clear function. clear all data
        this.clearHeaderDataAndFlags();
        this.clearGridData();
        this.clearFlags();
        this.clearQuery();
        this.clearRequiredToolDataAndFlags();
        this.clearAttachmentBarData();
        this.headerData = {};

        this.modifiedCritRecord = null;


        this.locus = 'IP';


        this.toolNum = null;
        this.userAcceptedWarnings = [];
        this.savedDataWarningMsgs = [];
        this.focusId = null;
        this.screenIsViewOnly = false;
        this.customDataEdited = false;
    }

    getSelectedListRow () {
        return this.selectedListRow;
    }

    setSelectedListRow ( selectedListRow ) {
        this.selectedListRow = selectedListRow;
    }

    getOriginalGridData(): GridDataType[] {
        return this.criteriaGridData;
    }

    getCurrentGridResults () {
        return this.currentGridResults;
    }

    setCurrentGridResults ( data ) {
        this.currentGridResults = data;
    }

    getSelectedRowIndex(): number {
        return this.currentCritRecordIndex;
    }

    setSelectedRowIndex(index: number): void {
        this.currentCritRecordIndex = index;
    }

    setGridState(state: any): void {
        this.gridState = state;
    }

    getGridState(): any {
        return this.gridState;
    }

    setHistoryGridState(state: any): void {
        this.historyGridState = state;
    }

    getHistoryGridState(): any {
        return this.historyGridState;
    }

    dumpToLog () {
        $log.info( 'specificCalibrationDomain ', CC.get( this ) );
    }
}
