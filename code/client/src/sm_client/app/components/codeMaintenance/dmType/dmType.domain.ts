import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { LocalizationService } from "src/sm_client/app/common/localizationService/localizationService";
import { RelationTabDomainInterface } from "src/sm_client/app/interfaces/relationTabInterfaces/relationTabDomain.interface";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import * as lodash from 'lodash';
import { DmTypeExt } from "src/sm_client/app/common/dataservice/domain/dmTypeExt.model";
import { DmType } from "src/sm_client/app/common/dataservice/domain/dmType.model";
import { dateToFrmtDateYyyyMmDd } from "src/sm_client/app/utils/dateUtils";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type NcTypeDomainEventTypes = 
    'SELECTED_ROW_CHANGED' |
    'CANCEL_DATA' |
    'RECORD_CHANGED' |
    'UI_CONFIG_LANGUAGE_CHANGED' |
    'SAVE_CONFIGURATION';

export interface ExtendedDmType extends Omit<DmType, "revisionDate"> {
    revisionDate?: string|Date;
    requireCompleteCmRecord?: string;
    isAttachmentModified?: string;
    isCommentRevised?: string;
    commentsStringMtsn?: string;
    dmTypeExt?: DmTypeExt
}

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
    dmType: ExtendedDmType;
    editedDMType: ExtendedDmType;
    edited: boolean;
    originalGridData: ExtendedDmType[];
    dmTypeListGridData: ExtendedDmType[];
    validNotificationTemplate: boolean;
    allAttachmentBarComponent: TipAttachmentBarComponent[];
    allAttachmentSettings: TipAttachmentSettings[];
    saveDataWarningModalActive: boolean;
    relationDataEdited: boolean;
    dmTypeOriginal: ExtendedDmType;
    currentRecordIndex: number;
    accessType: string;
    rptHeaderList: string[];
    gridSettings: any;
    autoAssignDocOwnerChanged: boolean;
    isUIConfigLabelEditable: boolean;

    constructor() {
        super();
        this.clear();
    }
    
    onBusinessUnitUpdated(userData: any): void {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return (userData && this.businessUnit !== userData.businessUnit)
    }

    clear(): void {
        this.screenIsViewOnly = false;
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = true;
        this.dmType = {};
        this.editedDMType = {};
        this.edited = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.dmTypeListGridData = [];
        this.validNotificationTemplate = true;
        this.allAttachmentBarComponent = [];
        this.allAttachmentSettings = [];
        this.saveDataWarningModalActive = false;
        this.currentRecordIndex = -1;
        this.rptHeaderList = [];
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
            "revisionDate":              dateToFrmtDateYyyyMmDd(new Date()),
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
                "programValidate":      "O",
                "reqApprRejectReason":  "N",
                "reqApprRejectComment": "N"
            },
            "validateAssignedToDueDateWe": "F",
            "validateAssignedToDueDateWr": "F",
            "requireCommentOnDateExtended": "F",
            "includeInDela": "N"

        };
    }

    setDMType(dmType: ExtendedDmType): void {
        this.dmType = dmType;
        this.dmTypeOriginal = lodash.cloneDeep( dmType );
        this.editedDMType = {};
        this.edited = false;
        this.saveDataDisable = true;
    }

    resetDMType() {
        this.dmType = lodash.cloneDeep(this.dmTypeOriginal);
        this.originalGridData[this.getCurrentRecordIndex()] = this.dmType;
        this.editedDMType = {};
        this.edited = false;
        this.saveDataDisable = true;
        this.createNewDisable = false;
        this.deleteDisable = false;
    }

    //used to set message on save
    setEditedDMType(param: string, value: any): void {
        this.editedDMType[param] = value;
        this.edited = true;
        this.saveDataDisable = false;
        if (param == "autoAssignDocOwner") {
            this.autoAssignDocOwnerChanged = true;
        }
    }

    setDMTypeAndEditedType(param: string, value: any): void {
        this.dmType[param] = value;
        this.setEditedDMType(param, value);
    }

    getOriginalGridData(): ExtendedDmType[] {
        return this.originalGridData;
    }

    getCurrentDmTypeGridResults(): ExtendedDmType[] {
        return this.dmTypeListGridData;
    }

    getCurrentSelectedRecord(): ExtendedDmType {
        return this.dmType;
    }

    getCurrentRecordIndex(): number {
        return this.currentRecordIndex;
    }

    setCurrentGridResults(gridResults: ExtendedDmType[]): void {
        this.dmTypeListGridData = gridResults;
    }

    setCurrentSelectedRecord(record: ExtendedDmType): void {
        this.dmType = record;
    }

    setCurrentRecordIndex(index: number): void {
        this.currentRecordIndex = index;
    }

    setGridSetting(gridSettings): void {
        this.gridSettings = gridSettings;
    }

    getGridSetting(): any { 
        return this.gridSettings;
    }
}