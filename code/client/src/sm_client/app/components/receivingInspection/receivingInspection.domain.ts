'use strict';
import { Injectable } from '@angular/core';
import lodash from 'lodash';
import { EventQueueService } from '../../appEvent/event.queue.service';
import { RiTransactDTO } from '../../common/dataservice/dto/riTransactDTO.model';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { CommodityFindFormComponent } from '../common/findFormAngular/commodityFindForm/commodityFindForm.component';
import { CustomerFindFormComponent } from '../common/findFormAngular/customerFindForm/customerFindForm.component';
import { ManufacturerFindFormComponent } from '../common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { OperationFindFormComponent } from '../common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartFamilyFindFormComponent } from '../common/findFormAngular/partFamilyFindForm/partFamilyFindForm.component';
import { PartGroupFindFormComponent } from '../common/findFormAngular/partGroupFindForm/partGroupFindForm.component';
import { PartNumberFindFormComponent } from '../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { SupplierFindFormComponent } from '../common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { WarehouseFindFormComponent } from '../common/findFormAngular/warehouseFindForm/warehouseFindForm.component';
import { QueryBuilderQueryType } from '../tipBasicComponents/query-builder/query-builder.types';
import { RiFirstArticle } from '../../common/dataservice/domain/riFirstArticle.model';
import { RiFirstArticleTransact } from '../../common/dataservice/domain/riFirstArticleTransact.model';
import { RICriteriaRecordDTO } from '../../common/dataservice/dto/rICriteriaRecordDTO.model';
import { RIIdentificationRecordDTO } from '../../common/dataservice/dto/rIIdentificationRecordDTO.model';
import { RiSetup } from '../../common/dataservice/domain/riSetup.model';
import { ReceivingInspectionRecordDTO } from '../../common/dataservice/dto/receivingInspectionRecordDTO.model';
import { RIInitiation } from './receivingInspectionModals/RIInitiation/RIInitiation.component';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { RISerialNumber } from './receivingInspectionModals/RISerialNumber/RISerialNumber.component';
import { RITraceability } from './receivingInspectionModals/RITraceability/RITraceability.component';
import { LinkedNcDTO } from '../../common/dataservice/dto/linkedNcDTO.model';
import { RISkipLot } from './receivingInspectionModals/RISkipLot/RISkipLot.component';
import { RiNcHistory } from './receivingInspectionModals/RiNcHistory/RiNcHistory.component';
import { RIInventoryMaster } from './receivingInspectionModals/RIInventoryMaster/RIInventoryMaster.component';
import { RiSelectSI } from './receivingInspectionModals/riSelectSI/riSelectSI.component';
import { TipEmailReportComponent } from '../tipBasicComponents/tip-email-report/tip-email-report.component';
import { TipQaUiElement } from '../tipBasicComponents/tip-qa-ui/tip-qa-ui.types';
import { RiTraceableElementSelect } from './receivingInspectionModals/riTraceableElementSelect/riTraceableElementSelect.component';
import { RiRecord } from '../../common/dataservice/domain/riRecord.model';
import { PaginatedGridDomain } from '../tipBasicComponents/grid/paginatedGrid.domain';
import { RiPwadmin } from '../../common/dataservice/domain/riPwadmin.model';
import { UserData } from '../../common/user/user';
import { GridComponent } from '../tipBasicComponents/grid/grid.component';

export type ReceivingInspectionDomainEventTypes = 
"CUSTOM_DATE_TIME_MODIFIED" 
| "RECEIVING_INSPECTION_RECORD_CHANGED" 
| "SAVE_RECEIVING_INSPECTION_CHANGES" 
| "CANCEL_RECEIVING_INSPECTION_CHANGES" 
| "ADD_SI_RECORD" 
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

@Injectable({
    providedIn: 'root'
})
export class ReceivingInspectionDomain extends PaginatedGridDomain<ReceivingInspectionRecordDTO, ReceivingInspectionDomainEventTypes > implements DomainInterface{
     private readonly KEY_NAME = 'compositeKey';
    stateToReturn: string;
    sessionSn: number;
    isScreenReadOnly: boolean;
    dataGrid: GridComponent;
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
    receivingInspectionListData: ReceivingInspectionRecordDTO[];
    currentReceivingInspectionGridResults: ReceivingInspectionRecordDTO[];
    currentRIIndex:number;
    firstRILoad: boolean;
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
    query: any;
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
    riAssociatedSubTierSuppliersGridData : any[];
    currentSelectedAssociatedSubTierSuppliers : any[];

    //keyData grid
    keyDataCurrentData: keyDataType[];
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
    initiationCriteria: boolean;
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
    gridSettings: any;
    queryBuilderUsed: boolean;
    previewCriteriaLoaded: boolean;

    constructor() {
        super();
        this.isScreenReadOnly = true;
        this.riSetup = {};
        this.riFirstArticle = {};
        this.riAssociatedSubTierSuppliersGridData = [];
        this.currentSelectedAssociatedSubTierSuppliers = [];
        this.allowViewEditInspections = false;
        this.lockedSn = 0;
        this.saveRiSubTiersFromInitiation = false;
        // Query Check boxes
        this.queryCheckBoxData = {};
        this.clearQueryCheckBoxData();
        this.validationMap = new Map();

        this.clear();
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
        this.receivingInspectionListData = [];
        this.currentReceivingInspectionGridResults = [];
        this.currentRIIndex = -1;
        this.firstRILoad = true;
        this.currentSelectedRI = {};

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
        this.riAssociatedSubTierSuppliersGridData = [];
        this.currentSelectedAssociatedSubTierSuppliers = [];
        this.setIdentificationToEditMode = false;
        this.isInitiationStarted = false;
        this.isInitiationCompleting = false;
        this.isInitiationCanceled = false;
        this.queryBuilderUsed = false;
        this.isPendingInitialization = false;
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
            lodash.merge(this.modifiedRiIdentRec, lodash.cloneDeep(this.riIdentRec));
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
        this.keyDataCurrentData
    }

    getCurrentKeyDataGridResult(){
        this.currentKeyDataResults;
    }

    getCurrentKeyData(){
        this.currentSelectedKeyData;
    }

    getCurrentKeyDataIndex(){
        this.currentSelectedKeyDataIndex;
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

    getGridSetting() {
        return this.gridSettings;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    initGridStateInfo() {
		this.resetGridStateInfo(this.getKeyName());
    }

    setSelectedListRow(selectedListRow: any): void {
        this.currentSelectedRI = selectedListRow;
		this.setSelectedHeaderRowIndex(this.currentRIIndex);
    }

    getSelectedListRow(): any {
            return this.currentSelectedRI;
    }

    getAllSelectedListRows(): any[] {
        return super.getAllSelectedListRows();
    }

    getKeyName(): string {
         return this.KEY_NAME;
    }

    private hasCompositeKeys(): boolean {
        // Check if current grid data has composite keys
        return this.currentReceivingInspectionGridResults && 
               this.currentReceivingInspectionGridResults.length > 0 &&
               this.currentReceivingInspectionGridResults.some(item => !!item.compositeKey);
    }
}


