'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { CmType } from 'src/sm_client/app/common/dataservice/domain/cmType.model';
import { LocalizationService } from 'src/sm_client/app/common/localizationService/localizationService';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DomainInterface } from "../../../../../interfaces/domain.interface";

export type CmTypeDomainEventTypes = "CM_TYPE_RECORD_CHANGED" | "CM_SHOW_HISTORY_CHANGED" | "CM_TYPE_RECORD_DELETED" | "UI_CONFIG_LANGUAGE_CHANGED_BROADCAST";

@Injectable({
    providedIn: 'root',
})
export class CmTypeDomain extends EventQueueService<CmTypeDomainEventTypes, any> implements DomainInterface {
    businessUnit: string;
    cmTypeGridData: CmType[];
    cmTypeGridResults: CmType[];
    currentSelectedRecord: CmType;
    currentRecordIndex: number;
    cmTypeGridDataSource: TipGridDataSource<CmType>;
    gridSettings: any;
    savedCmTypeGridData: CmType[];
    savedCmTypeGridResults: CmType[];
    savedCurrentRecordIndex: number;
    savedCurrentSelectedRecord: {};
    savedGridSettings: {};
    currentSelectedRecordOriginalData: CmType;
    showHistory: boolean;
    newRecord: boolean;
    recordEdited: boolean;
    saveDataDisable: boolean;
    isScreenReadOnly: boolean;
    savedIsScreenReadOnly: boolean;
    relationDataEdited: boolean;
    isCommentsUpdated: boolean;
    comments: string;
    get isStyleEngineering(): boolean {
        return this.currentSelectedRecord?.cmStyle === 'engineeringChangeRequest';
    }
    dmNumberReadOnly: boolean = false;
    localizationService: LocalizationService;
    allAttachmentBars: TipAttachmentBarComponent[];
    attachmentSettings: TipAttachmentSettings;

