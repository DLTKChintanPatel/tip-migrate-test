'use strict'

import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { LocalizationService } from "src/sm_client/app/common/localizationServiceAngular/localizationService";
import { RelationTabDomainInterface } from "src/sm_client/app/interfaces/relationTabInterfaces/relationTabDomain.interface";

export type NcTypeDomainEventTypes = 
    'RECORD_CHANGED' |
    'CANCEL_DATA' |
    'NC_SHOW_HISTORY_CHANGED' | 
    'UI_CONFIG_LANGUAGE_CHANGED' |
    'SAVE_CONFIGURATION';

@Injectable({
    providedIn: 'root',
  })
export class DmTypeDomain extends EventQueueService<NcTypeDomainEventTypes, any> implements DomainInterface, RelationTabDomainInterface {
    businessUnit: string;
    userData: any;
    screenIsViewOnly: boolean;
    createNewDisable: boolean;
    deleteDisable: boolean;
    saveDataDisable: boolean;
    localizationService: LocalizationService;
    dmType: any;
    editedDMType: any;
    dmTypeHist: any;
    dmTypeNameList: any[];
    edited: boolean;
    dispositionCodeList: any[];
    processReportList: any[];
    causeCodeList: any[];
    defectCodeList: any[];
    disCodeList: any[];
    originalGridData: any[];
    dmTypeListGridData: any[];
    validNotificationTemplate: boolean;
    allAttachmentBarSettings: any[];
    saveDataWarningModalActive: boolean;
    relationDataEdited: boolean;
    
    constructor() {
        super();
        this.clear();
    }
    
