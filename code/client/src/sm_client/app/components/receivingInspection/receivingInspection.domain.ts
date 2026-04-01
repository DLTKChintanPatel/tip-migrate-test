'use strict';
import { Injectable, signal } from '@angular/core';
import { setPropSignalTrigger } from '../../utils/signalUtils';
import lodash from 'lodash';
import { RiTransactDTO } from '../../common/dataservice/dto/riTransactDTO.model';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { CommodityFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { CustomerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { ManufacturerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { OperationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartFamilyFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partFamilyFindForm/partFamilyFindForm.component';
import { PartGroupFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { SupplierFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { WarehouseFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.component';
import { QueryBuilderQueryType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import { RiFirstArticle } from 'src/sm_client/app/common/dataservice/domain/riFirstArticle.model';
import { RiFirstArticleTransact } from 'src/sm_client/app/common/dataservice/domain/riFirstArticleTransact.model';
import { RICriteriaRecordDTO } from 'src/sm_client/app/common/dataservice/dto/rICriteriaRecordDTO.model';
import { RIIdentificationRecordDTO } from 'src/sm_client/app/common/dataservice/dto/rIIdentificationRecordDTO.model';
import { RiSetup } from 'src/sm_client/app/common/dataservice/domain/riSetup.model';
import { ReceivingInspectionRecordDTO } from 'src/sm_client/app/common/dataservice/dto/receivingInspectionRecordDTO.model';
import { RIInitiation } from './receivingInspectionModals/RIInitiation/RIInitiation.component';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { RISerialNumber } from './receivingInspectionModals/RISerialNumber/RISerialNumber.component';
import { RITraceability } from './receivingInspectionModals/RITraceability/RITraceability.component';
import { LinkedNcDTO } from 'src/sm_client/app/common/dataservice/dto/linkedNcDTO.model';
import { RISkipLot } from './receivingInspectionModals/RISkipLot/RISkipLot.component';
import { RiNcHistory } from './receivingInspectionModals/RiNcHistory/RiNcHistory.component';
import { RIInventoryMaster } from './receivingInspectionModals/RIInventoryMaster/RIInventoryMaster.component';
import { RiSelectSI } from './receivingInspectionModals/riSelectSI/riSelectSI.component';
import { TipEmailReportComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-email-report/tip-email-report.component';
import { TipQaUiElement } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { RiTraceableElementSelect } from './receivingInspectionModals/riTraceableElementSelect/riTraceableElementSelect.component';
import { RiRecord } from '../../common/dataservice/domain/riRecord.model';
import { PaginatedGridDomain } from '../tipBasicComponents/grid/paginatedGrid.domain';
import { RiPwadmin } from '../../common/dataservice/domain/riPwadmin.model';
import { UserData } from '../../common/user/user';
import { DomainInterface } from "../../interfaces/domain.interface";

export type ReceivingInspectionDomainEventTypes =
"CUSTOM_DATE_TIME_MODIFIED"
| "RECEIVING_INSPECTION_RECORD_CHANGED"
| "SAVE_RECEIVING_INSPECTION_CHANGES"
| "CANCEL_RECEIVING_INSPECTION_CHANGES"
| "RELOAD_PREVIEW_CRITERIA_TAB"
| "RECEIVING_INSPECTION_INITIALIZE_LAYOUT"
| "ADD_RI_DATA_SEGMENT"
| "RELOAD_CRITERIA_TAB"
| "RELOAD_RI_RESULT"
| "RI_SETUP_LOADED"
| "CANCEL_RI_PARAMETERS_CHANGES"
| "CREATE_RI_PARAMETER_REVISION"
| "UI_CONFIG_LANGUAGE_CHANGED"
| "EDIT_RECEIVING_INSPECTION_IDENTIFICATION"
| "SHOW_EDIT_CLOSED_COMMENT_MODAL"
| "RECEIVING_INSPECTION_IDENTIFICATION_SAVE_CUSTOM_ELEMENTS"
| "RECORD_REFRESHED"
| "UPDATE_IDENTIFICATION_FIELDS"
| "LOAD_CRITERIA_BEFORE_INITIATE"
| "START_RI_INITIATION"
| "COMPLETE_RI_INITIATION"
| "REFRESH_UI_FIELD_STATES";
export interface ExtendedRIIdentificationRecordDTO extends RIIdentificationRecordDTO {
    isSerialized?: string;
    isLotControlled?: string;
}
export interface keyDataType extends RiTransactDTO{
    fromHost?: boolean;
}

export interface ExtendedLinkedNcDTO extends LinkedNcDTO{
    beginningSn?: string;
    configCreated?: string;
}

export interface SkipLotModalResultType {
    action: 'cancel' | 'continue' | 'skip' | 'none';
}

// Note: Not using providedIn: 'root' here because ProcessDomain extends this
// and we want everyone to get the ProcessDomain instance via module provider
@Injectable()
export class ReceivingInspectionDomain extends PaginatedGridDomain<ReceivingInspectionRecordDTO, ReceivingInspectionDomainEventTypes > implements DomainInterface{
     private readonly KEY_NAME = 'compositeKey';
    stateToReturn: string;
    sessionSn: number;
    isScreenReadOnly: boolean;
    riSetup: RiSetup;
    riPwAdmin: RiPwadmin; // SI
    riPwadmin: RiPwadmin; // RI
    allowViewEditInspections: boolean;
    lockedSn:number;
    uiLayout: any;
    saveRiSubTiersFromInitiation: boolean;
    requireRiInspection: string;
    queryCheckBoxData:any;
    validationMap:any;
    recordIsEdited:boolean;
    currentSelectedRI: RiRecord;
    RIIdentDeliveryDateDetailListData:any[];
    isIdentificationTabEdited: boolean;
    isResultsTabEdited: boolean;
    drawRedBorderRiIdent: any;
    customElementData: any;
    lookUpUIElementById: Map<string|number, TipQaUiElement>;
    displayLabelID: any;
    savedDataConfirmMsgs: string[][];
    suffixFocusId: string;
    readOnlyRiRecord:boolean;
    startMs:any;
    recordLockStatusMessage: string;
    lockedByOther:boolean;
    focusId: string;
    skipMaster: any;
    initiationRecordsSavedLocally: boolean;
    skipLotParamsCashed: any;
    associatedSubtiersIndices: any[];
    qfQuery: QueryBuilderQueryType;
    userData: UserData;
    tipEmailReportComponent: TipEmailReportComponent;
    riListForDownload: ReceivingInspectionRecordDTO[];
    updateRiSetup: () => void;

    // non-traceable Result
    RINonTraceableResultData: ExtendedLinkedNcDTO[];
    currentRINonTraceableResultRecord:ExtendedLinkedNcDTO;
    currentRINonTraceableResultResults: ExtendedLinkedNcDTO[];
    firstRINonTraceableResultLoad: boolean;
    currentRINonTraceableResultIndex: number;

    // Traceable Result
    originalRiTraceableResultList : RiTransactDTO [];
    currentRITraceableResultList: RiTransactDTO[];
    currentRiTraceableResultRecord : RiTransactDTO;
    currentRITraceableResultIndex : number;
    firstRITraceableResultLoad: boolean;

    // Initiation Modal
    initiationData : any;

    //AssociatedSubTierSupplier Modal
    riAssociatedSubTierSuppliersGridData = signal<any[]>([]);
    currentSelectedAssociatedSubTierSuppliers : any[];

    //keyData grid
    keyDataCurrentData = signal<keyDataType[]>([]);
    currentKeyDataResults: keyDataType[];
    currentSelectedKeyData: keyDataType;
    currentSelectedKeyDataIndex: number;

    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    warehouseFindForm = new LazyLoadedChildHelper<WarehouseFindFormComponent>();
    partGroupFindForm = new LazyLoadedChildHelper<PartGroupFindFormComponent>();
    commodityFindForm = new LazyLoadedChildHelper<CommodityFindFormComponent>();
    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    manufacturerFindForm = new LazyLoadedChildHelper<ManufacturerFindFormComponent>();
    partFamilyFindForm = new LazyLoadedChildHelper<PartFamilyFindFormComponent>();
    riInitiationModal = new LazyLoadedChildHelper<RIInitiation>();
    riSerialModal = new LazyLoadedChildHelper<RISerialNumber>();
    riTraceabilityModal = new LazyLoadedChildHelper<RITraceability>();
    riSkipLotModal = new LazyLoadedChildHelper<RISkipLot>();
    riNcHistoryModal = new LazyLoadedChildHelper<RiNcHistory>();
    riInventoryMasterModal = new LazyLoadedChildHelper<RIInventoryMaster>();
    riSelectSIModal = new LazyLoadedChildHelper<RiSelectSI>();
    traceableElementSelectModal = new LazyLoadedChildHelper<RiTraceableElementSelect>();
    // Criteria tab data
    riFirstArticle: RiFirstArticle;
    riFirstArticleTransact: RiFirstArticleTransact[];
    originalCriteriaGridData: RICriteriaRecordDTO[];
    selectedCriteriaIndex: number;
    RICriteriaListData: RICriteriaRecordDTO[];
    actualCriteriaGridData: RICriteriaRecordDTO[];
    selectedCriteria: RICriteriaRecordDTO;
    riIdentRec: RIIdentificationRecordDTO;
    modifiedRiIdentRec: ExtendedRIIdentificationRecordDTO;
    previewCriteria: boolean;
    performNextStepParams: any[];
    editClosedComment: string;
    setIdentificationToEditMode: boolean;
    integrationPromptShown: boolean;
    topicSubscribers: any[] = [];
    isRecordRefreshing: boolean = false;
    lastQuery: QueryBuilderQueryType = {};
    isInitiationStarted: boolean;
    isInitiationCompleting: boolean;
    isInitiationCanceled: boolean;
    isPendingInitialization: boolean; // New flag to track initialization state across tab navigation
    riIdentRecCacheInvalidated: boolean; // Flag to invalidate riIdentRec cache after result tab actions
    previewCriteriaLoaded: boolean;
    findFormLoaded: any;
    skipLotModalResolve: ((value: SkipLotModalResultType) => void) | null;

    constructor() {
        super();

        this.isScreenReadOnly = true;
        this.riSetup = {};
        this.riFirstArticle = {};
        this.currentSelectedAssociatedSubTierSuppliers = [];
        this.allowViewEditInspections = false;
        this.lockedSn = 0;
        this.saveRiSubTiersFromInitiation = false;
        this.validationMap = new Map();

        this.clear();
        setPropSignalTrigger(this, 'customElementData');
    }

    onBusinessUnitUpdated(userData: UserData): void {
        this.setUserData(userData)
    }

    setUserData(userData: UserData): void {
        this.userData = userData;
    }

    shouldClear(userData: UserData): boolean {
        return (!userData || !this.userData || this.userData.businessUnit !== userData.businessUnit)
    }

    clear() {
        // General
        this.recordIsEdited = false;
        this.riPwAdmin = {};
        this.riFirstArticle = {};

        // List Tab
        this.currentSelectedRI = {};
        this.lastQuery = {};
        this.qfQuery = null;
        this.queryCheckBoxData = {};
        this.clearQueryCheckBoxData();
        this.initGridStateInfo();

        // Identification tab
        this.RIIdentDeliveryDateDetailListData = [];
        this.riIdentRec = {};
        this.modifiedRiIdentRec = {};
        this.riIdentRec.riRecord = {};
        this.modifiedRiIdentRec.riRecord = {};
        this.isIdentificationTabEdited = false;
        this.isResultsTabEdited = false;
        this.drawRedBorderRiIdent = {};
        this.customElementData = {};
        this.lookUpUIElementById = new Map<string|number, TipQaUiElement>();
        this.displayLabelID = {
            "supplier":            'SUPPLIER',
            "siteCode":            'SITE_CODE',
            "manufacturer":        'MANUFACTURER',
            "location":            'LOCATION_CODE',
            "factoryCode":         'FACTORY_CODE',
            "programCode":         'PROGRAM_CODE',
            "wdsProject":          'PROJECT',
            "contract":            'CONTRACT',
            "poNumber":            'PO_NUMBER',
            "partFamily":          'PART_FAMILY',
            "partRevision":        'PART_REVISION',
            "lotResult":           'INSPECTORS_REMARKS',
            "acceptanceLocation":  "ACCEPTANCE_LOCATION",
            "warehouse":           'WAREHOUSE',
            "partCriticalityCode": 'PART_CRITICALITY_CODE',
            "partGroup":           'PART_GROUP'
        };
        this.savedDataConfirmMsgs = [];
        this.suffixFocusId = '';
        this.uiLayout = {
            "typeRev": 0 // Default for new configuration
        };

        // non-traceable Result
        this.RINonTraceableResultData = [];
        this.currentRINonTraceableResultRecord = {};
        this.currentRINonTraceableResultResults = [];
        this.firstRINonTraceableResultLoad = false;
        this.currentRINonTraceableResultIndex = 0;

        // Traceable Result
        this.originalRiTraceableResultList = [];
        this.currentRiTraceableResultRecord = {};
        this.currentRITraceableResultList = [];
        this.firstRITraceableResultLoad = false;
        this.currentRITraceableResultIndex = 0;

        // Initiation Modal
        this.initiationData = {};
        this.initGridStateInfo();

        //AssociatedSubTierSupplier Modal
        this.riAssociatedSubTierSuppliersGridData.set([]);
        this.currentSelectedAssociatedSubTierSuppliers = [];
        this.setIdentificationToEditMode = false;
        this.isInitiationStarted = false;
        this.isInitiationCompleting = false;
        this.isInitiationCanceled = false;
        this.isPendingInitialization = false;
        this.findFormLoaded = {};
        this.skipLotModalResolve = null;

        // BUGFIX: Flag to invalidate riIdentRec cache after result tab actions
        // When set to true, forces loadData() to fetch fresh data from server
        this.riIdentRecCacheInvalidated = false;
    }

    clearQueryCheckBoxData() {
        this.queryCheckBoxData.waitingInspection = true;
        this.queryCheckBoxData.startedInspection = false;
        this.queryCheckBoxData.completedInspection = false;
        this.queryCheckBoxData.waitingSourceInspection = false;
        this.queryCheckBoxData.startedSourceInspection = false;
        this.queryCheckBoxData.completedSourceInspection = false;
        this.queryCheckBoxData.skippable = undefined;
        this.queryCheckBoxData.showTrace = false;
    }

    clearIdentificationTab() {
        this.isIdentificationTabEdited = false;
        this.drawRedBorderRiIdent = {};
        this.savedDataConfirmMsgs = [];
        if (this.modifiedRiIdentRec) {
            // COMMENTED OUT: First fix attempt - this did NOT solve the serial number deletion issue
            // The actual fix was in initializeRiIdentificationFields() which skips processIdentificationData() during initiation
            // Keeping this commented out as documentation of what was tried
            // const preservedTransactList = this.isInitiationStarted || this.isPendingInitialization
            //     ? lodash.cloneDeep(this.modifiedRiIdentRec.transactList)
            //     : null;

            lodash.merge(this.modifiedRiIdentRec, lodash.cloneDeep(this.riIdentRec));

            // COMMENTED OUT: Restore logic corresponding to preservation above
            // if (preservedTransactList !== null) {
            //     this.modifiedRiIdentRec.transactList = preservedTransactList;
            // }
        } else {
            this.modifiedRiIdentRec = lodash.cloneDeep(this.riIdentRec);
        }
    }

    clearCriteriaTab() {
        this.RICriteriaListData = lodash.cloneDeep(this.originalCriteriaGridData);
    }

    clearResultsTab () {
        this.isResultsTabEdited = false;
    }

    cancelChanges() {
        this.recordIsEdited = false;
        this.clearIdentificationTab();
        this.clearCriteriaTab();
        this.clearResultsTab();

        // Handle both active initialization and pending initialization
        this.isInitiationCanceled = this.isInitiationStarted || this.isPendingInitialization;
        console.log("🔴 [Domain] RESETTING isInitiationStarted = false in cancelChanges()", {
            timestamp: new Date().toISOString(),
            method: "cancelChanges",
            previousValue: this.isInitiationStarted,
            stackTrace: new Error().stack
        });
        this.isInitiationStarted = false;
        this.isInitiationCompleting = false;
        this.isPendingInitialization = false;
    }

    checkEditStatusForAllTab() {
        return this.isIdentificationTabEdited || this.isResultsTabEdited;
    }

    setRiSetup(riSetup) {
        this.riSetup = riSetup;
    }

    setRiPwAdmin(riPwAdmin: RiPwadmin) {
        this.riPwAdmin = riPwAdmin;
        this.allowViewEditInspections = riPwAdmin.allowViewEditInspections == 'T' ? true : false;
    }

    getFlagChange() {
        return this.recordIsEdited;
    }

    setFlagChange(value) {
        // During initiation, allow edit mode for all records
        if (this.isInitiationStarted || this.isPendingInitialization) {
            this.recordIsEdited = value;
            this.isScreenReadOnly = false;
        }
        else if (this.modifiedRiIdentRec?.riRecord?.inspStatus === 'S') {

            this.isScreenReadOnly = false;
            //source inspection also needs to be edited 2nd June changed this.recordIsEdited = false to value
            this.recordIsEdited = value;
            // if (this.modifiedRiIdentRec?.riRecord?.inspOrigin === 'S') {

            // } else {
            //     this.recordIsEdited = value;
            // }
        } else {
            // Normal behavior for all other records
            this.recordIsEdited = value;
        }
    }

    getOriginalKeyDataGridResult(){
        return this.keyDataCurrentData();
    }

    getCurrentKeyDataGridResult(){
        return this.currentKeyDataResults;
    }

    getCurrentKeyData(){
        return this.currentSelectedKeyData;
    }

    getCurrentKeyDataIndex(){
        return this.currentSelectedKeyDataIndex;
    }

    setCurrentKeyDataGridResult(data): void{
        this.currentKeyDataResults= data;
    }

    setCurrentKeyData(data): void{
        this.currentSelectedKeyData = data;
    }

    setCurrentKeyDataIndex(index): void{
        this. currentSelectedKeyDataIndex= index;
    }

    getOriginalRiCriteriaGridDataList() {
        return this.originalCriteriaGridData;
    }

    getCurrentRiCriteriaGridDataList() {
        return this.RICriteriaListData;
    }

    getSelectedCriteriaRecord() {
        return this.selectedCriteria;
    }

    getselectedCriteriaIndex() {
        return this.selectedCriteriaIndex;
    }

    setCurrentRiCriteriaGridDataList(currentCriteriaGridData: RICriteriaRecordDTO[]) {
        this.RICriteriaListData = currentCriteriaGridData;
    }

    setSelectedCriteriaRecord(selectedCriteria: RICriteriaRecordDTO) {
        this.selectedCriteria = selectedCriteria;
    }

    setSelectedCriteriaIndex(index: number) {
        this.selectedCriteriaIndex = index;
    }

    getOriginalRiTraceableResultList() {
        return this.originalRiTraceableResultList;
    }

    setOriginalRiTraceableResultList(originalRiTraceableResultList: RiTransactDTO[]) {
        this.originalRiTraceableResultList = originalRiTraceableResultList;
    }

    getCurrentRiTraceableResultList() {
        return this.currentRITraceableResultList;
    }

    setCurrentRiTraceableResultList(currentRiTraceableResultList: RiTransactDTO[]) {
        this.currentRITraceableResultList = currentRiTraceableResultList;
    }

    getcurrentRiTraceableResultRecord() {
        return this.currentRiTraceableResultRecord;
    }

    setcurrentRiTraceableResultRecord(currentRiTraceableResultRecord: RiTransactDTO) {
        this.currentRiTraceableResultRecord = currentRiTraceableResultRecord;
    }

    getCurrentRiTraceableResultIndex() {
        return this.currentRITraceableResultIndex;
    }

    setCurrentRiTraceableResultIndex(currentRiTraceableResultIndex: number) {
        this.currentRITraceableResultIndex = currentRiTraceableResultIndex;
    }

    clearRiInitiateFlags(): void {
        console.log("🔴 [Domain] RESETTING isInitiationStarted = false in clearRiInitiateFlags()", {
            timestamp: new Date().toISOString(),
            method: "clearRiInitiateFlags",
            previousValue: this.isInitiationStarted,
            stackTrace: new Error().stack
        });
        this.isInitiationStarted = false;
        this.isInitiationCompleting = false;
        this.isInitiationCanceled = false;
        this.isPendingInitialization = false;
    }

    initGridStateInfo(): void {
		this.resetGridStateInfo(this.getKeyName());
    }

    getKeyName(): string {
         return this.KEY_NAME;
    }
}


