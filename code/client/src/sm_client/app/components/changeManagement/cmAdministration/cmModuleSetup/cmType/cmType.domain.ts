// LINT_TAG 60E62B050DD917882DA05BB63CDFD8D124C7A1DBF495D54BDBA7C120246B533F
'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { CmType } from 'src/sm_client/app/common/dataservice/domain/cmType.model';
import { TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';

export type CmTypeDomainEventTypes = DOMAIN_EVENT_TYPES | "CM_TYPE_RECORD_CHANGED" | "CM_SHOW_HISTORY_CHANGED" | "CM_TYPE_RECORD_DELETED";

@Injectable({
    providedIn: 'root',
})
export class CmTypeDomain extends EventQueueService<CmTypeDomainEventTypes, any> implements DomainInterface {
    businessUnit: string;
    originalGridData: CmType [];
    currentSelectedRecord: CmType;
    currentRecordIndex: number;
    gridSettings: any;
    newRecord: boolean;
    dataGrid: GridComponent;
    recordEdited: boolean;
    
    booleanFields: string[];
    detailedDateFields: string[];
    localizationService: {};
    showHistory: boolean;
    saveDataDisable: boolean;
    isScreenReadOnly: boolean;
    cmTypeGridData: CmType[];
    cmTypeGridResults: CmType[];
    savedIsScreenReadOnly: boolean;
    savedCmTypeGridResults: CmType[];
    savedCurrentRecordIndex: number;
    savedCurrentSelectedRecord: {};
    savedCmTypeGridData: CmType[];
    savedGridSettings: {};
    isCommentsUpdated: boolean;
    comments: string;
    isStyleEngineering: boolean;
    currentSelectedRecordOriginalData: CmType;
    allAttachmentBarSettings: TipAttachmentSettings[];
    relationDataEdited: boolean;
    cmTypeGridDataSource: TipGridDataSource<any>;

    constructor () {
        super();
        this.clear();

        this.booleanFields = this.getBooleanFields();
        this.detailedDateFields = [
            "dateModified",
        ];
        this.localizationService = {};
    }

    getBooleanFields() {
        return [
            "autoAssignAuthorWa",
            "autoAssignAuthorWcl",
            "restrictTaskCompletion",
            "editTaskPlanDateComplete",
            "activateParallelEmails",
            "loginApprWpPriInterCont",
            "loginApprWclPriInterCont",
            "reqlinkedCaClsBefCompCm",
            "useCmTypeToCaTypeRel",
            "restrictCls",
            "alwRvrsFromCls",
            "rvrsCmntPrmpt",
            "forceReverseComment",
            "reasCmntPrmpt",
            "forceReassignComment",
            "limitReassignToAuthor",
            "forceCmSummary",
            "forceChangeDisposition",
            "lockSupplierFld",
            "lockPnFld",
            "lockContractFld",
            "lockProjectFld",
            "lockPoFld",
            "lockPlannerFld",
            "lockProgramFld",
            "lockCustomerNumber",
            "lockPoLineFld",
            "lockSiteCode",
            "lockBuyerFld",
            "sendTaskEmailPrior",
            "transferTextGenCA",
            "reqCategoryCode",
            "reqChangeClassification",
            "reqChangeDesc",
            "reqChangeEffectivity",
            "reqChangePriority",
            "reqDmNumber",
            "reqReasonForChange",
            "alwVdFromNew",
            "alwVdFromWp",
            "alwVdFromWa",
            "alwVdFromWcl",
            "alwVdFromCls",
            "resetEscIfReassign",
            "reqTaskActionDueDate",
            "sendTaskEmailAssigned",
            "sendEmailReassigned",
            "sendTaskEmailApproved",
            "usingCaTrace",
            "useEmailForCm"
        ];
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear() {
        this.showHistory = false;
        this.newRecord = false;
        this.recordEdited = false;
        this.saveDataDisable = true;
        this.isScreenReadOnly = false;
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.cmTypeGridData = [];
        this.cmTypeGridResults = [];
        this.gridSettings = {};

        this.savedIsScreenReadOnly = false;
        this.savedCmTypeGridResults = [];
        this.savedCurrentRecordIndex = 0;
        this.savedCurrentSelectedRecord = {};
        this.savedCmTypeGridData = [];
        this.savedGridSettings = {};
        this.isCommentsUpdated = false;
        this.comments = "";
        this.isStyleEngineering = false;
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.isCommentsUpdated = false;
        this.comments = "";
    }

    createMapSource() {
        this.cmTypeGridDataSource.refreshMapSource();
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentCmTypeGridResults() {
        return this.cmTypeGridResults;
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

    setOriginalGridData(originalGridData: CmType[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentCmTypeGridResults(cmTypeGridResults: CmType[]) {
        this.cmTypeGridResults = cmTypeGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: CmType) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    getNewRecord(userData: any) {
        return { };
    }

    setDataGrid(dataGrid: GridComponent) {
        this.dataGrid = dataGrid;
    }

    getDataGrid() {
        return this.dataGrid;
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
}
