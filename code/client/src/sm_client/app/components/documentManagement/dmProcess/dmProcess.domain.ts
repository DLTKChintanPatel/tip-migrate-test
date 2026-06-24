import { Injectable, signal } from "@angular/core";
import { DmType } from "src/sm_client/app/common/dataservice/domain/dmType.model";
import { TipAttachmentBarComponent } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import lodash from "lodash";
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
import { TipGridConfig } from "../../tipBasicComponents/grid/grid.types";
import { PaginatedGridDomain } from "../../tipBasicComponents/grid/paginatedGrid.domain";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";
import { UserData } from "src/sm_client/app/common/user/user";

export type DmDomainEvents = "SELECTED_ROW_CHANGED" | "DM_CANCEL_CHANGES" | "DM_SAVE_CHANGES" | "DM_PROCESS_SAVE" | "PROCESS_DM" | "RECORD_REFRESHED" | "SET_SCREEN_VIEW_ONLY";

@Injectable({
    providedIn: "root"
})
export class DmProcessDomain extends PaginatedGridDomain<DmDocument, DmDomainEvents> implements DomainInterface{
    dmResults = signal<DmDocument[]>([]);
    dmType = signal<DmType>({});
    currentDmRecordIndex: number;
    currentGridResults = signal<DmDocument[]>([]);
    selectedListRow = signal<DmDocument | null>(null);
    pwAdmin = signal<DmPwadmin>({});
    processEnabled = signal<boolean>(false);
    reassignEnabled = signal<boolean>(false);
    isProcessEnable = signal<boolean>(false);
    createNewDisable = signal<boolean>(false);
    saveDataDisable = signal<boolean>(true);
    screenViewOnly = signal<boolean>(false);
    fracasIdentifierList = signal<string[]>([]);
    lockedDmsn: number;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    sessionVariables = signal<any>(null);
    gridSettings: any;
    loginIdGridData = signal<GApprGroupsToLoginRel[]>([]);
    defaultContacts = signal<SupplierContactDTO[]>([]);
    dmData = signal<ExtendedDmData>({});
    copyDmData = signal<ExtendedDmData>({});
    userData: UserData;
    addCol: any;
    userHasViewAccessDmType: boolean;
    obsoleteDis = signal<boolean>(false);
    supplierRestrictionObj: SupplierRestrictionObj;
    dmCreating: boolean;
    lockedByOther: boolean;
    lastQuery: QueryBuilderQueryType;
    deleteDisable = signal<boolean>(false);
    sName: string;
    recordLockStatusMessage: string;
    startMs: number;
    qfQuery: QueryBuilderQueryType;
    loginIdGridConfig: TipGridConfig<GApprGroupsToLoginRel>;
    reassignFindFormSettings: {
        fromModule?: string,
        approvalOnly?:boolean,
        selectionModeMultiple?: boolean,
        supplierRestObj?: SupplierRestrictionObj,
        showCCLoginFld?: boolean,
        parentType?: any;
        context?: any;
    } = {};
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

    loginIdResolveFunc: Function;
    viewOnlyMethod: Function;
    topicSubscribers: any[] = [];
    isRecordRefreshing: boolean = false;
    isFetchingDmRecord: boolean = false;
    relationDataEdited: boolean = false;
    private readonly ROW_KEY = 'dmDocumentPk';

    constructor() {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: UserData): void {
        this.setUserData(userData)
    }

    setUserData(userData: UserData): void {
        this.userData = userData;
    }

    shouldClear(userData: UserData): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

    /**Call on new DM Type creation */
    setDefaults(userData: UserData, dmRecord: DmDocument, filename: string): void {
        this.clearDmData();
        this.dmData.update(data => {
            data.dmRecord = {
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
                "docRev":                      dmRecord.docRev,
                "docSuperseded":               "F",
                "docTitle":                    dmRecord.docTitle,
                "filename":                    filename,
                "isApprovalAttachmentRevised": "F",
                "isApprovalTextRevised":       "F",
                "isFillInTemplate":            dmRecord.type.useAsFillInTemplate == 'T' ? "T" : "F",
                "isVerified":                  "F",
                "parentDocument":              "F",
                "revision":                    1,
                "revSupersedesPreRev":         "F",
                "statusSecondary":             "F",
                "taskPlanReadyToExecute":      "F",
                "dmStatus":                    "WE",
                "dmTypeCode":                  dmRecord.type.dmTypeCode,
                "documentRevision":            dmRecord.documentRevision,
                "whoResp":                     userData.loginId,
                "deptNumber":                  userData.deptResp,
                "factoryCode":                 dmRecord.factoryCode ? dmRecord.factoryCode : null,
                "programCode":                 dmRecord.programCode ? dmRecord.programCode : null,
                "location":                    dmRecord.location ? dmRecord.location : null,
                "dmDocumentToKeywordList":     []
            };
            if (dmRecord.type.autoAssignDocAuthor === "T") {
                data.dmRecord.docAuthor = userData.loginId;
            }
            data.dmRecord.whoModified = userData.loginId;
            if (dmRecord.type.autoAssignDocOwner) {
                data.dmRecord.owner = dmRecord.type.autoAssignDocOwner;
            }
            if (dmRecord.type.autoFillTitle === "T") {
                data.dmRecord.docTitle = filename;
            }
            data.dmType = dmRecord.type;
            if (dmRecord.type.autoLinkDoc != "O") {
                if (dmRecord.type.autoLinkDoc === "A") {
                    data.dmRecord.docLinkFrom = "AM";
                    data.dmRecord.docLinkSn = dmRecord.docLinkSn;
                } else if (dmRecord.type.autoLinkDoc === "R") {
                    data.dmRecord.docLinkFrom = "RI";
                    data.dmRecord.docLinkSn = dmRecord.docLinkSn;
                    data.dmRecord.risn = dmRecord.risn;
                    data.dmRecord.poNumber = dmRecord.poNumber ?? null;
                    data.dmRecord.poLine = dmRecord.poLine ?? null;
                    data.dmRecord.releaseNum = dmRecord.releaseNum ?? 0;
                } else if (dmRecord.type.autoLinkDoc === "P") {
                    data.dmRecord.poNumber = "PO";
                    data.dmRecord.poNumber = dmRecord.poNumber;
                    data.dmRecord.poLine = dmRecord.poLine;
                    data.dmRecord.releaseNum = dmRecord.releaseNum ?? 0;
                }
            }
            return data;
        });
    }

