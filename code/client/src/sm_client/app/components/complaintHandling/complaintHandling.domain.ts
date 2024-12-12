import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { ChIdentification } from "../../common/dataservice/domain/chIdentification.model";
import { ChPwadmin } from "../../common/dataservice/domain/chPwadmin.model";
import { ChSerialMaster } from "../../common/dataservice/domain/chSerialMaster.model";
import { ChType } from "../../common/dataservice/domain/ChType.model";
import { ChListDTO } from "../../common/dataservice/dto/chListDTO.model";
import { ComplaintHandlingDTO } from "../../common/dataservice/dto/complaintHandlingDTO.model";
import { SupplierContactDTO } from "../../common/dataservice/dto/supplierContactDTO.model";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import $log from 'hlog';
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { TipInfoDrilldownComponent } from "../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { StandardTextFindFormComponent, StandardTextFindFormOkClickEvent } from "../common/findFormAngular/standardTextFindForm/standardTextFindForm.component";
import { SupplierRestrictionObj } from "../../types/tipBasicTypes";
import { CaPwadmin } from "../../common/dataservice/domain/caPwadmin.model";
import { NcPwadmin } from "../../common/dataservice/domain/ncPwadmin.model";
import { ChCca } from "../../common/dataservice/domain/chCca.model";
import { SfeClock } from "../../common/dataservice/domain/sfeClock.model";
import { QueryBuilderField, QueryBuilderQueryType } from "../tipBasicComponents/query-builder/query-builder.types";
import { ReassigneeFindFormComponent, ReassignFindFormReassignEvent } from "../common/findFormAngular/reassigneeFindForm/reassigneeFindForm.component";
import { TipLinkedCaCreationPromptComponent } from "../tipProcessComponents/tip-linked-ca-creation-prompt/tip-linked-ca-creation-prompt.component";
import { LoginIdFindFormComponent, LoginIdFindFormEvent } from "../common/findFormAngular/loginIdFindForm/loginIdFindForm.component";
import { TipLinkedNcCreationPromptComponent } from "../tipProcessComponents/linkedNcCreationPrompt/linkedNcCreationPrompt.component";
import { ShopFloorWorkOrderItem, ShopFloorOperationInfo } from "../shopFloorExecution/shopFloorExecution.types";
import { ShopFloorExecutionDomain } from "../shopFloorExecution/shopFloorExecution.domain";
import { TipSfeClockComponent } from "../common/tipSfeClockAngular/tipSfeClock.component";
import { Popup5WhyComponent } from "../5WhyPopup/5WhyPopup.component";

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
    | "RECORD_REFRESHED";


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

export class ComplaintHandlingDomain extends EventQueueService<ChDomaintEvents, any> implements DomainInterface {

