import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { DmType } from "src/sm_client/app/common/dataservice/domain/dmType.model";
import { TipAttachmentBarComponent } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import lodash from "lodash";
import $log from 'hlog';
import { ReassigneeFindFormComponent } from "../../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "../../common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { AuditFindFormComponent, AuditFindFormEvent } from "../../common/findFormAngular/auditFindForm/auditFindForm.component";
import { ReceiverFindFormComponent, ReceiverFindFormEvent } from "../../common/findFormAngular/receiverFindForm/receiverFindForm.component";
import { PoNumberFindFormComponent, PoNumberFindFormEvent } from "../../common/findFormAngular/poNumberFindForm/poNumberFindForm.component";
import { LocationFindFormComponent, LocationFindFormEvent } from "../../common/findFormAngular/locationFindForm/locationFindForm.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipInfoDrilldownComponent } from "../../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { SupplierRestrictionObj } from "src/sm_client/app/types/tipBasicTypes";
import { DmPwadmin } from "src/sm_client/app/common/dataservice/domain/dmPwadmin.model";
import { DmDocument } from "src/sm_client/app/common/dataservice/domain/dmDocument.model";
import { ExtendedDmData } from "./dmProcessCommon.controller";
import { GApprGroupsToLoginRel } from "src/sm_client/app/common/dataservice/domain/gApprGroupsToLoginRel.model";
import { SupplierContactDTO } from "src/sm_client/app/common/dataservice/dto/supplierContactDTO.model";
import { QueryBuilderQueryType } from "../../tipBasicComponents/query-builder/query-builder.types";

export type DmDomainEvents = "SELECTED_ROW_CHANGED" | "DM_CANCEL_CHANGES" | "DM_SAVE_CHANGES" | "DM_PROCESS_SAVE" | "PROCESS_DM";


@Injectable({
    providedIn: "root"
})
export class DmProcessDomain extends EventQueueService<DmDomainEvents,any> implements DomainInterface{
    dmResults: DmDocument[];
    dmType: DmType;
    dmSerailMasterList: any;
    currentDmRecordIndex: number;
    currentGridResults: DmDocument[];
    selectedListRow: DmDocument;
    pwAdmin: DmPwadmin;
    processEnabled: boolean;
    reassignEnabled: boolean;
    isProcessEnable: boolean;
    createNewDisable: boolean;
    saveDataDisable: boolean;
    screenViewOnly: boolean;
    fracasIdentifierList: any[];
    lockedDmsn: number;
    filenameUpload: any;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    sessionVariables: any;
    gridSettings: any;
    loginIdGridData: GApprGroupsToLoginRel[];
    defaultContacts: SupplierContactDTO[];
    loginIdDefer: any;
    dmData: ExtendedDmData;
    copyDmData: ExtendedDmData;
    userData: any;
    dmRecord: any;
    memoMap: Map<string, any>;
    userHasViewAccessDmType: boolean;
    obsoleteDis: boolean;
    supplierRestrictionObj: SupplierRestrictionObj;
    dmCreating: boolean;
    lockedByOther: boolean;
    lastQuery: any;
    deleteDisable: boolean;
    sName: string;
    recordLockStatusMessage: string;
    startMs: number;
    qfQuery: QueryBuilderQueryType;
    reassignFindFormSettings: {
        fromModule?: string,
        approvalOnly?:boolean,
        selectionModeMultiple?: boolean,
        supplierRestObj?: SupplierRestrictionObj,
        showCCLoginFld?: boolean,
        parentType?: any;
        context?: any;
    } = {}
    updateDmType: () => void;
    openZoomMemoForm: () => void;
    loginIdFindFormOkMethod: ($event: LoginIdFindFormEvent) => void;
    auditFindFormOkMethod: ($event: AuditFindFormEvent) => void;
    receiverFindFormOkMethod: ($event: ReceiverFindFormEvent) => void;
    poNumberFindFormOkMethod: ($event: PoNumberFindFormEvent) => void;
    locationFindFormGridClickOKMethod: ($event: LocationFindFormEvent) => void;
    isFromUIConfiguration: boolean;
    ignoreUrl: boolean;
    doNotWarnOnCheckout: boolean;

    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    reassignFindForm = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    auditFindForm = new LazyLoadedChildHelper<AuditFindFormComponent>();
    receiverFindForm = new LazyLoadedChildHelper<ReceiverFindFormComponent>();
    poNumberFindForm = new LazyLoadedChildHelper<PoNumberFindFormComponent>();
    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    relationDataEdited: boolean;
    findFormLoaded: any;
    
