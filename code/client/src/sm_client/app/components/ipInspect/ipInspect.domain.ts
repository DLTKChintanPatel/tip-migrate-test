import * as lodash from 'lodash';

import { ElementRef, Injectable, QueryList, signal } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { NcWorkFlowHoldStatusPromptComponent } from '../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.component';
import {IPInspectionResponseDTO} from "src/sm_client/app/common/dataservice/dto/iPInspectionResponseDTO.model";
import {InspectionCriteriaDTO} from "src/sm_client/app/common/dataservice/dto/inspectionCriteriaDTO.model";
import {InspectionSaveCritDTO} from "src/sm_client/app/common/dataservice/dto/inspectionSaveCritDTO.model";
import { TipSfeClockComponent } from 'src/sm_client/app/components/common/tipSfeClockAngular/tipSfeClock.component';
import { IPInspectRecord } from 'src/sm_client/app/common/dataservice/dto/iPInspectRecord.model';
import { ItemMasterControlFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/itemMasterControlForm/itemMasterControlForm.component';
import { QueryBuilderQueryType } from 'src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types';
import {IpType} from "src/sm_client/app/common/dataservice/domain/ipType.model";
import {ProcessFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component";
import {PartNumberFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import {FactoryFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/factoryFindForm/factoryFindForm.component";
import {LocationFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/locationFindForm/locationFindForm.component";
import {WarehouseFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/warehouseFindForm/warehouseFindForm.component";
import {PartGroupFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/partGroupFindForm/partGroupFindForm.component";
import {CommodityFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/commodityFindForm/commodityFindForm.component";
import {ProjectFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/projectFindForm/projectFindForm.component";
import {WorkOrderFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import {OperationFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component";
import {WorkCenterFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/workCenterFindForm/workCenterFindForm.component";
import {ProgramFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/programFindForm/programFindForm.component";
import {ContractFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/contractFindForm/contractFindForm.component";
import {StepOrderFindFormComponent} from "src/sm_client/app/components/common/findFormAngular/stepOrderFindForm/stepOrderFindForm.component";
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { BasicDropdownElement } from 'src/sm_client/app/types/tipBasicTypes';
import { IpCritRequiredTools } from 'src/sm_client/app/common/dataservice/domain/ipCritRequiredTools.model';
import { TipQaUiSignalComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-qa-ui-signal/tip-qa-ui.component';
import { SfePwadmin } from 'src/sm_client/app/common/dataservice/domain/sfePwadmin.model';
import { ShopFloorOperationInfo } from '../shopFloorExecution/shopFloorExecution.types';
import { ShopFloorExecutionDomain } from '../shopFloorExecution/shopFloorExecution.domain';
import { IpTypeFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/ipTypeFindForm/ipTypeFindForm.component';
import { AlternatePartFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/alternatePartFindForm/alternatePartFindForm.component';
import { CustomerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { FracasIdentifierFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/fracasIdentifierFindForm/fracasIdentifierFindForm.component';
import { LoginIdFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/loginIdFindForm/loginIdFindForm.component';
import { PartCriticalityFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partCriticalityFindForm/partCriticalityFindForm.component';
import { ProductGroupFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/productGroupFindForm/productGroupFindForm.component';
import { ProductSubGroupFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/productSubGroupFindForm/productSubGroupFindForm.component';
import { TipInfoDrilldownComponent } from 'src/sm_client/app/components/common/tipInfoDrilldown/tipInfoDrilldown.component';
import { IpSetup } from 'src/sm_client/app/common/dataservice/domain/ipSetup.model';
import { PaginatedGridDomain } from 'src/sm_client/app/components/tipBasicComponents/grid/paginatedGrid.domain';
import { DomainInterface } from "../../interfaces/domain.interface";

export type IpDomainEvents = "NC_RECORD_CHANGED" | "NC_RECORD_SAVE" | "CANCEL_DATA_ACTION_HISTORY" | "NC_RECORD_PROCESS" | "NC_MODIFY_KEY_DATA_UPDATED"
    | "CUSTOM_DATE_TIME_MODIFIED" | "UPDATE_STEP_NC_STATUS" | "RECORD_CHANGED_CHILD" | "RECORD_CHANGED" | "IP_RECORD_CHANGED" | "IP_RECORD_SAVE"
    | "IP_RECORD_CANCEL" | "SAVE_CONFIGURATION" | "UI_CONFIG_LANGUAGE_CHANGED" | "UPDATE_LANG"
    | "OPEN_IP_NC_HIST" | "IP_INSP_CREATED_UPDATE_OP_STATUS" | "SFE_SPLITTER_LOAD" | "TRACEABILITY_CLICK" | "PREP_QUERYBUILDER"
    | "TAKE_CONFIRMATION_TO_CLOSE_WORK_ORDER" | "REFRESH_CURRENT_DATA" | "INITIATE_IP" | "RECORD_REFRESHED";

export type CreateTcModalRecord = {
    updateOption?: string;
    replaceSerialNumber?: string;
    replacePartNumber?: string;
}

export interface IPInspectRecordExtended extends IPInspectRecord {
    priority?: string,
    enums?: BasicDropdownElement[],
    enumTypes?: BasicDropdownElement[],
    remarksUpdated?: boolean,
    loginId?: string,
    eventScope?: string,
}

export interface IpCritRequiredToolsExtended extends IpCritRequiredTools {
    req_satisfied?: boolean;
}

export type IpInspectRecordExtendExcludeKeys = 'ipRec'| 'critRequiredTools';
export interface IPInspectionResponseDTOExtended extends Omit<IPInspectionResponseDTO, IpInspectRecordExtendExcludeKeys> {
    ipRec?: IPInspectRecordExtended,
    isFromUpdateTcModal?: boolean,
    isFromIpMaintainance?: boolean,
    critRequiredTools?: IpCritRequiredToolsExtended[],
}
@Injectable({
    providedIn: "root"
})
export class IpInspectDomain extends PaginatedGridDomain<IPInspectRecord, IpDomainEvents> implements DomainInterface {
    private readonly KEY_NAME = 'compositeKey';
    stateToReturn: string;
    sessionSn: number;
    ipsn: number;
    defaultIptype:BasicDropdownElement[];
    externalDomain: ShopFloorExecutionDomain;
    memoMap: Map<string, string>;
    showIpInspectHeader: boolean;
    isStateFromIpUIConfig: boolean;
    ipType: any;
    readonly inspectDetails = signal<IPInspectionResponseDTOExtended>(null);
    origDetails: IPInspectionResponseDTOExtended;
    readonly ipSelectRow = signal<IPInspectRecord>({});
    originalIpSelectRow: IPInspectRecord;
    savedDataWarningMsgs: string[][];
    ipInspectListGridData: IPInspectRecord[];
    readonly flagChange = signal<boolean>(false);
    readonly lockedSn = signal<number>(0);
    ncPwAdmin: any;
    readonly ipSetup = signal<IpSetup>({});
    readonly isShopFloorIP = signal<boolean>(false);
    readonly queryCheckBoxData = signal<any>({});
    allSelectedListRows: any[];
    readonly ncHoldStatusWorkflow = signal<boolean>(false);
    validationMap: Map<string, any>;
    processCodeByOperationStep: any;
    readonly recordLockStatusMessage = signal<string>('');
    currentIpInspectInspectionGridData:InspectionSaveCritDTO[];
    readonly selectedCriteria = signal<InspectionSaveCritDTO>(null);
    selectedRowIndex: number;
    readonly ipInspectInspectionGridData = signal<InspectionSaveCritDTO[]>([]);
    // COMMENTED OUT: Cache mechanism removed to fix stale data bug after reverse operation
    // The cache added complexity without sufficient benefit since parent component already loads fresh data from server
    // Always using fresh data ensures consistency and prevents stale cache issues
    // currentGridRecordPk: number; // TFS-2559328: Track which record the grid data belongs to (persists across component destroy/create)
    displayLabelID: {
        "workOrder":         string,
        "ncRecNum":          string,
        "ncPn":              string,
        "ncFactoryCode":     string,
        "operationCode":     string,
        "ncLocation":        string,
        "ncProgramcode":     string,
        "ncPartCriticality": string,
        "workCenter":        string,
        "ncContract":        string,
        "manufacturer":      string,
        "customerNumber":    string,
        "workSupervisor":    string,
        "processCode":       string,
        "partFamily":        string,
        "ncToolNum":         string,
        "binLocationCode":   string,
        "ncPo":              string,
        "ncProject":         string,
        "ncSupplier":        string,
        "siteCode":          string
    };

    isStateFromCaUIConfig: boolean;
    userData: any;
    IPAccess: string;
    readonly lockedByOther = signal<boolean>(false);
    readonly ipPwadmin = signal<any>({});
    ipInspectMessage: string;
    ipInspectYesNoMessage: string;
    lookupObj: any;
    ipDto: any;
    ipTypes: IpType[] = [];
    ignoreUrl: boolean;
    part: any;
    readonly locus = signal<string>('');
    readonly woInfo = signal<any>({});
    alreadyWarnedForClockOn: boolean;
    isSkipDone: boolean;
    currentIpGridResults: IPInspectRecord[];
    currentIpRecordIndex: number;
    operation: any;
    readonly step = signal<any>(null);
    currentOperationInfo: any;
    selectedWorkOrderData: any;
    selectedWorkOrderDatarouteRev: any;
    sfePwAdmin: SfePwadmin; 
    newNcFromIP: any;
    allAttachmentBars: TipAttachmentBarComponent[];
    savedDataConfirmMsgs: Array<string>[];
    ncWorkFlowStatus = new LazyLoadedChildHelper<NcWorkFlowHoldStatusPromptComponent>();
    tipSfeClockComponent = new LazyLoadedChildHelper<TipSfeClockComponent>();
    assigned: string[];
    unassigned: string[];
    focusId: string;
    eventScope: string;
    ipDtoOrig: any;
    processFindForm = new LazyLoadedChildHelper<ProcessFindFormComponent>();
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    factoryFindForm = new LazyLoadedChildHelper<FactoryFindFormComponent>();
    locationFindForm = new LazyLoadedChildHelper<LocationFindFormComponent>();
    warehouseFindForm = new LazyLoadedChildHelper<WarehouseFindFormComponent>();
    partGroupFindForm = new LazyLoadedChildHelper<PartGroupFindFormComponent>();
    commodityFindForm = new LazyLoadedChildHelper<CommodityFindFormComponent>();
    projectFindFormComponent = new LazyLoadedChildHelper<ProjectFindFormComponent>();
    workOrderFindForm = new LazyLoadedChildHelper<WorkOrderFindFormComponent>();
    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    workCenterFindForm = new LazyLoadedChildHelper<WorkCenterFindFormComponent>();
    programFindForm = new LazyLoadedChildHelper<ProgramFindFormComponent>();
    contractFindForm = new LazyLoadedChildHelper<ContractFindFormComponent>();
    itemMasterControlForm = new LazyLoadedChildHelper<ItemMasterControlFindFormComponent>();
    stepOrderFindForm = new LazyLoadedChildHelper<StepOrderFindFormComponent>();
    partCriticalityCodeFindForm = new LazyLoadedChildHelper<PartCriticalityFindFormComponent>();
    productGroupFindForm = new LazyLoadedChildHelper<ProductGroupFindFormComponent>();
    productSubGroupFindForm = new LazyLoadedChildHelper<ProductSubGroupFindFormComponent>();
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    fracasIndentifierFindForm = new LazyLoadedChildHelper<FracasIdentifierFindFormComponent>();
    loginIdFindForm = new LazyLoadedChildHelper<LoginIdFindFormComponent>();
    infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    alternatePartFindForm = new LazyLoadedChildHelper<AlternatePartFindFormComponent>();
    ipTypeFindForm = new LazyLoadedChildHelper<IpTypeFindFormComponent>();
    preventIPInspectionCreation: boolean;
    readonly preventIPInspectionCompletion = signal<boolean>(false);
    clockState: any;
    sfeOperation: ShopFloorOperationInfo;
    qfQuery: QueryBuilderQueryType;
    lastQuery: QueryBuilderQueryType;
    ipSkipLotModal: ElementRef;
    ipCreateModal: ElementRef;
    historyModal: ElementRef;
    ipTraceabilityModal: ElementRef;
    dataGrid: GridComponent;
    gridSettings: any;
    ipInspectListGridDataSource: TipGridDataSource<IPInspectRecord>;
    createElementComponentList!: QueryList<TipQaUiSignalComponent>;
    ipTraceGrid: GridComponent
    editClosedComment: string;
    stepQty: number;
    ipStatus: Map<string, string> = new Map();
    topicSubscribers: any[] = [];
    isRecordRefreshing: boolean = false;
    wasRecordLockedByOther: boolean = false;
    ipListForDownload: IPInspectRecord[];

    constructor () {
        super();
        this.memoMap = new Map();
        this.showIpInspectHeader = true;
        this.isStateFromIpUIConfig = false;
        this.ipType = null;
        this.inspectDetails.set({ "ipRec": {} });
        this.origDetails = {};
        this.ipSelectRow.set({});
        this.ipInspectListGridData = [];
        this.currentIpGridResults = [];
        this.flagChange.set(false);
        this.lockedSn.set(0);
        this.ncPwAdmin = {};
        this.ipSetup.set({});
        this.isShopFloorIP.set(false);
        this.queryCheckBoxData.set({});
        this.clearQueryCheckBoxData();
        this.allSelectedListRows = [];
        this.ncHoldStatusWorkflow.set(false);
        this.validationMap = new Map();
        this.processCodeByOperationStep = null;
        this.allAttachmentBars = [];
        this.woInfo.set({});
        this.displayLabelID = {
            "workOrder":         'WORK_ORDER',
            "ncRecNum":          'RECEIVER_NUMBER',
            "ncPn":              'PART_NUMBER',
            "ncFactoryCode":     'FACTORY_CODE',
            "operationCode":     'OPERATION_CODE',
            "ncLocation":        'LOCATION',
            "ncProgramcode":     'PROGRAM_CODE',
            "ncPartCriticality": 'PART_CRITICALITY',
            "workCenter":        'WORK_CENTER',
            "ncContract":        'CONTRACT',
            "manufacturer":      'MANUFACTURER',
            "customerNumber":    'CUSTOMER_NUMBER',
            "workSupervisor":    'WORK_SUPERVISOR',
            "processCode":       'PROCESS_CODE',
            "partFamily":        'PART_FAMILY',
            "ncToolNum":         'TOOL_NUMBER',
            "binLocationCode":   'BIN_LOCATION',
            "ncPo":              'PO',
            "ncProject":         'PROJECT',
            "ncSupplier":        'SUPPLIER',
            "siteCode":          'SITE_CODE'
        };
        this.inspectDetails.set({ "ipRec": {} });
        this.ipPwadmin.set({});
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

    clear () {
        this.isStateFromCaUIConfig = false;
        this.inspectDetails.set({ "ipRec": {} });
        this.origDetails = {};
        this.ipSelectRow.set({});
        this.clearMemoText();
        this.clearQueryCheckBoxData();
        this.processCodeByOperationStep = null;
        this.allAttachmentBars = [];
        this.initGridStateInfo();
    }

    clearQueryCheckBoxData() {
        this.queryCheckBoxData.set({
            waitingInspection: true,
            startedInspection: false,
            completedInspection: false
        });
    }

    getFlagChange () {
        return this.flagChange();
    }

    setFlagChange ( newVal ) {
        this.flagChange.set(newVal ? true : false);
    }

    setIsStateFromIpUIConfig ( value ) {
        this.isStateFromIpUIConfig = value;
    }

    getIsStateFromIpUIConfig () {
        return this.isStateFromIpUIConfig;
    }

    getMemoText ( keyString ) {
        if ( this.memoMap.has( keyString ) ) {
            return this.memoMap.get( keyString );
        } else {
            return null;
        }
    }

    setMemoText ( keyString, keyValue ) {
        this.memoMap.set( keyString, keyValue );
    }

    clearMemoText () {
        this.memoMap.clear();
    }

    getIpType () {
        return this.ipType;
    }

    setIpType ( type ) {
        this.ipType = type;
    }

    getNcPwAdmin () {
        return this.ncPwAdmin;
    }

    setNcPwAdmin ( ncPwAdmin ) {
        this.ncPwAdmin = ncPwAdmin;
    }
    getOriginalInspectionGridDataList(){
            return this.ipInspectInspectionGridData();
    }
    setOriginalInspectionGridDataList(data: InspectionSaveCritDTO[]){
        this.ipInspectInspectionGridData.set(data);
    }
    getCurrentInspectionGridDataList(){
        return this.currentIpInspectInspectionGridData;
    }
    setCurrentInspectionGridDataList(data: InspectionSaveCritDTO[]){
        this.currentIpInspectInspectionGridData = data;
    }
    getSelectedCriteriaRecord(){
        return this.selectedCriteria();
    }
    setSelectedCriteriaRecord(data: InspectionCriteriaDTO){
        this.selectedCriteria.set(data);
    }
    getSelectedRowIndex(){
        return this.selectedRowIndex;
    }
    setSelectedRowIndex(index: number){
        this.selectedRowIndex = index;
    }

    getOriginalGridData() {
        return this.ipInspectListGridData;
    }

    getCurrentGridResults() {
        return this.currentIpGridResults;
    }

    getSelectedListRow() {
        return this.ipSelectRow();
    }

    getCurrentRecordIndex() {
        return this.currentIpRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: IPInspectRecord[]) {
        this.ipInspectListGridData = originalGridData;
    }

    setCurrentGridResults(currentIpGridResults: IPInspectRecord[]) {
        this.currentIpGridResults = currentIpGridResults;
    }

    setSelectedListRow(currentSelectedRecord: IPInspectRecord) {
        this.originalIpSelectRow = structuredClone(currentSelectedRecord);
        this.ipSelectRow.set(currentSelectedRecord);
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentIpRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    initGridStateInfo() {
		this.resetGridStateInfo(this.getKeyName());
    }

    getKeyName(): string {
        return this.KEY_NAME;
    }

}

