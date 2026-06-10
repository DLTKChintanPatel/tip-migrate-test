import { Injectable, signal, WritableSignal } from "@angular/core";
import { PaginatedGridDomain } from "src/sm_client/app/components/tipBasicComponents/grid/paginatedGrid.domain";
import { ChPwadmin } from "src/sm_client/app/common/dataservice/domain/chPwadmin.model";
import { ChType } from "src/sm_client/app/common/dataservice/domain/ChType.model";
import { ChListDTO } from "src/sm_client/app/common/dataservice/dto/chListDTO.model";
import { ComplaintHandlingDTO } from "src/sm_client/app/common/dataservice/dto/complaintHandlingDTO.model";
import { SupplierContactDTO } from "src/sm_client/app/common/dataservice/dto/supplierContactDTO.model";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { StandardTextFindFormComponent, StandardTextFindFormOkClickEvent } from "src/sm_client/app/components/common/findFormAngular/standardTextFindForm/standardTextFindForm.component";
import { SupplierRestrictionObj } from "../../types/tipBasicTypes";
import { CaPwadmin } from "src/sm_client/app/common/dataservice/domain/caPwadmin.model";
import { NcPwadmin } from "src/sm_client/app/common/dataservice/domain/ncPwadmin.model";
import { ChCca } from "src/sm_client/app/common/dataservice/domain/chCca.model";
import { SfeClock } from "src/sm_client/app/common/dataservice/domain/sfeClock.model";
import { QueryBuilderField, QueryBuilderQueryType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";
import { ReassigneeFindFormComponent, ReassignFindFormReassignEvent } from "src/sm_client/app/components/common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { TipLinkedCaCreationPromptComponent } from "../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.component";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { TipLinkedNcCreationPromptComponent } from "../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.component";
import { ShopFloorWorkOrderItem, ShopFloorOperationInfo } from "../shopFloorExecution/shopFloorExecution.types";
import { ShopFloorExecutionDomain } from "../shopFloorExecution/shopFloorExecution.domain";
import { TipSfeClockComponent } from "src/sm_client/app/components/common/tipSfeClockAngular/tipSfeClock.component";
import { Popup5WhyComponent } from "../5WhyPopup/5WhyPopup.component";
import { UserData } from "src/sm_client/app/common/user/user";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type ChDomaintEvents = "CH_RECORD_CHANGED" 
    | "CH_RECORD_SAVE" 
    | "CH_RECORD_PROCESS" 
    | "CREATE_LINKED_CA" 
    | "CREATE_LINKED_NC"
    | "CUSTOM_DATE_TIME_MODIFIED"
    | "UPDATE_STEP_CH_STATUS"
    | "DATA_SEGMENT_ELEMENT_MODIFIED"
    | "REASSIGN_FIND_FORM_RETURNED"
    | "CH_MODIFY_KEY_DATA_UPDATED"
    | "SET_WARNING_MESS"
    | "STANDARD_TEXT_FIND_FORM_RETURNED"
    | "LOGIN_ID_FIND_FORM_RETURNED"
    | "CANCEL_CH_TYPE_CHANGES"
    | "CH_TYPE_RECORD_CHANGED_CHILD"
    | "CH_SHOW_HISTORY_CHANGED"
    | "RECORD_CHANGED"
    | "SAVE_CONFIGURATION"
    | "LANGUAGE_READY"
    | "UI_CONFIG_LANGUAGE_CHANGED"
    | "RECORD_REFRESHED"
    | "CUSTOMER_PART_VALIDATION_FAILED";

export type FindFormEventPayload = {
    "event": ReassignFindFormReassignEvent | StandardTextFindFormOkClickEvent | LoginIdFindFormEvent;
}

export type WarningMessageType = { 
    fieldName: string; 
    letter: string 
}

@Injectable({
    providedIn: "root"
})

export class ComplaintHandlingDomain extends PaginatedGridDomain<ChListDTO, ChDomaintEvents> implements DomainInterface {

    chType: string;
    chTypeObject: ChType;
    chData: ComplaintHandlingDTO;
    siState: string;
    lockedChsn = signal<number>(0);
    defaultContacts: SupplierContactDTO[];
    pwAdmin: ChPwadmin;
    processEnabled = signal<boolean>(false);
    reassignEnabled = signal<boolean>(false);
    shouldAutoAllocateSerial: boolean;
    isStateFromChUIConfig: boolean;
    keyMap: Map<string, string[]>;
    memoMap: Map<string | number, string>;
    userData: UserData;
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    standardTextFindFormComponent = new LazyLoadedChildHelper<StandardTextFindFormComponent>();
    reassignFindFormComponent = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    linkedCaCreationPrompt = new LazyLoadedChildHelper<TipLinkedCaCreationPromptComponent>();
    linkedNcCreationPrompt = new LazyLoadedChildHelper<TipLinkedNcCreationPromptComponent>();
    loginIdFindFormComponet = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    standartTextAppliesToModule: string;
    supplierRestrictionObj: SupplierRestrictionObj;
    isShopFloorCh: boolean;
    externalCreateFlag: boolean;
    isChUpdating = signal<boolean>(false);
    isChCreating = signal<boolean>(false);
    userHasEditAccess = signal<boolean>(false);
    userHasViewAccessForChType: boolean;
    isProcessing: boolean = false;
    isSaving: boolean = false;
    relatedChTypeAllowsEdit = signal<boolean>(false);
    userCanViewProduct = signal<boolean>(false);
    userCanViewComplaint = signal<boolean>(false);
    userCanViewEvaluation = signal<boolean>(false);
    userCanViewCCA = signal<boolean>(false);
    userCanViewApprovals = signal<boolean>(false);
    userCanViewClosure = signal<boolean>(false);
    lockedByOther = signal<boolean>(false);
    caPwadmin: CaPwadmin;
    ncPwadmin: NcPwadmin;
    causeCorrectiveActions: ChCca[];
    tipSfeClockComponent: TipSfeClockComponent;
    headerInfo: {
        revision?: number;
        chStatus?: string;
        chType?: string;
        chTypeRev?: number;
        whoModified?: string;
        dateModified?: string;
        chWhoResp?: string;
        chSupplier?: string;
        siteCode?: string;
        businessUnit?: string;
        modLinkFrom?: string;
        chnumber?: string;
        chsn?: number;
        chSubscriptionChsn?: number;
        keyDataChsn?: number;
        chDateCreat?: string;
        dateComplaint?: string;
    }
    reassignFindFormSettings: {
        fromModule?: string,
        approvalOnly?:boolean,
        selectionModeMultiple?: boolean,
        supplierRestObj?: SupplierRestrictionObj,
        showCCLoginFld?: boolean,
        parentType?: any;
    } = {}
    recordLockStatusMessage: string;
    externalDomain: ShopFloorExecutionDomain;
    serialsAddedToCh: boolean;
    typeMap: Map<string, string>;
    typeReportList: string[];
    sName: string;
    allAttachmentBarComponents: TipAttachmentBarComponent[] = [];
    popup5WhyComponent = new LazyLoadedChildHelper<Popup5WhyComponent>();
    sfeWorkOrder: ShopFloorWorkOrderItem;
    sfeOperation: ShopFloorOperationInfo;
    sfeClockState: SfeClock;
    isFromChUIConfig: boolean;
    currentNumber = signal<number>(-1);
    stateToReturn: string;
    thisContext: any;
    lastQuery: QueryBuilderQueryType;
    qfQuery: QueryBuilderQueryType;
    sumDelRadioValue: QueryBuilderField = {
        "model":  "SUM",
        "radio1": { "val": "SUM", "display": "SUMMARY", "check": true },
        "radio2": { "val": "DET", "display": "DETAIL", "check": false }
    };

    updateChType: () => void;
    firstLetterAdded: boolean;
    isRecordRefreshing: boolean = false;
    private readonly KEY_NAME = 'compositeKey';

    constructor() {
        super();
        this.clear();
    }

    clear (): void {
        this.initGridStateInfo();
        this.headerInfo = {};
        this.lockedChsn.set(0);
        this.defaultContacts = [];
        this.pwAdmin = {};
        this.processEnabled.set(false);
        this.reassignEnabled.set(false);
        this.shouldAutoAllocateSerial = false;
        this.isStateFromChUIConfig = false;
        this.standartTextAppliesToModule = "";
        this.reassignFindFormSettings = {};
        this.allAttachmentBarComponents = [];
        this.lastQuery = {};
        this.clearRecordSpecificDomainData();
    }

    initGridStateInfo() {
        this.resetGridStateInfo(this.getKeyName());
    }

    getKeyName(): string {
        return this.KEY_NAME;
    }

    clearRecordSpecificDomainData(): void {
        this.chType = "";
        this.chTypeObject = {};
        this.chData = {};
        this.siState = null;
        this.clearMemoText();
    }

    clearOnStateChange(): void {
        this.keyMap = null;
    }

    setPwadmin ( pwadmin: ChPwadmin ): void {
        this.pwAdmin = pwadmin;
    }

    getPwadmin (): ChPwadmin {
        return this.pwAdmin;
    }

    setChData ( result: ComplaintHandlingDTO ): void {
        this.chData = result;
    }

    getChData (): ComplaintHandlingDTO {
        return this.chData;
    }

    setSiStateData ( result: string ): void {
        this.siState = result;
    }

    getSiStateData (): string {
        return this.siState;
    }

    setChType ( type: string ) {
        this.chType = type;
    }

    getChType (): string {
        return this.chType;
    }

    setChTypeObject ( typeObject: ChType ) {
        this.chTypeObject = typeObject;
    }

    getChTypeObject (): ChType {
        return this.chTypeObject;
    }

    setIsStateFromChUIConfig ( value: boolean ) {
        this.isStateFromChUIConfig = value;
    }

    getIsStateFromChUIConfig (): boolean {
        return this.isStateFromChUIConfig;
    }

    getMemoText(keyString: string | number): string {
        if (!this.memoMap) {
            this.memoMap = new Map();
            // TODO: Fix hlog usage - $log.info("new memoMap");
        }
        let retval: string = null;
        if (this.memoMap.has(keyString)) {
            // TODO: Fix hlog usage - $log.info("getMemoText: ", this.memoMap);
            retval = this.memoMap.get(keyString);
        }
        // TODO: Fix hlog usage - $log.info("getMemoText retval: ", retval);
        return retval;
    }

    setMemoText ( keyString: string | number, keyValue: string ): void {
        if (!this.memoMap) {
            this.memoMap = new Map();
            // TODO: Fix hlog usage - $log.info("new memoMap");
        }
        // TODO: Fix hlog usage - $log.info("setMemoText: ", keyString, keyValue);
        this.memoMap.set( keyString, keyValue );
        // TODO: Fix hlog usage - $log.info("setMemoText: ", this.memoMap);
    }

    clearMemoText (): void {
        if (!this.memoMap) {
            this.memoMap = new Map();
            // TODO: Fix hlog usage - $log.info("new memoMap");
        }
        // TODO: Fix hlog usage - $log.info("clearMemoText");
        this.memoMap.clear();
    }

    getProcessEnabled (): boolean {
        return this.processEnabled();
    }

    setProcessEnabled ( processEnabled: boolean ): void {
        this.processEnabled.set(processEnabled);
    }

    getReassignEnabled (): boolean {
        return this.reassignEnabled();
    }

    setReassignEnabled ( reassignEnabled: boolean ): void {
        this.reassignEnabled.set(reassignEnabled);
    }

    objectIsEmpty(obj): boolean {
        return (!obj || Object.keys(obj).length <= 0);
    }

    isTabDisabled (tabName: string): boolean {
        let flg = false;
        if ("chEvaluation" == tabName) {
            flg = !this.objectIsEmpty(this.chTypeObject) && this.chTypeObject.activateWe == "F";
        } else if ("chCauseCorrectiveAction" == tabName) {
            flg = !this.objectIsEmpty(this.chTypeObject) && this.chTypeObject.activateWca == "F";
        } else if ("chApprovals" == tabName) {
            flg = !this.objectIsEmpty(this.chTypeObject) && this.chTypeObject.activateWa == "F";
        } else if ("chClosure" == tabName) {
            flg = !this.objectIsEmpty(this.chTypeObject) && this.chTypeObject.activateWcl == "F";
        }
        return flg;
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

    reassignPromptOkClicked(event: ReassignFindFormReassignEvent) {
        let payload: FindFormEventPayload = {
            "event": event
        }
        this.dispatchEvent("REASSIGN_FIND_FORM_RETURNED", payload);
    }

    standardTextFindFormClickOk(event: StandardTextFindFormOkClickEvent) {
        let payload: FindFormEventPayload = {
            "event": event
        }
        this.dispatchEvent("STANDARD_TEXT_FIND_FORM_RETURNED", payload);
    }

    loginIdFindFormGridClickOK(event: LoginIdFindFormEvent) {
        let payload: FindFormEventPayload = {
            "event": event
        }
        this.dispatchEvent("LOGIN_ID_FIND_FORM_RETURNED", payload);
    }
}