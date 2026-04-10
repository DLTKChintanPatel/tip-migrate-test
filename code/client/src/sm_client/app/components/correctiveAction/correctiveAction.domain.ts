import { Injectable, signal, computed } from "@angular/core";
import { Correct } from "../../common/dataservice/domain/correct.model";
import { BasicDropdownElement } from "../../types/tipBasicTypes";
import { CorrectiveActionResponseDTO } from "../../common/dataservice/dto/correctiveActionResponseDTO.model";
import { TipAttachmentBarComponent } from "../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { CAListResultDTO } from "../../common/dataservice/dto/cAListResultDTO.model";
import { CaPwadmin } from "../../common/dataservice/domain/caPwadmin.model";
import { CaTypeRptTypeRel } from "../../common/dataservice/domain/caTypeRptTypeRel.model";
import { GFracasIdentifier } from "../../common/dataservice/domain/gFracasIdentifier.model";
import { GPartCriticality } from "../../common/dataservice/domain/gPartCriticality.model";
import { TipInfoDrilldownComponent } from "../common/tipInfoDrilldown/tipInfoDrilldown.component";
import { LazyLoadedChildHelper } from "../../sharedTools/LazyLoadedChildHelper";
import { GProcessCodes } from "src/sm_client/app/common/dataservice/domain/gProcessCodes.model";
import { GCategory } from "src/sm_client/app/common/dataservice/domain/gCategory.model";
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
import { PopupSetupResponseDTO } from "../../common/dataservice/dto/popupSetupResponseDTO.model";
import { popupOkClickType, TipPopupComponent } from "../tipBasicComponents/tip-popup/tip-popup.component";
import { PaginatedGridDomain } from '../tipBasicComponents/grid/paginatedGrid.domain';
import { UserData } from "../../common/user/user";
import { DomainInterface } from "../../interfaces/domain.interface";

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
export class CorrectiveActionDomain extends PaginatedGridDomain<CAListResultDTO,CADomainEvents> implements DomainInterface{
    userData: UserData;
    readonly headerInfo = signal<CaProcessHeaderInfo>({});
    readonly caPwadmin = signal<CaPwadmin>(null);
    readonly lockedSn = signal<number>(0);
    readonly lockedByOther = signal<boolean>(false);
    readonly recordLockStatusMessage = signal<string>('');
    readonly caData = signal<CaData>({});
    readonly caDataCopy = signal<CaData>({});
    currentTab: string;
    readonly processEnabled = signal<boolean>(false);
    readonly userHasEditAccess = signal<boolean>(false);
    subscribedRecords: number[];
    userHasViewAccessCaType: boolean;

    readonly caProcessTypeList = signal<CaTypeRptTypeRel[]>(null);
    readonly caTypeToCaProcessReportList = signal<CaTypeRptTypeRel[]>(null);
    allAttachmentBarSettings: any[];
    allAttachmentBarComponents: TipAttachmentBarComponent[] = [];
    supplierRestrictionObj: any = { supplierRestricted: false, hasMultipleSupplier: false };
    readonly isStateFromCaUIConfig = signal<boolean>(false);
    memoMap: Map<any, any>;
    amIdentificationParams: any;
    allowPreviousModule: boolean;
    reassignEnabled: any;
    caReturnState: string;
    readonly relatedCaTypeAllowsEdit = signal<any>(false);
	sName?: string;
	pwadminLoaded: Promise<any>;
	isCAFromAM: boolean;
    showDetailed: boolean;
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
    workShiftList: BasicDropdownElement[];
    tipPopupComponent = new LazyLoadedChildHelper<TipPopupComponent>();
    popupOkClickedData: popupOkClickType;
    isRecordRefreshing: boolean = false;
    previousLock: boolean = false;
    nextRowIndex: number = -1;
    reverseComments: string;
    stateToReturnFromParent: string = null;
    lastQuery: QueryBuilderQueryType = {};
    qfQuery: QueryBuilderQueryType;
    private readonly KEY_NAME = 'compositeKey';

    // Computed signal for process enabled status
    readonly canProcess = computed(() =>
        this.processEnabled() && !this.lockedByOther()
    );

    constructor () {
        super();
        this.userData = {};
        this.currentTab = "";
        this.clear ();
    }

    onBusinessUnitUpdated(userData: any) {
        this.setUserData(userData)
    }