    constructor() {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear() {
        this.clearFlags();
        this.cmTypeGridData = [];
        this.cmTypeGridResults = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = {};
        this.gridSettings = {};
        this.savedCmTypeGridData = [];
        this.savedCmTypeGridResults = [];
        this.savedCurrentRecordIndex = -1;
        this.savedCurrentSelectedRecord = {};
        this.savedGridSettings = {};
        this.currentSelectedRecordOriginalData = {};
        this.showHistory = false;
        this.isScreenReadOnly = false;
        this.savedIsScreenReadOnly = false;
        this.allAttachmentBars = [];
    }

    clearFlags() {
        this.newRecord = false;
        this.recordEdited = false;
        this.saveDataDisable = true;
        this.relationDataEdited = false;
        this.isCommentsUpdated = false;
        this.comments = "";
    }

    getCmTypeGridData() {
        return this.cmTypeGridData;
    }

    setCmTypeGridData(cmTypeGridData: CmType[]) {
        this.cmTypeGridData = cmTypeGridData;
    }

    getCmTypeGridResults() {
        return this.cmTypeGridResults;
    }

    setCmTypeGridResults(cmTypeGridResults: CmType[]) {
        this.cmTypeGridResults = cmTypeGridResults;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord;
    }

    setCurrentSelectedRecord(currentSelectedRecord: CmType) {
        this.currentSelectedRecord = currentSelectedRecord ? currentSelectedRecord : {};
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    isRecordEdited() {
        return this.recordEdited;
    }

    setRecordEdited(recordEdited: boolean) {
        this.recordEdited = recordEdited;
    }

    isNewRecord() {
        return this.newRecord;
    }

    setNewRecord(newRecord: boolean) {
        this.newRecord = newRecord;
    }

    getNewRecord(userData: any): CmType {
        return {
            "cmTypePk":                  0,
            "typeRev":                   0,
            "typeOrder":                 null,
            "defaultDateDue":            20,
            "type":                      "",
            "typeDesc":                  null,
            "cmStyle":                   "standardChangeRequest",
            "autoAssignAuthorWcl":       "F",
            "autoAssignAuthorWa":        "F",
            "activateParallelEmails":    "F",
            "restrictTaskCompletion":    "F",
            "editTaskPlanDateComplete":  "F",
            "loginApprWpAssignee":       null,
            "loginApprWpCcEmail":        null,
            "loginApprWpPriInterCont":   "F",
            "loginApprWclAssignee":      null,
            "loginApprWclCcEmail":       null,
            "loginApprWclPriInterCont":  "F",
            "businessUnit":              userData.businessUnit,
            "whoModified":               userData.login,
            "dateModified":              null,
            "escNotifyNew":              null,
            "escOverdueNew":             null,
            "escNotifyWp":               null,
            "escOverdueWp":              null,
            "escNotifyWa":               null,
            "escOverdueWa":              null,
            "escNotifyWcl":              null,
            "escOverdueWcl":             null,
            "notifiTempltWarnUser":      'Default CM Warn User Template',
            "notifiTempltEscalation":    'Default CM Escalation Template',
            "notifiTempltTaskCompleted": 'Default CM Task Plan Template',
            "notifiTempltReassigned":    'Default CM Reassignment Template',
            "reqTaskActionDueDate":      "F",
            "sendTaskEmailAssigned":     "T",
            "sendTaskEmailApproved":     "T",
            "sendTaskEmailPrior":        "T",
            "sendEmailReassigned":       "T",
            "useEmailForCm":             "T",
            "commentsMtsn":              0,
            "attachmentGrp":             0,
            "forceCmSummary":            "F",
            "snValidate":                "O",
            "pnValidate":                "O",
            "contractValidate":          "O",
            "projectValidate":           "O",
            "poNumberValidate":          "O",
            "programValidate":           "O",
            "customerNumberValidate":    "O",
            "customerNameValidate":      "O",
            "reqlinkedCaClsBefCompCm":   "F",
            "transferTextGenCA":         "T",
            "useCmTypeToCaTypeRel":      "F",
            "usingCaTrace":              "F",
            "reqCategoryCode":           "T",
            "reqChangeClassification":   "T",
            "reqChangeDesc":             "T",
            "reqChangeEffectivity":      "T",
            "reqChangePriority":         "T",
            "reqReasonForChange":        "T",
            "alwVdFromNew":              "T",
            "alwVdFromWp":               "T",
            "alwVdFromWa":               "T",
            "alwVdFromWcl":              "T",
            "alwVdFromCls":              "T",
            "restrictCls":               "F",
            "alwRvrsFromCls":            "F",
            "rvrsCmntPrmpt":             "F",
            "forceReverseComment":       "F",
            "reasCmntPrmpt":             "F",
            "forceReassignComment":      "F",
            "resetEscIfReassign":        "T",
            "limitReassignToAuthor":     "F",
            "lockSupplierFld":           "F",
            "lockPnFld":                 "F",
            "lockContractFld":           "F",
            "lockProjectFld":            "F",
            "lockPoFld":                 "F",
            "lockPlannerFld":            "F",
            "lockProgramFld":            "F",
            "lockCustomerNumber":        "F",
            "lockPoLineFld":             "F",
            "lockSiteCode":              "F",
            "lockBuyerFld":              "F",
            "lockCustomerName":          "F",
            "ownerValidate":             "O",
            "forceChangeDisposition":    "F",
            "validateAssignedToDueDateWp": "F",
            "flowOverSupplier": "T",
            "flowOverPartNumber": "T",
            "flowOverContract": "T",
            "flowOverProject": "T",
            "flowOverPoNumber": "T",
            "flowOverProductGroup": "T",
            "flowOverProgramCode": "T",
            "flowOverPlanner": "T",
            "flowOverCustomer": "T",
            "flowOverProductSubGroup": "T",
            "flowOverManufacturerPartNumber": "T",
            "flowOverPartCriticality": "T",
            "flowOverSalesOrderNumber": "T",
            "flowOverSalesOrderLineNumber": "T",
            "flowOverSiteCode": "T",
            "flowOverBuyer": "T",
            "flowOverPriority": "T",
            "flowOverReleaseNumber": "T",
            "flowOverPartRevision": "T",
            "flowOverCommodityCode": "T",
            "flowOverSummary": "T",
            "flowOverEndUsePartModelNumber": "T",
            "flowOverPartDescription": "T",
            "flowOverPoLineNumber": "T",
            "flowOverChangeDescription": "T",
			"requireCommentOnDateExtended": "F",
        };
    }
}
