// LINT_TAG EC37660AEA8D1C69A521D4194273DC9AA4E0123FE0CF697AA0B7F275C4AC9570
'use strict';
import { Injectable } from '@angular/core';
// TODO: Fix hlog import - import $log from "hlog";
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { GtCalCriteria } from 'src/sm_client/app/common/dataservice/domain/gtCalCriteria.model';
import { IpCriteria } from 'src/sm_client/app/common/dataservice/domain/ipCriteria.model';
import { OpCritRequiredTools } from 'src/sm_client/app/common/dataservice/domain/opCritRequiredTools.model';
import { GtCalCriteriaSpecificCalibrationRequestDTO } from 'src/sm_client/app/common/dataservice/dto/gtCalCriteriaSpecificCalibrationRequestDTO.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { AssetNumberFindFormComponent, AssetNumberFindFormResponseType } from 'src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DomainInterface } from "../../../interfaces/domain.interface";

const CC = new WeakMap();

export type SpecificCalibrationDomainEventType = 
    'CRIT_RECORD_CHANGED_OR_SAVED_OR_CANCELED' |
    'UPDATE_DOMAIN_OBJ' |
    'CREATE_NEW_CRIT' |
    'LANGUAGE_READY' |
    'COMMODITY_RECORD_CHANGED' |
    'ASSET_NUMBER_FIND_FORM_GRID_CLICK_OK'
;

export type GtCalCriteriaSpecificCalibrationRequestDTOExt = 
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

export type GtCalCriteriaExt = 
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
    userData: any;
    criteriaGridData: GtCalCriteriaExt[];
    selectedListRow: GtCalCriteriaExt;
    currentCritRecordIndex: number;
    currentRecordIndex: number;
    currentGridResults: GtCalCriteriaExt[];
    headerData: GtCalCriteriaExt;
    modifiedCritRecord: GtCalCriteriaSpecificCalibrationRequestDTOExt;
    locus: string;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    allowCopyHeader: boolean;
    doCopyHeader: boolean;
    allowCopyWizardInCurrentScreen: boolean;
    query: IpCriteria;
    businessUnit: string;
    saveDisable: boolean;
    requiredToolsList: OpCritRequiredTools[];
    requiredToolChanged: boolean;
    accessType: string;
    toolNum: string;
    userAcceptedWarnings: string[];
    savedDataWarningMsgs: string[][];
    focusId: string;
    ipDto: any;
    screenIsViewOnly: boolean;
    gridState: any;
    customDataEdited: boolean;
    historyGridState: any;
    assetNumberFindFormOpenedFrom: string;
    instructionsAttachmentComponent: TipAttachmentBarComponent;
    dmTemplateAttachmentComponent: TipAttachmentBarComponent;
    buIndependent: boolean;
    queryActiveRecords: boolean;

    assetNumberFindFormComponent = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();

    constructor () {
        super();
        this.buIndependent = false;
        CC.set( this, {} );
        this.clearAll();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
    }

    shouldClear(userData: any): boolean {
        return !userData || !this.businessUnit || this.businessUnit !== userData.businessUnit;
    }

    clearAttachmentBarData(): void {
        this.allAttachmentBarComponents = [];
    }

    clearRequiredToolDataAndFlags(): void {
        this.requiredToolChanged = false;
        this.requiredToolsList = [];
    }

    clearQuery(): void {
        this.queryData = {};
        this.userData = {};
        this.query = {
            "critCode":          null,
            "skillLevel":        null,
            "defectLocation":    null,
            "referenceLocation": null,
            "critDate":          null,
            "whoModified":       null,
            "critStatus":        null,
        };
    }

    clearQueryData(): void {
        this.queryData = {
            "toolNum":               "",
            "skillLevel":            "",
            "classification":        "",
            "critCode":              "",
            "critDesc":              "",
            "newArticle":            undefined,
            "calArticle":            undefined,
            "appliesToPmNewArticle": undefined,
            "appliesToPmQuarterly":  undefined,
            "appliesToPmUses":       undefined,
            "appliesToPmWeekly":     undefined,
            "appliesToPmSemiAnnual": undefined,
            "appliesToPmMonthly":    undefined,
            "appliesToPmAnnual":     undefined,
            "active":                true,
        };
        this.userData = {
            "toolNum":               "",
            "skillLevel":            "",
            "classification":        "",
            "critCode":              "",
            "critDesc":              "",
            "newArticle":            undefined,
            "calArticle":            undefined,
            "appliesToPmNewArticle": undefined,
            "appliesToPmQuarterly":  undefined,
            "appliesToPmUses":       undefined,
            "appliesToPmWeekly":     undefined,
            "appliesToPmSemiAnnual": undefined,
            "appliesToPmMonthly":    undefined,
            "appliesToPmAnnual":     undefined,
            "active":                true,
        };
    }
    
    clearFlags(): void {
        this.newQueryExecuted = false;

        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = false;
        this.recordCreationInProcess = false;
        this.doCreateNew = false;
    }

    clearGridData(): void {
        this.criteriaGridData = [];
        this.selectedListRow = null;
        this.currentCritRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
    }

    clearHeaderDataAndFlags(): void {
        this.headerData = {};
        this.allowCopyHeader = false;
        this.doCopyHeader = false;
    }

    clear (): void { // previous clear function
        this.clearGridData();
        this.clearHeaderDataAndFlags();
        this.allowCopyWizardInCurrentScreen = false;
    }

    clearAll(): void { // clear all data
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

    assetNumberFindFormGridClickOK(response: AssetNumberFindFormResponseType) {
        this.dispatchEvent('ASSET_NUMBER_FIND_FORM_GRID_CLICK_OK', {response});
    }

    getSelectedListRow (): GtCalCriteriaExt {
        return this.selectedListRow;
    }

    setSelectedListRow ( selectedListRow: GtCalCriteriaExt ): void {
        this.selectedListRow = selectedListRow;
    }

    getOriginalGridData(): GtCalCriteriaExt[] {
        return this.criteriaGridData;
    }

    getCurrentGridResults (): GtCalCriteriaExt[] {
        return this.currentGridResults;
    }

    setCurrentGridResults ( data: GtCalCriteriaExt[] ): void {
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
        // TODO: Fix hlog usage - $log.info( 'specificCalibrationDomain ', CC.get( this ) );
    }

    isBuIndependent() {
        return this.buIndependent;
    }
}