    setUserData(userData: any) {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

    clear () {
        this.clearDomainData();
        this.initGridStateInfo();
    }

    clearDomainData(): void {
        this.isStateFromCaUIConfig.set(false);
        this.caData.set({});
        this.userHasEditAccess.set(false);
        this.allAttachmentBarSettings = [];
        this.allAttachmentBarComponents = [];
        this.clearMemoText();
        this.showDetailed = false;
        this.popupCodeSetupData = null;
        this.workShiftList = null;
        this.processEnabled.set(false);
        this.lockedByOther.set(false);
        this.lockedSn.set(0);
        this.recordLockStatusMessage.set('');
    }

    clearMemoText () {
        this.memoMap = new Map();
    }

    initGridStateInfo() {
		this.resetGridStateInfo(this.getKeyName());
    }

    getKeyName(): string {
        return this.KEY_NAME;
    }

    setAmIdentificationParams( data ) {
        this.amIdentificationParams = data;
        this.allowPreviousModule = true;
    }

    clearPreviousStateData() {
        this.amIdentificationParams = {};
        this.allowPreviousModule = false;
        this.popupCodeSetupData = null;
        this.workShiftList = null;
    }

    // Object that holds current CA being edited/viewed as returned from the DB, plus any associated vars
    //  ie. caRecord, caTypeObject, various CALines, isCaEditing, isCaCreating, etc
    setCaData ( result: CaData ): void {
        this.caData.set(result);
    }

    getCaData (): CaData {
        return this.caData();
    }

    setCaDataCopy ( caDataCopy: CaData ): void {
        this.caDataCopy.set(caDataCopy);
    }

    getCaDataCopy (): CaData {
        return this.caDataCopy();
    }

    setCaRecord ( caRecord: ExtendedCaRecord ): void {
        this.caData.update(data => ({ ...data, caResults: caRecord }));
    }

    getCaRecord (): ExtendedCaRecord {
        return this.caData().caResults;
    }

    // users PwAdmin security priv information
    setCaPwadmin ( caPwadmin: CaPwadmin ): void {
        this.caPwadmin.set(caPwadmin);
    }

    getCaPwadmin (): CaPwadmin {
        return this.caPwadmin();
    }

    // accessors to CaType object
    setCaType ( caType ): void {
        this.caData.update(data => ({ ...data, caTypes: caType }));
    }

    getCaType () {
        return this.caData().caTypes;
    }

    setIsCaCreating ( value: boolean ): void {
        this.caData.update(data => ({ ...data, isCaCreating: value }));
    }

    getIsCaCreating (): boolean {
        const data = this.caData();
        return ( data.isCaCreating ? data.isCaCreating : false );
    }

    setIsCaUpdating ( value: boolean ): void {
        this.caData.update(data => ({ ...data, isCaUpdating: value }));
    }

    getIsCaUpdating (): boolean {
        const data = this.caData();
        return ( data.isCaUpdating ? data.isCaUpdating : false );
    }

    setIsStateFromCaUIConfig ( value: boolean ): void {
        this.isStateFromCaUIConfig.set(value);
    }

    getIsStateFromCaUIConfig (): boolean {
        return this.isStateFromCaUIConfig();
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

    setSelectedViewOnlyStatus ( isViewOnly: boolean ): void {
        this.caData.update(data => ({ ...data, isCaViewOnly: isViewOnly }));
    }

    getProcessEnabled (): boolean {
        return this.processEnabled() && !this.lockedByOther();
    }

    setProcessEnabled ( processEnabled?: any ): void {
        this.processEnabled.set(processEnabled);
    }

    setHeaderInfo ( rowData: ExtendedCaRecord | CaProcessHeaderInfo | undefined ): void {
        if ( rowData ) {
            this.headerInfo.set({
                revision: rowData.revision,
                caRev: rowData.caRev,
                caStatus: rowData.caStatus,
                whoModified: rowData.whoModified,
                dateModified: rowData.dateModified,
                caWhoResp: rowData.caWhoResp,
                caSupplier: rowData.caSupplier,
                siteCode: rowData.siteCode,
                businessUnit: rowData.businessUnit,
                modLinkFrom: rowData.modLinkFrom ? rowData.modLinkFrom + ' ' + this.getPaddedSn( rowData.modLinkSn ) : "",
                canumber: rowData.canumber,
                casn: rowData.casn,
                caSubscriptionCasn: rowData.casn
            });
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