    clear(): void {
        this.dmType.set({});
        this.dmData.set({});
        this.dmResults.set([]);
        this.currentDmRecordIndex = 0;
        this.currentGridResults.set([]);
        this.selectedListRow.set(null);
        this.pwAdmin.set({});
        this.processEnabled.set(false);
        this.reassignEnabled.set(false);
        this.fracasIdentifierList.set([]);
        this.lockedDmsn = 0;
        this.isProcessEnable.set(false);
        this.createNewDisable.set(false);
        this.saveDataDisable.set(true);
        this.screenViewOnly.set(false);
        this.allAttachmentBarComponents = [];
        this.sessionVariables.set(null);
        this.gridSettings = {};
        this.loginIdGridData.set([]);
        this.defaultContacts.set([]);
        this.obsoleteDis.set(false);
        this.deleteDisable.set(false);

        this.setDmData({});
        this.initGridStateInfo();
    }

    clearDmData(): void {
        this.dmData.set(this.getDefaultDmData());
    }

    getDefaultDmData(): ExtendedDmData {
        return {
            dmRecord:     {},
            approvals:    [],
            childDocs:    [],
            customers:    [],
            suppliers:    [],
            items:        [],
            releasedList: [],
            history:      [],
            keyword:      [],
            dmType:       {}
        };
    }

    setDmData(data: ExtendedDmData): void {
        // Merge defaults with incoming data, replacing null/undefined with defaults
        const mergedData = lodash.mergeWith(this.getDefaultDmData(), data, (objValue, srcValue) => {
            return srcValue ?? objValue;
        });
        this.dmData.set(mergedData);
        this.copyDmData.set(lodash.cloneDeep(mergedData));
    }

    //for when only certain screens are updated and not all data is returned
    makeDmCopy(): void {
        this.copyDmData.set(lodash.cloneDeep(this.dmData()));
    }

    resetDmData(): void {
        this.clearDmData();
        const copyData = this.copyDmData();
        if (copyData) {
            let data = lodash.cloneDeep(copyData);
            this.setDmData(data);
        }
    }

    setPwadmin(pwadmin: DmPwadmin): void {
        this.pwAdmin.set(pwadmin);
    }

    getPwadmin(): DmPwadmin {
        return this.pwAdmin();
    }

    getDmType (){
        return this.dmData().dmType;
    }

    setCurrentGridResults(results: DmDocument[]): void {
        this.currentGridResults.set(results);
    }

    getCurrentGridResults(): DmDocument[] {
        return this.currentGridResults();
    }

    getSelectedListRow(): DmDocument | null {
        return this.selectedListRow();
    }

    setSelectedListRow(selectedListRow: DmDocument | null): void {
        this.selectedListRow.set(selectedListRow);
    }

    setCurrentRecordIndex(index: number): void {
        this.currentDmRecordIndex = index;
    }

    getCurrentRecordIndex(index: number): number {
        return this.currentDmRecordIndex;
    }

    getOriginalGridData(): DmDocument[] {
        return this.dmResults();
    }

    setGridSetting(): any {
        return this.gridSettings;
    }

    getProcessEnabled(): boolean {
        return this.processEnabled();
    }

    setProcessEnabled(processEnabled: boolean): void {
        this.processEnabled.set(processEnabled);
    }

    getReassignEnabled(): boolean {
        return this.reassignEnabled();
    }

    setReassignEnabled(reassignEnabled: boolean): void  {
        this.reassignEnabled.set(reassignEnabled);
    }

    setSessionVariables(data: any): void  {
        this.sessionVariables.set(data);
    }

    getSessionVariables(): any {
        return this.sessionVariables();
    }

    setScreenViewOnly(data: boolean): void  {
        this.screenViewOnly.set(data);
    }

    getScreenViewOnly(): boolean {
        return this.screenViewOnly();
    }

    initGridStateInfo() {
		this.resetGridStateInfo(this.ROW_KEY);
    }

    updateRelationDataEditFlag(newState: boolean): void {
        this.relationDataEdited = newState;
        this.saveDataDisable.set(!newState);
    }

}
