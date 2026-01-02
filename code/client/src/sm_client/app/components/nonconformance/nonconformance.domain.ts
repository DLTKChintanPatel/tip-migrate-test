'use strict';
import { Injectable, signal, computed } from "@angular/core";
import { SfeClock } from 'src/sm_client/app/common/dataservice/domain/sfeClock.model';
import { NonconformanceDTO } from 'src/sm_client/app/common/dataservice/dto/nonconformanceDTO.model';
import { NcPwadmin } from 'src/sm_client/app/common/dataservice/domain/ncPwadmin.model';
import { SnUpperLevel } from 'src/sm_client/app/common/dataservice/domain/snUpperLevel.model';
import { SnPwadmin } from 'src/sm_client/app/common/dataservice/domain/snPwadmin.model';
import { NcSQMListDTO } from 'src/sm_client/app/common/dataservice/dto/ncSQMListDTO.model';
import { QueryBuilderQueryType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { NcTypeExtDTO } from 'src/sm_client/app/common/dataservice/dto/ncTypeExtDTO.model';
import { TipSfeClockComponent } from 'src/sm_client/app/components/common/tipSfeClockAngular/tipSfeClock.component';
import { NcProcessReport } from 'src/sm_client/app/common/dataservice/domain/ncProcessReport.model';
import { GetNcTypeToNcProcessReportTypeDTO } from 'src/sm_client/app/common/dataservice/dto/getNcTypeToNcProcessReportTypeDTO.model';
import { Nonconform } from 'src/sm_client/app/common/dataservice/domain/nonconform.model';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { CaPwadmin } from 'src/sm_client/app/common/dataservice/domain/caPwadmin.model';
import { NclineD } from 'src/sm_client/app/common/dataservice/domain/nclineD.model';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { StepOrderFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/stepOrderFindForm/stepOrderFindForm.component';
import { ExtendedNonconformanceDTO } from './nonconformanceCommon.controller';
import { SupplierRestrictionObj } from '../../types/tipBasicTypes';
import { NcWorkFlowHoldStatusPromptComponent } from '../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.component';
import { ShopFloorExecutionDomain } from '../shopFloorExecution/shopFloorExecution.domain';
import { ShopFloorOperationInfo, ShopFloorWorkOrderItem } from '../shopFloorExecution/shopFloorExecution.types';
import lodash from 'lodash';
import { Popup5WhyComponent } from '../5WhyPopup/5WhyPopup.component';
import { popupOkClickType, TipPopupComponent } from '../tipBasicComponents/tip-popup/tip-popup.component';
import { PopupSetupResponseDTO } from '../../common/dataservice/dto/popupSetupResponseDTO.model';
import { SupplierContactDTO } from '../../common/dataservice/dto/supplierContactDTO.model';
import { GManufacturer } from '../../common/dataservice/domain/gManufacturer.model';
import { PaginatedGridDomain } from "../tipBasicComponents/grid/paginatedGrid.domain";
import { NcTypeListModal } from '../common/ncTypeListModal/ncTypeListModal.component';
import { DomainInterface } from "../../interfaces/domain.interface";

export type NcDomainEvents = "NC_RECORD_CHANGED" | "NC_RECORD_SAVE" | "CANCEL_DATA_ACTION_HISTORY" | "NC_RECORD_PROCESS" | "NC_MODIFY_KEY_DATA_UPDATED"
    | "CUSTOM_DATE_TIME_MODIFIED" | "UPDATE_STEP_NC_STATUS" | "SET_SCREEN_VIEW_ONLY" | "POP_UP_DATA_OK_CLICKED" | "RECORD_REFRESHED" | "POP_UP_DATA_CANCEL_CLICKED";

export type CreateTcModalRecord = {
    updateOption?: string;
    replaceSerialNumber?: string;
    replacePartNumber?: string;
    isFromUpdateTcModal?: boolean;
}
@Injectable({
    providedIn: "root"
})
export class NonconformanceDomain extends PaginatedGridDomain<NcSQMListDTO, NcDomainEvents> implements DomainInterface {
    private readonly KEY_NAME = 'compositeKey';

    // Signal-based reactive properties
    ncResults = signal<NcSQMListDTO[]>([]);
    ncData = signal<ExtendedNonconformanceDTO>({});
    ncType = signal<NcTypeExtDTO>({});
    ncTypeObject = signal<NcTypeExtDTO | null>(null);
    selectedListRow = signal<NcSQMListDTO | null>(null);
    currentGridResults = signal<NcSQMListDTO[]>([]);
    currentNcRecordIndex = signal<number>(0);
    ncRecord = signal<Nonconform>({});
    pwAdmin = signal<NcPwadmin>({});
    processEnabled = signal<boolean>(false);
    reassignEnabled = signal<boolean>(false);
    isNcNonTraceble = signal<boolean>(false);
    isNcLotControlled = signal<boolean>(false);
    isNcSerialized = signal<boolean>(false);
    isNcUpdating = signal<boolean>(false);
    isNcCreating = signal<boolean>(false);
    lockedByOther = signal<boolean>(false);
    ncDispositionHidden = signal<boolean>(false);
    isHistoryModalOpen = signal<boolean>(false);
    showLine = signal<boolean>(false);
    isRecordRefreshing = signal<boolean>(false);

    // Additional signal properties
    caPwAdmin = signal<CaPwadmin | null>(null);
    hasCaNumber = signal<boolean>(false);
    childNcNotSaved = signal<boolean>(false);
    userHasEditAccess = signal<boolean>(false);
    isShopFloorNc = signal<boolean>(false);
    externalCreateFlag = signal<boolean>(false);
    isCustomDataLoading = signal<boolean>(false);
    userHasViewAccessNcType = signal<boolean>(false);
    relatedNcTypeAllowsEdit = signal<boolean>(false);
    isNcCreateInit = signal<boolean>(false);
    ncTypeModified = signal<boolean>(false);
    dispositionManagerDispositionChanged = signal<boolean>(false);
    updateTcModalOpened = signal<boolean>(false);
    savedOvrWriteTaskPlan = signal<boolean>(false);
    fromPartSerialModal = signal<boolean>(false);
    firstLetterAdded = signal<boolean>(false);
    addedNewLine = signal<boolean>(false);
    lineItemUpdated = signal<boolean>(false);
    ignoreUrl = signal<boolean>(false);
    saveDispositionCalled = signal<boolean>(false);
    isDoneButtonClicked = signal<boolean>(false);
    copyNcTaskPlan = signal<boolean>(false);
    isFromChildNc = signal<boolean>(false);
    readOnlyForSupplierRestrictedUser = signal<boolean>(false);
    isNcHoldOrRelUpdating = signal<boolean>(false);

    // Collections as signals
    allAttachmentBarComponents = signal<TipAttachmentBarComponent[]>([]);
    ncProcessTypeList = signal<NcProcessReport[] | null>(null);
    ncTypeToNcProcessReportList = signal<GetNcTypeToNcProcessReportTypeDTO[] | null>(null);
    topicSubscribers = signal<any[]>([]);
    defaultContacts = signal<SupplierContactDTO[]>([]);
    manufactuerList = signal<GManufacturer[] | null>(null);
    assignedSerialListForTcUpdate = signal<string[] | null>(null);
    upperLevelsForTcUpdate = signal<SnUpperLevel[] | null>(null);
    ncListForDownload = signal<NcSQMListDTO[] | null>(null);

    // Non-reactive properties (keep as-is)
    siState: string;
    highestLetter: string;
    isStateFromNcUIConfig: boolean;
    lockedNcsn: number;
    modLinkList: string[];
    currentSelectedLetter: string;
    currentSelectedLine: number;
    failedLinkedRecMessage: string;
    updateTcModalRecord: CreateTcModalRecord;
    userData: any;
    memoMap: Map<string, string>;
    supplierRestrictionObj: SupplierRestrictionObj;
    startMs: number;
    previousState: string;
    recordLockStatusMessage: string;
    externalDomain: ShopFloorExecutionDomain;
    sfeWorkOrder: ShopFloorWorkOrderItem;
    sfeOperation: ShopFloorOperationInfo;
    sfeClockState: SfeClock;
    stateToReturn: string;
    previousStateToReturn: string = null;
    popupCodeSetupData: PopupSetupResponseDTO;
    parentncsn: number;
    ncRecordSaved: Nonconform;
    currentUpperLevelForTcUpdate: SnUpperLevel;
    subAssyPartNumberForTcUpdate: string;
    subAssySerialNumberForTcUpdate: string;
    currentIndexOfSerialForTcUpdate: number;
    updateConfigFromModalPromise: () => void;
    updateNcType: () => void;
    TC_EXISTS_FOR_THIS_LL_PART_NUMBER_SERIAL_NUMBER_COMBINATION_LABEL: string;
    REMOVE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL: string;
    REMOVE_AND_REPLACE_LL_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL: string;
    REMOVE_AND_REPLACE_LL_PART_NUMBER_SERIAL_NUMBER_FROM_THE_CONFIGURATION_LABEL: string;
    snPwAdmin: SnPwadmin;
    listGridLoadModule: string;
    lastQuery: QueryBuilderQueryType;
    qfQuery: QueryBuilderQueryType;
    ncLineItemSaved: NclineD;
    ncDataSaved: NonconformanceDTO;
    partSerialModalParentNc: number;
    stepOrderOkClick: Function;
    ncTypeListModalOkClick: Function;

    // Static configuration (not reactive - no signal needed)
    displayLabelID: {
        "supplier":     string;
        "siteCode":     string;
        "manufacturer": string;
        "location":     string;
        "factoryCode":  string;
        "programCode":  string;
        "wdsProject":   string;
        "contract":     string;
        "poNumber":     string;
        "partFamily":   string;
        "partRevision": string;
        "lotResult":    string
    };

    headerInfo = signal<{
        revision?: number;
        ncStatus?: string;
        ncType?: string;
        ncTypeRev?: number;
        whoModified?: string;
        dateModified?: string;
        ncWhoResp?: string;
        ncSupplier?: string;
        siteCode?: string;
        businessUnit?: string;
        modLinkFrom?: string;
        ncnumber?: string;
        ncsn?: number;
        ncSubscriptionNcsn?: number;
        keyDataNcsn?: number;
        ncRev?: string;
        ncQtyNc?: number;
        ncRecNum?: string;
        ncPn?: string;
        workOrder?: string;
    }>({});

    gridSettings = signal<any>(null);
    popupOkClickedData = signal<popupOkClickType | null>(null);
    lastInsertedTempTpsn = signal<number>(0);

    // Lazy-loaded child components (keep as-is)
    tipSfeClockComponent = new LazyLoadedChildHelper<TipSfeClockComponent>();
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    stepOrderFindForm = new LazyLoadedChildHelper<StepOrderFindFormComponent>();
    ncWorkFlowStatus = new LazyLoadedChildHelper<NcWorkFlowHoldStatusPromptComponent>();
    ncTypeListModal = new LazyLoadedChildHelper<NcTypeListModal>();
    popup5WhyComponent = new LazyLoadedChildHelper<Popup5WhyComponent>();
    tipPopupComponent = new LazyLoadedChildHelper<TipPopupComponent>();

    // Remaining non-reactive properties
    parentStateToReturn: string;
    modLinkNc: string;

    constructor () {
        super();
        this.isStateFromNcUIConfig = false;
        this.modLinkList = [ 'NC', 'CH', 'RI', 'IP' ];
        this.displayLabelID  = {
            "supplier":     'SUPPLIER',
            "siteCode":     'SITE_CODE',
            "manufacturer": 'MANUFACTURER',
            "location":     'LOCATION_CODE',
            "factoryCode":  'FACTORY_CODE',
            "programCode":  'PROGRAM_CODE',
            "wdsProject":   'PROJECT',
            "contract":     'CONTRACT',
            "poNumber":     'PO_NUMBER',
            "partFamily":   'PART_FAMILY',
            "partRevision": 'PART_REVISION',
            "lotResult":    'INSPECTORS_REMARKS'
        };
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

    clearSelectedData() {
        this.headerInfo.set({});
        this.ncData.set({});
        this.ncRecord.set({});
        this.isNcNonTraceble.set(false);
        this.isNcLotControlled.set(false);
        this.isNcSerialized.set(false);
        this.highestLetter = '';
        this.currentSelectedLetter = "";
        this.currentSelectedLine = -1;
        this.ncType.set({});
		this.selectedListRow.set(null);
		this.lastInsertedTempTpsn.set(0);
    }

    clear(): void {
        this.clearSelectedData();
        this.ncResults.set([]);
        this.siState = null;
        this.ncTypeObject.set(null);
        this.failedLinkedRecMessage = "";
        this.hasCaNumber.set(false);
        this.childNcNotSaved.set(false);
        this.allAttachmentBarComponents.set([]);
        this.updateTcModalRecord = {};
        this.currentNcRecordIndex.set(0);
        this.currentGridResults.set([]);
        this.selectedListRow.set(null);
        this.processEnabled.set(false);
        this.reassignEnabled.set(false);
        this.lockedNcsn = 0;
        this.ncDispositionHidden.set(false);
        this.isHistoryModalOpen.set(false);
        this.clearMemoText();
        this.defaultContacts.set([]);
		this.initGridStateInfo();
        this.isFromChildNc.set(false);
        this.readOnlyForSupplierRestrictedUser.set(false);
    }

	initGridStateInfo() {
		this.resetGridStateInfo(this.getKeyName());
    }

    getKeyName(): string {
        return this.KEY_NAME;
    }

    setPwAdmin (pwadmin: NcPwadmin): void {
        this.pwAdmin.set(pwadmin);
    }

    getPwAdmin(): NcPwadmin {
        return this.pwAdmin();
    }

    setCurrentGridResults(results: NcSQMListDTO[]): void {
        this.currentGridResults.set(results);
    }

    getCurrentGridResults(): NcSQMListDTO[] {
        return this.currentGridResults();
    }

    getSelectedListRow(): NcSQMListDTO {
        return this.selectedListRow();
    }

    setSelectedListRow(selectedListRow: any): void {
        this.selectedListRow.set(selectedListRow);
		this.setSelectedHeaderRowIndex(this.currentNcRecordIndex());
    }

    setNcList(ncList: NcSQMListDTO[]): void {
        this.ncResults.set(ncList);
    }

    getNcList(): NcSQMListDTO[] {
        return this.ncResults();
    }

    setNcData (result: ExtendedNonconformanceDTO): void {
        let notUpdateViews = lodash.get(this.ncData(),"ncRecord.notUpdateViews",null);
        if (notUpdateViews && result && result.ncRecord) {
            result.ncRecord.notUpdateViews = true;
        }
        this.ncData.set(result);
    }

    getNcData(): ExtendedNonconformanceDTO {
        return this.ncData();
    }

    setSiStateData(result: string): void {
        this.siState = result;
    }

    getSiStateData(): string {
        return this.siState;
    }

    setNcType(type: NcTypeExtDTO): void {
        this.ncType.set(type);
    }

    getNcType(): NcTypeExtDTO {
        return this.ncType();
    }

    setIsStateFromNcUIConfig(value: boolean): void {
        this.isStateFromNcUIConfig = value;
    }

    getIsStateFromNcUIConfig(): boolean {
        return this.isStateFromNcUIConfig;
    }

    setIsNcSerialized(isNcSerialized: boolean): void {
        this.isNcSerialized.set(isNcSerialized);
    }

    getIsNcSerialized(): boolean {
        return this.isNcSerialized();
    }

    setIsNcLotControlled(isNcLotControlled: boolean): void {
        this.isNcLotControlled.set(isNcLotControlled);
    }

    getIsNcLotControlled(): boolean {
        return this.isNcLotControlled();
    }

    setIsNcNonTraceble(isNcNonTraceble: boolean): void {
        this.isNcNonTraceble.set(isNcNonTraceble);
    }

    getIsNcNonTraceble(): boolean {
        return this.isNcNonTraceble();
    }

    setHighestLetter(highestLetter: string): void {
        this.highestLetter = highestLetter;
    }

    getHighestLetter(): string {
        return this.highestLetter;
    }

    getMemoText(keyString: string|number): string {
        if (!this.memoMap) {
            this.memoMap = new Map();
        }
        let retval = null;
        if (this.memoMap.has(keyString.toString())) {
            retval = this.memoMap.get(keyString.toString());
        }
        return retval;
    }

    setMemoText(keyString: string|number, keyValue: string): void {
        if (!this.memoMap) {
            this.memoMap = new Map();
        }
        this.memoMap.set( keyString.toString(), keyValue );
    }

    clearMemoText(): void {
        if (!this.memoMap) {
            this.memoMap = new Map();
        }
        this.memoMap.clear();
    }

    getProcessEnabled(): boolean {
        return (this.processEnabled() && !this.isNCOnHold() && this.ncData() && !this.lockedByOther());
    }

    isCreateCAEnabled(): boolean {
        const ncData = this.getNcData();
        const pwAdmin = this.pwAdmin();
        const caPwAdmin = this.caPwAdmin();
        return (
            (!this.isNCOnHold() &&
            !this.lockedByOther() &&
            ncData &&
            ncData.ncRecord &&
            (ncData.ncRecord.ncStatus != 'CLS' || (pwAdmin && pwAdmin.alwEditWoRevCls == 'T' && ncData.ncRecord.ncStatus == 'CLS')) &&
            caPwAdmin &&
            caPwAdmin.allowDocumentCreation == 'T' &&
            ncData.ncTypeObject && ncData.ncTypeObject.usingCaTrace == 'T' &&
            ncData.nclines && ncData.nclines.length > 0) ? true : false);
    }

    setProcessEnabled(processEnabled: boolean): void {
        this.processEnabled.set(processEnabled);
    }

    getReassignEnabled(): boolean {
        const ncData = this.getNcData();
        const pwAdmin = this.pwAdmin();
        return (!this.isNCOnHold() &&
            ncData &&
            ncData.ncRecord &&
            ncData.ncRecord.ncStatus != 'CLS' &&
            ncData.ncRecord.ncStatus != 'VD' &&
            !this.lockedByOther() &&
            pwAdmin.alwReassign == 'T');
    }

    isNCOnHold(): boolean {
        const ncData = this.ncData();
        return ((ncData && ncData.ncHoldRel && ncData.ncHoldRel.isOnHold == 'T') ? true : false);
    }

    setReassignEnabled(reassignEnabled: boolean): void {
        this.reassignEnabled.set(reassignEnabled);
    }

    objectIsEmpty(obj: any): boolean {
        return (!obj || Object.keys(obj).length <= 0);
    }

    isTabDisabled(tabName: string): boolean {
        const ncTypeObj = this.ncTypeObject();
        let flg = false;
        if ("ncCauseCorrectiveAction" == tabName) {
            flg = !this.objectIsEmpty(ncTypeObj) && ncTypeObj.activateNca == "F";
        } else if ("ncDisposition" == tabName) {
            flg = !this.objectIsEmpty(ncTypeObj) && ncTypeObj.activateDis == "F";
        } else if ("ncApprovals" == tabName) {
            flg = !this.objectIsEmpty(ncTypeObj) && ncTypeObj.activateApp == "F";
        } else if ("ncClosure" == tabName) {
            flg = !this.objectIsEmpty(ncTypeObj) && ncTypeObj.activateCls == "F";
        }
        return flg;
    }

    clearProcessReportTypeLists(): void {
        this.ncProcessTypeList.set(null);
        this.ncTypeToNcProcessReportList.set(null);
    }

    getGridSetting(): any {
        return this.gridSettings();
    }

    setGridSetting(gridSetting): void {
        this.gridSettings.set(gridSetting);
    }

	getTemporaryTpsn(): number {
        const current = this.lastInsertedTempTpsn();
        this.lastInsertedTempTpsn.set(current - 1);
		return current - 1;
	}

    // Additional getter/setter methods for signal properties
    getIsRecordRefreshing(): boolean {
        return this.isRecordRefreshing();
    }

    setIsRecordRefreshing(value: boolean): void {
        this.isRecordRefreshing.set(value);
    }

    getIsShopFloorNc(): boolean {
        return this.isShopFloorNc();
    }

    setIsShopFloorNc(value: boolean): void {
        this.isShopFloorNc.set(value);
    }

    getNcTypeObject(): NcTypeExtDTO | null {
        return this.ncTypeObject();
    }

    setNcTypeObject(value: NcTypeExtDTO | null): void {
        this.ncTypeObject.set(value);
    }

    getNcDispositionHidden(): boolean {
        return this.ncDispositionHidden();
    }

    setNcDispositionHidden(value: boolean): void {
        this.ncDispositionHidden.set(value);
    }

    getIsNcUpdating(): boolean {
        return this.isNcUpdating();
    }

    setIsNcUpdating(value: boolean): void {
        this.isNcUpdating.set(value);
    }

    getIsNcCreating(): boolean {
        return this.isNcCreating();
    }

    setIsNcCreating(value: boolean): void {
        this.isNcCreating.set(value);
    }

    getLockedByOther(): boolean {
        return this.lockedByOther();
    }

    setLockedByOther(value: boolean): void {
        this.lockedByOther.set(value);
    }

    getUserHasEditAccess(): boolean {
        return this.userHasEditAccess();
    }

    setUserHasEditAccess(value: boolean): void {
        this.userHasEditAccess.set(value);
    }

    getUserHasViewAccessNcType(): boolean {
        return this.userHasViewAccessNcType();
    }

    setUserHasViewAccessNcType(value: boolean): void {
        this.userHasViewAccessNcType.set(value);
    }

    getRelatedNcTypeAllowsEdit(): boolean {
        return this.relatedNcTypeAllowsEdit();
    }

    setRelatedNcTypeAllowsEdit(value: boolean): void {
        this.relatedNcTypeAllowsEdit.set(value);
    }

    getNcRecord(): Nonconform {
        return this.ncRecord();
    }

    setNcRecord(value: Nonconform): void {
        this.ncRecord.set(value);
    }

    getCurrentNcRecordIndex(): number {
        return this.currentNcRecordIndex();
    }

    setCurrentNcRecordIndex(value: number): void {
        this.currentNcRecordIndex.set(value);
    }

    getCaPwAdmin(): CaPwadmin | null {
        return this.caPwAdmin();
    }

    setCaPwAdmin(value: CaPwadmin | null): void {
        this.caPwAdmin.set(value);
    }

    getIsCustomDataLoading(): boolean {
        return this.isCustomDataLoading();
    }

    setIsCustomDataLoading(value: boolean): void {
        this.isCustomDataLoading.set(value);
    }

    getIsDoneButtonClicked(): boolean {
        return this.isDoneButtonClicked();
    }

    setIsDoneButtonClicked(value: boolean): void {
        this.isDoneButtonClicked.set(value);
    }

    getHasCaNumber(): boolean {
        return this.hasCaNumber();
    }

    setHasCaNumber(value: boolean): void {
        this.hasCaNumber.set(value);
    }

    getShowLine(): boolean {
        return this.showLine();
    }

    setShowLine(value: boolean): void {
        this.showLine.set(value);
    }

    getLineItemUpdated(): boolean {
        return this.lineItemUpdated();
    }

    setLineItemUpdated(value: boolean): void {
        this.lineItemUpdated.set(value);
    }

    getIsHistoryModalOpen(): boolean {
        return this.isHistoryModalOpen();
    }

    setIsHistoryModalOpen(value: boolean): void {
        this.isHistoryModalOpen.set(value);
    }

    getFirstLetterAdded(): boolean {
        return this.firstLetterAdded();
    }

    setFirstLetterAdded(value: boolean): void {
        this.firstLetterAdded.set(value);
    }

    getSaveDispositionCalled(): boolean {
        return this.saveDispositionCalled();
    }

    setSaveDispositionCalled(value: boolean): void {
        this.saveDispositionCalled.set(value);
    }

    getIsFromChildNc(): boolean {
        return this.isFromChildNc();
    }

    setIsFromChildNc(value: boolean): void {
        this.isFromChildNc.set(value);
    }

    getDefaultContacts(): SupplierContactDTO[] {
        return this.defaultContacts();
    }

    setDefaultContacts(value: SupplierContactDTO[]): void {
        this.defaultContacts.set(value);
    }

    getPopupOkClickedData(): popupOkClickType {
        return this.popupOkClickedData();
    }

    setPopupOkClickedData(value: popupOkClickType): void {
        this.popupOkClickedData.set(value);
    }

    getCopyNcTaskPlan(): boolean {
        return this.copyNcTaskPlan();
    }

    setCopyNcTaskPlan(value: boolean): void {
        this.copyNcTaskPlan.set(value);
    }

    getAllAttachmentBarComponents(): TipAttachmentBarComponent[] {
        return this.allAttachmentBarComponents();
    }

    setAllAttachmentBarComponents(value: TipAttachmentBarComponent[]): void {
        this.allAttachmentBarComponents.set(value);
    }

    getHeaderInfo() {
        return this.headerInfo();
    }

    setHeaderInfo(value: any): void {
        this.headerInfo.set(value);
    }

    getDispositionManagerDispositionChanged(): boolean {
        return this.dispositionManagerDispositionChanged();
    }

    setDispositionManagerDispositionChanged(value: boolean): void {
        this.dispositionManagerDispositionChanged.set(value);
    }

    getIsNcCreateInit(): boolean {
        return this.isNcCreateInit();
    }

    setIsNcCreateInit(value: boolean): void {
        this.isNcCreateInit.set(value);
    }

    getNcTypeModified(): boolean {
        return this.ncTypeModified();
    }

    setNcTypeModified(value: boolean): void {
        this.ncTypeModified.set(value);
    }

    getIsNcHoldOrRelUpdating(): boolean {
        return this.isNcHoldOrRelUpdating();
    }

    setIsNcHoldOrRelUpdating(value: boolean): void {
        this.isNcHoldOrRelUpdating.set(value);
    }

    getUpdateTcModalOpened(): boolean {
        return this.updateTcModalOpened();
    }

    setUpdateTcModalOpened(value: boolean): void {
        this.updateTcModalOpened.set(value);
    }

    getChildNcNotSaved(): boolean {
        return this.childNcNotSaved();
    }

    setChildNcNotSaved(value: boolean): void {
        this.childNcNotSaved.set(value);
    }

    getReadOnlyForSupplierRestrictedUser(): boolean {
        return this.readOnlyForSupplierRestrictedUser();
    }

    setReadOnlyForSupplierRestrictedUser(value: boolean): void {
        this.readOnlyForSupplierRestrictedUser.set(value);
    }

    getExternalCreateFlag(): boolean {
        return this.externalCreateFlag();
    }

    setExternalCreateFlag(value: boolean): void {
        this.externalCreateFlag.set(value);
    }

    getUpperLevelsForTcUpdate(): SnUpperLevel[] | null {
        return this.upperLevelsForTcUpdate();
    }

    setUpperLevelsForTcUpdate(value: SnUpperLevel[] | null): void {
        this.upperLevelsForTcUpdate.set(value);
    }

    getAssignedSerialListForTcUpdate(): string[] | null {
        return this.assignedSerialListForTcUpdate();
    }

    setAssignedSerialListForTcUpdate(value: string[] | null): void {
        this.assignedSerialListForTcUpdate.set(value);
    }

    getManufactuerList(): GManufacturer[] | null {
        return this.manufactuerList();
    }

    setManufactuerList(value: GManufacturer[] | null): void {
        this.manufactuerList.set(value);
    }

    getFromPartSerialModal(): boolean {
        return this.fromPartSerialModal();
    }

    setFromPartSerialModal(value: boolean): void {
        this.fromPartSerialModal.set(value);
    }

    getTopicSubscribers(): any[] {
        return this.topicSubscribers();
    }

    setTopicSubscribers(value: any[]): void {
        this.topicSubscribers.set(value);
    }
}

export default NonconformanceDomain;