    onBusinessUnitUpdated(userData: any): void {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

    clear() {
        this.screenIsViewOnly = false;
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = true;
        this.dmType = {};
        this.editedDMType = {};
        this.dmTypeHist = {};
        this.dmTypeNameList = [];
        this.edited = false;
        this.saveDataDisable = true;
        this.dispositionCodeList = [];
        this.processReportList = [];
        this.causeCodeList = [];
        this.defectCodeList = [];
        this.disCodeList = [];
        this.originalGridData = [];
        this.dmTypeListGridData = [];
        this.validNotificationTemplate = true;
        this.allAttachmentBarSettings = [];
        this.saveDataWarningModalActive = false;
    }
    
    /**Call on new DM Type creation */
    setDefaults(userData: any): void {
        this.dmType = {
            "dmTypePk":                  0,
            "dmTypeCode":                "",
            "typeDesc":                  "",
            "typeRestricted":            "R",
            "frequencyType":             null,
            "frequencyNumber":           null,
            "assignAuthOwner":           "O",
            "reqReviewScheduled":        "F",
            "alwViewObsDoc":             "P",
            "alwViewExpReviewDateDoc":   "M",
            "alwViewSupersededDoc":      "P",
            "promptForCommentsReassign": "F",
            "promptForCommentsReverse":  "F",
            "reassignResetEscalation":   "F",
            "escNotifyWe":               null,
            "escNotifyWa":               null,
            "escNotifyWr":               null,
            "escNotifyRel":              null,
            "escOverdueWe":              null,
            "escOverdueWa":              null,
            "escOverdueWr":              null,
            "escOverdueRel":             null,
            "revisedBy":                 userData.loginId,
            "revisionDate":              new Date(),
            "commentsMtsn":              null,
            "attachmentGrp":             0,
            "businessUnit":              userData.businessUnit,
            "revision":                  1,
            "enableLinkedPc":            "F",
            "appliesToDmViewer":         "F",
            "autoReleaseDoc":            "F",
            "autoLinkDoc":               "O",
            "autoAssignDocAuthor":       "F",
            "autoAssignDocOwner":        "",
            "alwVdFromWe":               "F",
            "alwVdFromApp":              "F",
            "alwVdFromWrel":             "F",
            "alwVdFromRel":              "F",
            "autoFillTitle":             "F",
            "autoSaveDoc":               "F",
            "autoProcessFromWe":         "F",
            "usingNcTrace":              "F",
            "forceReassignComment":      "F",
            "forceReverseComment":       "F",
            "forcePriorRevSuperseded":   "F",
            "rptHeader":                 null,
            "contractValidate":          "O",
            "projectValidate":           "O",
            "priorityValidate":          "O",
            "lockProjectFld":            "F",
            "lockContractFld":           "F",
            "lockPriorityFld":           "F",
            "pnValidate":                "O",
            "lockSupersededFld":         "F",
            "useAsFillInTemplate":       "F",
            "useDmTypeToCatRel":         "F",
            "activateSecdDocManagement": "F",
            "alwProcessPrimaryOnly":     "N",
            "alwReleaseSecdOnly":        "F",
            "lockReleaseSecdOnly":       "F",
            "alwEditPeriodicReview":     "M",
            "identifierValidate":        "F",
            "titleValidate":             "F",
            "referencedocValidate":      "F",
            "categoryValidate":          "O",
            "documentrevValidate":       "F",
            "factoryValidate":           "O",
            "editCommentsWoReverse":     "F",
            "editKeywordsWoReverse":     "F",
            "editParentdocWoReverse":    "F",
            "promptForCommentsStatus":   "F",
            "activateParallelEmails":    "F",
            "alwRvrsFromObs":            "F",
            "resetObsStatusToWe":        "F",
            "editTitleWoReverse":        "F",
            "editIdentifierWoReverse":   "F",
            "editAuthorWoReverse":       "F",
            "editOwnerWoReverse":        "F",
            "editDocRevisionWoReverse":  "F",
            "activeViewReleasedNoti":    "F",
            "requireCompleteCmRecord":   "F",
            "dmTypeExt":                 {
                "useEmailForDm":        userData.businessUnitObj.useEmailForDm,
                "notiTempltWarnUser":   'Default DM Escalation Template',
                "notiTempltEscalation": 'Default DM Escalation Template',
                "notiTempltReassigned": 'Default DM Notification Template',
                "requireCompleteCm":    'F',
                "programValidate":      "O"
            }

        };
    }

    setDMType(dmType: any): void {
        this.dmType = dmType;
        this.dmTypeOriginal = angular.copy( dmType );
        this.editedDMType = {};
        this.edited = false;
        this.saveDataDisable = true;
    }

    resetDMType() {
        this.dmType = angular.copy(this.dmTypeOriginal);
        this.editedDMType = {};
        this.edited = false;
        this.saveDataDisable = true;
        this.createNewDisable = false;
        this.deleteDisable = false;
    }

    //used to set message on save
    setEditedDMType(param, value) {
        this.editedDMType[param] = value;
        this.edited = true;
        this.saveDataDisable = false;
    }

    setDMTypeAndEditedType(param, value) {
        this.dmType[param] = value;
        this.setEditedDMType(param, value);
    }

    //if a param change needs to be called outside the current controller, the method is extended here.
    //ex: "activation/general activation -- WCL - waiting close" disables activation/auto-assign/task plan,
    //which in turn alters assignAuthorAfterTaskplan in activation/generalActivation
    autoAssignTaskplanWclEdit() {
        if (this.dmType.autoAssignTaskplanWcl == 'F' && this.dmType.assignAuthorAfterTaskplan == 'T') {
            this.setDMTypeAndEditedType('assignAuthorAfterTaskplan', 'F');
        }
    }

    getSaveDMTypeReqDto() {
        let dmTypeReq = {};
        dmTypeReq.dmTypePk = this.dmType.dmTypePk ? this.dmType.dmTypePk : 0;
        dmTypeReq.typeCode = this.dmType.typeCode;
        dmTypeReq.typeRev = this.dmType.typeRev;
        dmTypeReq.businessUnit = this.dmType.businessUnit;
        for (var prop in this.dmType) {
            if (this.dmType[prop] != this.originalDMType[prop] ) {
                dmTypeReq[prop] = this.dmType[prop];
            }
        }
        let params = {
            "dmType":    dmTypeReq,
            "newDMType": dmTypeReq.dmTypePk ? false : true
        };
        return params;
    }

    saveDMTypeCallback( savedDMType, newDMType ) {
        this.dmType = savedDMType;
        if ( !newDMType ) {
            this.dmTypeListGridData[this.currentRecordIndex] = savedDMType;
        } else {
            this.dmTypeListGridData.push( savedDMType );
            this.currentRecordIndex = this.dmTypeListGridData.length - 1;
        }
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = true;
    }
}