    chResults: ChListDTO[];
    currentChRecordIndex: number;
    currentGridResults: ChListDTO[];
    chType: string;
    chTypeObject: ChType;
    chData: ComplaintHandlingDTO;
    siState: string;
    chRecord: ChIdentification;
    lockedChsn: number;
    allAttachmentBarSettings: TipAttachmentSettings[];
    defaultContacts: SupplierContactDTO[];
    chSerialMasterList: ChSerialMaster[];
    isChNonTraceble: boolean;
    isChLotControlled: boolean;
    isChSerialized: boolean;
    highestLetter: string;
    selectedListRow: ChListDTO;
    selectedRows: ChListDTO[];
    pwAdmin: ChPwadmin;
    processEnabled: boolean;
    reassignEnabled: boolean;
    shouldAutoAllocateSerial: boolean;
    isStateFromChUIConfig: boolean;
    keyMap: Map<string, string[]>;
    memoMap: Map<string | number, string>;
    userData: any;
    infoDrillDownComponent = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    standardTextFindFormComponent = new LazyLoadedChildHelper<StandardTextFindFormComponent>();
    reassignFindFormComponent = new LazyLoadedChildHelper<ReassigneeFindFormComponent>();
    linkedCaCreationPrompt = new LazyLoadedChildHelper<TipLinkedCaCreationPromptComponent>();
    linkedNcCreationPrompt = new LazyLoadedChildHelper<TipLinkedNcCreationPromptComponent>();
    loginIdFindFormComponet = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    standartTextAppliesToModule: string;
    startMs: number;
    supplierRestrictionObj: SupplierRestrictionObj;
    isShopFloorCh: boolean;
    externalCreateFlag: boolean;
    isChUpdating: boolean;
    isChCreating: boolean;
    userHasEditAccess: boolean;
    userHasViewAccessForChType: boolean;
    relatedChTypeAllowsEdit: boolean;
    userCanViewProduct: boolean;
    userCanViewComplaint: boolean;
    userCanViewEvaluation: boolean;
    userCanViewCCA: boolean;
    userCanViewApprovals: boolean;
    userCanViewClosure: boolean;
    lockedByOther: boolean;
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
    findFormLoaded: {
        tiplinkednccreationprompt?: boolean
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
    rowCount: number;
    typeReportList: string[];
    sName: string;
    allAttachmentBarComponents: TipAttachmentBarComponent[] = [];
    popup5WhyComponent = new LazyLoadedChildHelper<Popup5WhyComponent>();
    sfeWorkOrder: ShopFloorWorkOrderItem;
    sfeOperation: ShopFloorOperationInfo;
    sfeClockState: SfeClock;
    isFromChUIConfig: boolean;
    currentNumber: number;
    stateToReturn: string;
    listGridLoadModule: string;
    thisContext: any;

    lastQuery: QueryBuilderQueryType;
    qfQuery: QueryBuilderQueryType;
    query: QueryBuilderQueryType;
    sumDelRadioValue: QueryBuilderField = {
        "model":  "SUM",
        "radio1": { "val": "SUM", "display": "SUMMARY", "check": true },
        "radio2": { "val": "DET", "display": "DETAIL", "check": false }
    };

    updateChType: () => void;
    allTextFieldOf5WhyPopupPopulated: any;
    firstLetterAdded: boolean;
    isRecordRefreshing: boolean = false;


    constructor() {
        super();
        this.clear();
    }


    dumpToLog () {
        /*
        angular.forEach(this.getTcData(), (value,key) => {
            $log.info('ipDomain [',key,'] [',value,']');
        });
        */
    }

    clear (): void {
        // this.setChList({});
        // this.setChData({});3
        this.chResults = [];
        this.headerInfo = {};
        this.currentChRecordIndex = 0;
        this.currentGridResults = [];
        this.lockedChsn = 0;
        this.allAttachmentBarSettings = [];
        this.defaultContacts = [];
        this.selectedListRow = null;
        this.pwAdmin = {};
        this.processEnabled = false;
        this.reassignEnabled = false;
        this.shouldAutoAllocateSerial = false;
        this.isStateFromChUIConfig = false;
        this.standartTextAppliesToModule = "";
        this.reassignFindFormSettings = {};
        this.allAttachmentBarComponents = [];
        this.clearRecordSpecificDomainData();
        this.clearFindFormObject();
        this.allTextFieldOf5WhyPopupPopulated = false;
    }

    clearRecordSpecificDomainData(): void {
        this.chType = "";
        this.chTypeObject = {};
        this.chData = {};
        this.siState = null;
        this.chRecord = {};
        this.chSerialMasterList = [];
        this.isChNonTraceble = false;
        this.isChLotControlled = false;
        this.isChSerialized = false;
        this.highestLetter = '';
        this.clearMemoText();
    }

    //TODO: This method should be removed after all the dependent find form and components get migrated to angular
    clearFindFormObject() {
        this.findFormLoaded = {
            tiplinkednccreationprompt: false
        }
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

    setCurrentGridResults ( results: ChListDTO[] ) {
        this.currentGridResults = results;
    }

    getCurrentGridResults (): ChListDTO[] {
        return this.currentGridResults;
    }

    getSelectedListRow (): ChListDTO {
        return this.selectedListRow;
    }

    setSelectedListRow ( selectedListRow: ChListDTO ): void {
        this.selectedListRow = selectedListRow;
    }

    setChList ( chList: ChListDTO[] ): void {
        this.chResults = chList;
    }

    getChList (): ChListDTO[] {
        return this.chResults;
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

    getChSerialMasterList (): ChSerialMaster[] {
        return this.chSerialMasterList;
    }

    setChSerialMasterList ( list: ChSerialMaster[] ) {
        this.chSerialMasterList = list;
    }

    setIsChSerialized ( isChSerialized: boolean ) {
        this.isChSerialized = isChSerialized;
    }

    getIsChSerialized (): boolean {
        return this.isChSerialized;
    }

    setIsChLotControlled ( isChLotControlled: boolean ): void {
        this.isChLotControlled = isChLotControlled;
    }

    getIsChLotControlled (): boolean {
        return this.isChLotControlled;
    }

    setIsChNonTraceble ( isChNonTraceble: boolean ): void {
        this.isChNonTraceble = isChNonTraceble;
    }

    getIsChNonTraceble (): boolean {
        return this.isChNonTraceble;
    }

    setHighestLetter ( highestLetter: string ): void {
        this.highestLetter = highestLetter;
    }

    getHighestLetter (): string {
        return this.highestLetter;
    }

    getMemoText(keyString: string | number): string {
        if (!this.memoMap) {
            this.memoMap = new Map();
            $log.info("new memoMap");
        }
        let retval: string = null;
        if (this.memoMap.has(keyString)) {
            $log.info("getMemoText: ", this.memoMap);
            retval = this.memoMap.get(keyString);
        }
        $log.info("getMemoText retval: ", retval);
        return retval;
    }

    setMemoText ( keyString: string | number, keyValue: string ): void {
        if (!this.memoMap) {
            this.memoMap = new Map();
            $log.info("new memoMap");
        }
        $log.info("setMemoText: ", keyString, keyValue);
        this.memoMap.set( keyString, keyValue );
        $log.info("setMemoText: ", this.memoMap);
    }

    clearMemoText (): void {
        if (!this.memoMap) {
            this.memoMap = new Map();
            $log.info("new memoMap");
        }
        $log.info("clearMemoText");
        this.memoMap.clear();
    }

    getProcessEnabled (): boolean {
        return this.processEnabled;
    }

    setProcessEnabled ( processEnabled: boolean ): void {
        this.processEnabled = processEnabled;
    }

    getReassignEnabled (): boolean {
        return this.reassignEnabled;
    }

    setReassignEnabled ( reassignEnabled: boolean ): void {
        this.reassignEnabled = reassignEnabled;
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