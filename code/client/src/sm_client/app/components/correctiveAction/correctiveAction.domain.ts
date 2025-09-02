import { Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { Correct } from "src/sm_client/app/common/dataservice/domain/correct.model";
import { CorrectiveActionResponseDTO } from "src/sm_client/app/common/dataservice/dto/correctiveActionResponseDTO.model";
import { dateToFrmtDateDetailedWithoutAmPm } from "../../utils/dateUtils";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { CAListResultDTO } from "src/sm_client/app/common/dataservice/dto/cAListResultDTO.model";
import { CaPwadmin } from "src/sm_client/app/common/dataservice/domain/caPwadmin.model";
import { CaProcessQueryParams } from "./caList/caList.component";
import { CaTypeRptTypeRel } from "src/sm_client/app/common/dataservice/domain/caTypeRptTypeRel.model";
import { GFracasIdentifier } from "src/sm_client/app/common/dataservice/domain/gFracasIdentifier.model";
import { GPartCriticality } from "src/sm_client/app/common/dataservice/domain/gPartCriticality.model";
import { TipInfoDrilldownComponent } from "src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { GProcessCodes } from "src/sm_client/app/common/dataservice/domain/gProcessCodes.model";
import { GCategory } from "src/sm_client/app/common/dataservice/domain/GCategory.model";
import { GRiskAssessmentLevel } from "src/sm_client/app/common/dataservice/domain/gRiskAssessmentLevel.model";
import { GCauseCodes } from "src/sm_client/app/common/dataservice/domain/gCauseCodes.model";
import { GCaCode } from "src/sm_client/app/common/dataservice/domain/gCaCode.model";
import { GDefectLocation } from "src/sm_client/app/common/dataservice/domain/gDefectLocation.model";
import { CaCategory } from "src/sm_client/app/common/dataservice/domain/caCategory.model";
import { CalineCaCo } from "src/sm_client/app/common/dataservice/domain/calineCaCo.model";
import { SupplierContactDTO } from "src/sm_client/app/common/dataservice/dto/supplierContactDTO.model";
import { CalineD } from "src/sm_client/app/common/dataservice/domain/calineD.model";
import { CalineCls } from "src/sm_client/app/common/dataservice/domain/calineCls.model";
import { CaHumanFactorCategory } from "src/sm_client/app/common/dataservice/domain/caHumanFactorCategory.model";
import { QueryBuilderQueryType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";
import { CaTaskPlanDTO } from "src/sm_client/app/common/dataservice/dto/caTaskPlanDTO.model";
import { Popup5WhyComponent } from "../5WhyPopup/5WhyPopup.component";
import { PopupSetupResponseDTO } from "src/sm_client/app/common/dataservice/dto/popupSetupResponseDTO.model";
import { popupOkClickType, TipPopupComponent } from "src/sm_client/app/components/tipBasicComponents/tip-popup/tip-popup.component";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type CADomainEvents = "CA_RECORD_CREATE" | "CA_RECORD_SAVE" | "CA_RECORD_PROCESS" | "CA_REASSIGNED" | "CA_RECORD_CHANGED" 
                        | "CANCEL_DATA_ACTION_HISTORY"| "CUSTOM_DATE_TIME_MODIFIED" | "TIP_POPUP_OK_CLICKED" | "RECORD_REFRESHED"
                        | "OPEN_FORCE_LOGIN_MODAL" | "REVERSE_CA";

export type CaProcessHeaderInfo = {
    canumber?: string,
    caStatus?: string,
    caWhoResp?: string,
    casn?: number,
    caRev?: string,
    revision?: number,
    whoModified?: string,
    dateModified?: string | Date,
    caSupplier?: string,
    siteCode?: string,
    businessUnit?: string,
    modLinkFrom?: string,
    modLinkSn?: number,
    caSubscriptionCasn?: number
}

export interface CaData extends Omit<CorrectiveActionResponseDTO, "caResults"> {
	caCategories?: CaCategory[];
	GCategories?: GCategory[];
	subtierSuppliers?: string[];
	riskAssessmentLevels?: GRiskAssessmentLevel[];
	caCauseCodes?: GCauseCodes[];
	caCode?: GCaCode[];
	caDefectLocation?: GDefectLocation[];
	caProcessCodes?: GProcessCodes[];
    caResults?: ExtendedCaRecord,
    calineCaCo?: CalineCaCo[];
    caPwadmin?: CaPwadmin,
    calineD?: CalineD[];
    caClosure?: CalineCls[];
    gpartCriticalityList?: GPartCriticality[];
	gfracasIdentifierList?: GFracasIdentifier[];
    caHumanFactorCategoryList?: CaHumanFactorCategory[];
    isCaUpdating?: boolean;
    isCaCreating?: boolean;
    isCaViewOnly?: boolean;
    descriptionText?: string;
    currentDescriptionText?: string;
}

export type CaDateTypeKeys = 'caDateCreat'| 'caDateReq' | 'caDateEff'| 'caFlwDate'| 'dateModified' | 'flwDateModified'
|'dueDate'|'dateIdentified'|'dateResponseReceived'|'processDateDis'|'processDateCca'|
'processDateAppr'|'processDateFlw'|'processDateCls'|'nextEscDate' |
'datePcaVerified'|'dateEffectVerified'|'firstPassApprovalDate'|'dateEffectivenessDue'

export interface ExtendedCaRecord extends Correct {
}

@Injectable({
    providedIn: "root"
})
export class CorrectiveActionDomain extends EventQueueService<CADomainEvents,any> implements DomainInterface{
    userData: any;
    currentGridResults: CAListResultDTO[];
    originalCaGridData: CAListResultDTO[];
    selectedListRow: CAListResultDTO;
    allSelectedListRows: CAListResultDTO[];
    currentCaRecordIndex: number;
    headerInfo: CaProcessHeaderInfo;
    originalCurrentSelectedRow: CAListResultDTO;
    caPwadmin: CaPwadmin;
    lockedSn: number;
    lockedByOther: boolean;
    recordLockStatusMessage: string;
    caData: CaData;
    currentTab: string;
    processEnabled: boolean;
    userHasEditAccess: boolean;
    subscribedRecords: number[];
    userHasViewAccessCaType: boolean;
    
    caProcessTypeList: CaTypeRptTypeRel[];
    caTypeToCaProcessReportList:  CaTypeRptTypeRel[];
    allAttachmentBarSettings: any[];
    allAttachmentBarComponents: TipAttachmentBarComponent[] = []
    supplierRestrictionObj: any;
    isStateFromCaUIConfig: boolean;
    memoMap: Map<any, any>;
    amIdentificationParams: any;
    allowPreviousModule: boolean;
    gridList: CAListResultDTO[];
    reassignEnabled: any;
    caReturnState: string;
    relatedCaTypeAllowsEdit: any;
	sName?: string;
	pwadminLoaded: Promise<any>;
	isCAFromAM: boolean;
    showDetailed: boolean;
    qfQuery: QueryBuilderQueryType;
    query: CaProcessQueryParams;
    startMs: number;
    updateCaType: () => void;
	caReturnStateCasn: any;
	factoryListCache: any;
	locationCodeList: string[];
    defaultContacts: SupplierContactDTO[] = [];
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
	canLoadFollowUpCommentData: boolean;
    gridSettings: any;
    popup5WhyComponent = new LazyLoadedChildHelper<Popup5WhyComponent>();
	firstLetterAdded: boolean;
	addedNewLine: boolean;
    topicSubscribers: any[] = [];
    popupCodeSetupData: PopupSetupResponseDTO;
    tipPopupComponent = new LazyLoadedChildHelper<TipPopupComponent>();
    popupOkClickedData: popupOkClickType;
    isRecordRefreshing: boolean = false;
    previousLock: boolean = false;
    nextRowIndex: number = -1;
    reverseComments: string;
    stateToReturnFromParent: string = null;

    constructor () {
        super();
        this.userData = {};
        this.currentGridResults = [];
        this.originalCaGridData = [];
        this.headerInfo = {};
        this.currentCaRecordIndex = 0;
        this.lockedByOther = false;
        this.lockedSn = 0;
        this.caPwadmin = null;
        this.caProcessTypeList = null;
        this.caTypeToCaProcessReportList = null;
        this.currentTab = "";
        this.caData = {};
        this.clear ();
    }

    onBusinessUnitUpdated(userData: any) {
        this.setUserData(userData);
    }

    setUserData(userData: any) {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

    clear () {
        //this.setCAList({});
        //this.setDomainData({});
        this.isStateFromCaUIConfig = false;
        this.caData = {};
        this.userHasEditAccess = false;
        this.allAttachmentBarSettings = [];
        this.allAttachmentBarComponents = [];
        this.currentGridResults = [];
        this.originalCaGridData = [];
        this.currentCaRecordIndex = 0;
        this.clearMemoText();
        this.showDetailed = false;
        this.popupCodeSetupData = null;
        this.processEnabled = false;
    } 

    clearMemoText () {
        this.memoMap = new Map();
    }

    // dumpToLog () {
    //     $log.info( 'apDomain ', AP.get( this ) );
    // }

    setAmIdentificationParams( data ) {
        this.amIdentificationParams = data;
        this.allowPreviousModule = true;
    }

    clearPreviousStateData() {
        this.amIdentificationParams = {};
        this.allowPreviousModule = false;
        this.popupCodeSetupData = null;
    }

    // Object that holds current CA being edited/viewed as returned from the DB, plus any associated vars
    //  ie. caRecord, caTypeObject, various CALines, isCaEditing, isCaCreating, etc
    setCaData ( result ) {
        this.caData = result;
    }

    getCaData () {
        return this.caData;
    }

    setCaRecord ( caRecord ) {
        this.caData.caResults = caRecord;
    }

    getCaRecord () {
        return this.caData.caResults;
    }

    // Object that holds the current selected grid row data
    getSelectedListRow () {
        return this.selectedListRow;
    }

    setSelectedListRow ( selectedListRow ) {
        this.selectedListRow = selectedListRow;
    }

    // Object that holds the current list grid data
    setCurrentGridResults ( results ) {
        this.currentGridResults = results;
    }

    getCurrentGridResults () {
        return this.currentGridResults;
    }

    setGridResults(results) {
        this.gridList = results;
    }

    getGridResults() {
        return this.gridList;
    }

    // users PwAdmin security priv information
    setCaPwadmin ( caPwadmin ) {
        this.caPwadmin = caPwadmin;
    }

    getCaPwadmin () {
        return this.caPwadmin;
    }

    // accessors to CaType object
    setCaType ( caType ) {
        this.caData.caTypes = caType;
    }

    getCaType () {
        return this.caData.caTypes;
    }

    setIsCaCreating ( value ) {
        this.caData.isCaCreating = value;
    }

    getIsCaCreating () {
        return ( this.caData.isCaCreating ? this.caData.isCaCreating : false );
    }

    setIsCaUpdating ( value ) {
        this.caData.isCaUpdating = value;
    }

    getIsCaUpdating () {
        return ( this.caData.isCaUpdating ? this.caData.isCaUpdating : false );
    }

    setIsStateFromCaUIConfig ( value ) {
        this.isStateFromCaUIConfig = value;
    }

    getIsStateFromCaUIConfig () {
        return this.isStateFromCaUIConfig;
    }

    getMemoText ( keyString ) {
        if ( this.memoMap.has( keyString ) ) {
            return this.memoMap.get( keyString );
        } else {
            return null;
        }
    }

    setMemoText(keyString: string|number, keyValue: string): void {
        this.memoMap.set( keyString, keyValue );
    }

    setSelectedViewOnlyStatus ( isViewOnly ) {
        this.caData.isCaViewOnly = isViewOnly;
    }

    getProcessEnabled () {
        return this.processEnabled && !this.lockedByOther;
    }

    setProcessEnabled ( processEnabled?: any ) {
        this.processEnabled = processEnabled;
    }

    setHeaderInfo ( rowData: ExtendedCaRecord | CaProcessHeaderInfo | undefined ) {
        if ( rowData ) {
            this.headerInfo.revision = rowData.revision;
            this.headerInfo.caRev = rowData.caRev;
            this.headerInfo.caStatus = rowData.caStatus;
            this.headerInfo.whoModified = rowData.whoModified;
            this.headerInfo.dateModified = rowData.dateModified;
            this.headerInfo.caWhoResp = rowData.caWhoResp;
            this.headerInfo.caSupplier = rowData.caSupplier;
            this.headerInfo.siteCode = rowData.siteCode;
            this.headerInfo.businessUnit = rowData.businessUnit;
            this.headerInfo.modLinkFrom = rowData.modLinkFrom ? rowData.modLinkFrom + ' ' + this.getPaddedSn( rowData.modLinkSn ) : "";
            this.headerInfo.canumber = rowData.canumber;
            this.headerInfo.casn = rowData.casn;
            this.headerInfo.caSubscriptionCasn = rowData.casn;
        }
    }

    getReassignEnabled () {
        return this.reassignEnabled;
    }

    setReassignEnabled ( reassignEnabled ) {
        this.reassignEnabled = reassignEnabled;
    }

    getCaReturnState() {
        return this.caReturnState;
    }

    setCaReturnState(caReturnState) {
        console.log(`SETTING RETURN STATE: ${caReturnState}`);
        this.caReturnState = caReturnState;
        if (this.caReturnState == null) {
            this.stateToReturnFromParent = null;
        }
    }

    getStateToReturnFromParent() {
        return this.stateToReturnFromParent;
    }

    getPaddedSn ( casn ) {
        if ( casn != null ) {
            let padding = "00000000";
            let paddedCasn = padding.substring( casn.toString().length ) + casn;
            return paddedCasn;
        } else {
            return "";
        }
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

}