    constructor() {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any): void {
        this.setUserData(userData)
    }

    setUserData(userData: any): void {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

    /**Call on new DM Type creation */
    setDefaults(userData: any, dmType: any, filename: string): void {
        this.clearDmData();
        this.dmData.dmRecord = {
            "allowViewFromPortal":         "F",
            "alwEditPeriodicReviewC":      "F",
            "alwReleaseSecdOnly":          "F",
            "attachGrpAppr":               0,
            "attachGrpEval":               0,
            "attachGrpRel":                0,
            "businessUnit":                userData.businessUnit,
            "detailTaskPlanReq":           "F",
            "dmrsn":                       0,
            "dmrsnSecondary":              0,
            "dmsn":                        0,
            "dmDocumentPk":                0,
            "docLinkActive":               "F",
            "docRev":                      dmType.docRev,
            "docSuperseded":               "F",
            "docTitle":                    dmType.docTitle,
            "filename":                    filename,
            "isApprovalAttachmentRevised": "F",
            "isApprovalTextRevised":       "F",
            "isFillInTemplate":            dmType.type.useAsFillInTemplate == 'T' ? "T" : "F",
            "isVerified":                  "F",
            "parentDocument":              "F",
            "revision":                    1,
            "revSupersedesPreRev":         "F",
            "statusSecondary":             "F",
            "taskPlanReadyToExecute":      "F",
            "dmStatus":                    "WE",
            "dmTypeCode":                  dmType.type.dmTypeCode,
            "documentRevision":            dmType.documentRevision,
            "whoResp":                     userData.loginId,
            "factoryCode":                 dmType.factoryCode ? dmType.factoryCode : null,
            "programCode":                 dmType.programCode ? dmType.programCode : null,
            "location":                    dmType.location ? dmType.location : null,
            "dmDocumentToKeywordList":     []
        };
        if (dmType.type.autoAssignDocAuthor === "T") {
            this.dmData.dmRecord.docAuthor = userData.loginId;
        }
        this.dmData.dmRecord.whoModified = userData.loginId;
        if (dmType.type.autoAssignDocOwner) {
            this.dmData.dmRecord.owner = dmType.type.autoAssignDocOwner;
        }
        if (dmType.type.autoFillTitle === "T") {
            this.dmData.dmRecord.docTitle = filename;
        }
        this.dmData.dmType = dmType.type;
        if (dmType.type.autoLinkDoc != "O") {
            if (dmType.type.autoLinkDoc === "A") {
                this.dmData.dmRecord.docLinkFrom = "AM";
                this.dmData.dmRecord.docLinkSn = dmType.docLinkSn;
            } else if (dmType.type.autoLinkDoc === "R") {
                this.dmData.dmRecord.docLinkFrom = "RI";
                this.dmData.dmRecord.docLinkSn = dmType.docLinkSn;
                this.dmData.dmRecord.risn = dmType.risn;
                this.dmData.dmRecord.poNumber = dmType.poNumber ? dmType.poNumber : null;
                this.dmData.dmRecord.poLine = dmType.poLine ? dmType.poLine : null;
                this.dmData.dmRecord.releaseNum = dmType.releaseNum ? dmType.releaseNum : 0;
            } else if (dmType.type.autoLinkDoc === "P") {
                this.dmData.dmRecord.poNumber = "PO";
                this.dmData.dmRecord.poNumber = dmType.poNumber;
                this.dmData.dmRecord.poLine = dmType.poLine;
                this.dmData.dmRecord.releaseNum = dmType.releaseNum ? dmType.releaseNum : 0;
            }
        }
    }

    clear(): void {
        this.dmType = {};
        this.dmData = {};
        this.dmRecord = {};
        this.dmSerailMasterList = {};
        this.clearMemoText();
        this.dmResults = [];
        this.dmType = {};
        this.dmSerailMasterList = {};
        this.currentDmRecordIndex = 0;
        this.currentGridResults = [];
        this.selectedListRow = null;
        this.pwAdmin = null;
        this.processEnabled = false;
        this.reassignEnabled = false;
        this.fracasIdentifierList = [];
        this.lockedDmsn = 0;
        this.isProcessEnable = false;
        this.createNewDisable = false;
        this.saveDataDisable = true;
        this.filenameUpload = null;
        this.screenViewOnly = false;
        this.allAttachmentBarComponents = [];

        this.sessionVariables = null;
        this.gridSettings = {};
        this.loginIdGridData = [];
        this.defaultContacts = [];
        this.loginIdDefer = null;

        this.dmData = {
            "dmRecord":     {},
            "approvals":    [],
            "childDocs":    [],
            "customers":    [],
            "suppliers":    [],
            "items":        [],
            "released":     null,
            "releasedList": [],
            "history":      [],
            "keyword":      [],
            "dmType":       {}
        };

        this.copyDmData = null;
    }

    clearDmData(): void {
        this.dmData = {
            "dmRecord":     {},
            "approvals":    [],
            "childDocs":    [],
            "customers":    [],
            "suppliers":    [],
            "items":        [],
            "released":     null,
            "releasedList": [],
            "history":      [],
            "keyword":      [],
            "dmType":       {}
        };
    }

    setDmData(data: ExtendedDmData): void {
        this.dmData = data;
        if (!this.dmData.dmType) {
            this.dmData.dmType = {}; 
        }
        this.copyDmData = lodash.cloneDeep(data);
    }

    //for when only certain screens are updated and not all data is returned
    makeDmCopy(): void {
        this.copyDmData = lodash.cloneDeep(this.dmData);
    }

    resetDmData(): void {
        this.clearDmData();
        if (this.copyDmData) {
            let data = lodash.cloneDeep(this.copyDmData);
            this.setDmData(data);
        }
    }

    setPwadmin(pwadmin: DmPwadmin): void {
        this.pwAdmin = pwadmin;
    }

    getPwadmin(): DmPwadmin {
        return this.pwAdmin;
    }

    setCurrentGridResults(results: DmDocument[]): void {
        this.currentGridResults = results;
    }

    getCurrentGridResults(): DmDocument[] {
        return this.currentGridResults;
    }

    getSelectedListRow(): any {
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow): void {
        this.selectedListRow = selectedListRow;
    }

    setCurrentRecordIndex(index: number): void {
        this.currentDmRecordIndex = index;
    }

    getCurrentRecordIndex(index: number): number {
        return this.currentDmRecordIndex;
    }

    getOriginalGridData(): DmDocument[] {
        return this.dmResults;
    }

    setGridSetting(): any {
        return this.gridSettings;
    }

    getMemoText(keyString: string): any {
        if (!this.memoMap) {
            this.memoMap = new Map();
            $log.info("new memoMap");
        }
        let retval = null;
        if (this.memoMap.has(keyString)) {
            $log.info("getMemoText: ", this.memoMap);
            retval = this.memoMap.get(keyString);
        }
        $log.info("getMemoText retval: ", retval);
        return retval;
    }

    setMemoText(keyString: string, keyValue: any): void {
        if (!this.memoMap) {
            this.memoMap = new Map();
            $log.info("new memoMap");
        }
        $log.info("setMemoText: ", keyString, keyValue);
        this.memoMap.set(keyString, keyValue);
        $log.info("setMemoText: ", this.memoMap);
    }

    clearMemoText(): void {
        if (!this.memoMap) {
            this.memoMap = new Map();
            $log.info("new memoMap");
        }
        $log.info("clearMemoText");
        this.memoMap.clear();
    }

    getProcessEnabled(): boolean {
        return this.processEnabled;
    }

    setProcessEnabled(processEnabled: boolean): void {
        this.processEnabled = processEnabled;
    }

    getReassignEnabled(): boolean {
        return this.reassignEnabled;
    }

    setReassignEnabled(reassignEnabled: boolean): void  {
        this.reassignEnabled = reassignEnabled;
    }

    setSessionVariables(data: any): void  {
        this.sessionVariables = data;
    }

    getSessionVariables(): any {
        return this.sessionVariables;
    }

    setScreenViewOnly(data: boolean): void  {
        this.screenViewOnly = data;
    }

    getScreenViewOnly(): boolean {
        return this.screenViewOnly;
    }

}
