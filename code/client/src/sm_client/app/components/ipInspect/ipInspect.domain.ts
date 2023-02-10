// LINT_TAG 6CE4C2AB25BCFDE43C02848A923B65E987F501CC7A803C42B4F6891FA3AB7557
'use strict';
import $log from 'hlog';

import { ElementRef, Injectable } from "@angular/core";
import { EventQueueService } from "../../appEvent/event.queue.service";
// import { SfeClock } from '../../common/dataservice/domain/sfeClock.model';
// import { NonconformanceDTO } from '../../common/dataservice/dto/nonconformanceDTO.model';
// import { NcPwadmin } from '../../common/dataservice/domain/ncPwadmin.model';
// import { SnUpperLevel } from '../../common/dataservice/domain/snUpperLevel.model';
// import { SnPwadmin } from '../../common/dataservice/domain/snPwadmin.model';
// import { NcSQMListDTO } from '../../common/dataservice/dto/ncSQMListDTO.model';
// import { QueryBuilderQueryType } from '../tipBasicComponents/query-builder/query-builder.types';
// import { NcTypeExtDTO } from '../../common/dataservice/dto/ncTypeExtDTO.model';
// import { TipSfeClockComponent } from '../common/tipSfeClockAngular/tipSfeClock.component';
// import { NcProcessReport } from '../../common/dataservice/domain/ncProcessReport.model';
// import { GetNcTypeToNcProcessReportTypeDTO } from '../../common/dataservice/dto/getNcTypeToNcProcessReportTypeDTO.model';
// import { Nonconform } from '../../common/dataservice/domain/nonconform.model';
import { TipAttachmentBarComponent, TipAttachmentSettings } from '../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
// import { CaPwadmin } from '../../common/dataservice/domain/caPwadmin.model';
// import { NclineD } from '../../common/dataservice/domain/nclineD.model';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { TipInfoDrilldownComponent } from '../common/tipInfoDrilldown/tipInfoDrilldown.component';
// import { StepOrderFindFormComponent } from '../common/findFormAngular/stepOrderFindForm/stepOrderFindForm.component';
// import { ExtendedNonconformanceDTO } from './nonconformanceCommon.controller';
import { SupplierRestrictionObj } from '../../types/tipBasicTypes';
import { NcWorkFlowHoldStatusPromptComponent } from '../tipCommonComponents/nc-work-flow-hold-status-prompt/nc-work-flow-hold-status-prompt.component';
import {IPInspectionResponseDTO} from "../../common/dataservice/dto/iPInspectionResponseDTO.model";
import {InspectionCriteriaDTO} from "../../common/dataservice/dto/inspectionCriteriaDTO.model";
import {InspectionSaveCritDTO} from "../../common/dataservice/dto/inspectionSaveCritDTO.model";
import { TipSfeClockComponent } from '../common/tipSfeClockAngular/tipSfeClock.component';
import { IPInspectRecord } from '../../common/dataservice/dto/iPInspectRecord.model';
import { ItemMasterControlFindFormComponent } from '../common/findFormAngular/itemMasterControlForm/itemMasterControlForm.component';
import { QueryBuilderQueryType } from '../tipBasicComponents/query-builder/query-builder.types';
import {IpType} from "../../common/dataservice/domain/ipType.model";
import {ProcessFindFormComponent} from "../common/findFormAngular/processFindForm/processFindForm.component";
import {PartNumberFindFormComponent} from "../common/findFormAngular/partNumberFindForm/partNumberFindForm.component";
import {FactoryFindFormComponent} from "../common/findFormAngular/factoryFindForm/factoryFindForm.component";
import {LocationFindFormComponent} from "../common/findFormAngular/locationFindForm/locationFindForm.component";
import {WarehouseFindFormComponent} from "../common/findFormAngular/warehouseFindForm/warehouseFindForm.component";
import {PartGroupFindFormComponent} from "../common/findFormAngular/partGroupFindForm/partGroupFindForm.component";
import {CommodityFindFormComponent} from "../common/findFormAngular/commodityFindForm/commodityFindForm.component";
import {ProjectFindFormComponent} from "../common/findFormAngular/projectFindForm/projectFindForm.component";
import {WorkOrderFindFormComponent} from "../common/findFormAngular/workOrderFindForm/workOrderFindForm.component";
import {OperationFindFormComponent} from "../common/findFormAngular/operationFindForm/operationFindForm.component";
import {WorkCenterFindFormComponent} from "../common/findFormAngular/workCenterFindForm/workCenterFindForm.component";
import {ProgramFindFormComponent} from "../common/findFormAngular/programFindForm/programFindForm.component";
import {ContractFindFormComponent} from "../common/findFormAngular/contractFindForm/contractFindForm.component";
import {StepOrderFindFormComponent} from "../common/findFormAngular/stepOrderFindForm/stepOrderFindForm.component";
import { GridComponent } from '../tipBasicComponents/grid/grid.component';
import lodash from 'lodash';
import { TipGridDataSource } from '../tipBasicComponents/grid/gridDataSource.util';
import { BasicDropdownElement } from 'src/sm_client/app/types/tipBasicTypes';
import { IpCritRequiredTools } from '../../common/dataservice/domain/ipCritRequiredTools.model';

export type IpDomainEvents = "NC_RECORD_CHANGED" | "NC_RECORD_SAVE" | "CANCEL_DATA_ACTION_HISTORY" | "NC_RECORD_PROCESS" | "NC_MODIFY_KEY_DATA_UPDATED"
    | "CUSTOM_DATE_TIME_MODIFIED" | "UPDATE_STEP_NC_STATUS" | "RECORD_CHANGED_CHILD" | "RECORD_CHANGED" | "IP_RECORD_CHANGED" | "IP_RECORD_SAVE"
    | "IP_RECORD_CANCEL" | "IP_FOCUS" | "SAVE_CONFIGURATION" | "CUSTOM_DATE_TIME_MODIFIED" | "UI_CONFIG_LANGUAGE_CHANGED" | "UPDATE_LANG"
    | "OPEN_IP_NC_HIST" | "IP_INSP_CREATED_UPDATE_OP_STATUS" | "UPDATE_STEP_NC_STATUS" | "SFE_SPLITTER_LOAD" | "TRACEABILITY_CLICK" | "PREP_QUERYBUILDER"
    | "TAKE_CONFIRMATION_TO_CLOSE_WORK_ORDER" | "REFRESH_CURRENT_DATA";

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
export class IpInspectDomain extends EventQueueService<IpDomainEvents, any> implements DomainInterface {

    //
    defaultIptype:BasicDropdownElement[];
    externalDomain: any;
    memoMap: Map<string, string>;
    showIpInspectHeader: boolean;
    isStateFromIpUIConfig: boolean;
    ipType: any;
    inspectDetails: IPInspectionResponseDTOExtended;
    origDetails: IPInspectionResponseDTOExtended;
    ipSelectRow: any;
    originalIpSelectRow: any;
    savedDataWarningMsgs:any[];
    ipInspectListGridData: any[];
    flagChange: boolean;
    lockedSn: number;
    ncPwAdmin: any;
    ipSetup: any;
    isShopFloorIP: boolean;
    queryCheckBoxData: any;
    allSelectedListRows: any[];
    ncHoldStatusWorkflow: boolean;
    validationMap: Map<string, any>;
    processCodeByOperationStep: any;
    allAttachmentBarSettings: any[];
    recordLockStatusMessage:string;
    currentIpInspectInspectionGridData:InspectionSaveCritDTO[];
    selectedCriteria: InspectionSaveCritDTO;
    selectedRowIndex: number;
    ipInspectInspectionGridData: InspectionSaveCritDTO[];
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

    //
    isStateFromCaUIConfig: boolean;
    userData: any;
    IPAccess: string;
    lockedByOther: boolean;
    ipPwadmin: any;
    ipInspectMessage: string;
    ipInspectYesNoMessage: string;
    lookupObj: any;
    ipDto: any;
    ipTypes: IpType[];
    ignoreUrl: boolean;
    part: any;
    partObj: any;
    locus: string;
    woInfo: any;
    alreadyWarnedForClockOn: boolean;
    isSkipDone: boolean;
    currentIpGridResults: any;
    currentIpRecordIndex: number;
    operation: any;
    step: any;
    currentOperationInfo: any;
    selectedWorkOrderData: any;
    selectedWorkOrderDatarouteRev: any;
    sfePwAdmin: any; // Need to set type after SFE Domain migration
    newNcFromIP: any;
    allAttachmentBars: TipAttachmentBarComponent[];
    savedDataConfirmMsgs: Array<string>[];
    ncWorkFlowStatus = new LazyLoadedChildHelper<NcWorkFlowHoldStatusPromptComponent>();
    tipSfeClockComponent = new LazyLoadedChildHelper<TipSfeClockComponent>();
    assigned: string[];
    unassigned: string[];
    focusId: string;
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
    preventIPInspectionCreation: boolean;
    preventIPInspectionCompletion: boolean;
    clockState: any;
    sfeOperation: any;
    qfQuery: QueryBuilderQueryType;
    lastQuery: QueryBuilderQueryType;
    ipSkipLotModal: ElementRef;
    ipCreateModal: ElementRef;
    historyModal: ElementRef;
    ipTraceabilityModal: ElementRef;
    dataGrid: GridComponent;
    gridSettings: any;
    ipInspectListGridDataSource: TipGridDataSource<any>;

    constructor () {
        super();
        this.memoMap = new Map();
        this.showIpInspectHeader = true;
        this.isStateFromIpUIConfig = false;
        this.ipType = null;
        this.inspectDetails = { "ipRec": {} };
        this.origDetails = {};
        this.ipSelectRow = {};
        this.ipInspectListGridData = [];
        this.flagChange = false;
        this.lockedSn = 0;
        this.ncPwAdmin = {};
        this.ipSetup = {};
        this.isShopFloorIP = false;
        this.queryCheckBoxData = {};
        this.clearQueryCheckBoxData();
        this.allSelectedListRows = [];
        this.ncHoldStatusWorkflow = false;
        this.validationMap = new Map();
        this.processCodeByOperationStep = null;
        this.allAttachmentBarSettings = [];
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
        this.inspectDetails = { "ipRec": {} };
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
        this.inspectDetails = { "ipRec": {} };
        this.origDetails = {};
        this.ipSelectRow = {};
        this.clearMemoText();
        this.clearQueryCheckBoxData();
        this.processCodeByOperationStep = null;
        this.allAttachmentBarSettings = [];
    }

    clearQueryCheckBoxData() {
        this.queryCheckBoxData.waitingInspection = true;
        this.queryCheckBoxData.startedInspection = false;
        this.queryCheckBoxData.completedInspection = false;
    }

    getFlagChange () {
        return this.flagChange;
    }

    setFlagChange ( newVal ) {
        this.flagChange = newVal ? true : false;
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
            return this.ipInspectInspectionGridData;
    }
    setOriginalInspectionGridDataList(data: InspectionSaveCritDTO[]){
        this.ipInspectInspectionGridData = data;
    }
    getCurrentInspectionGridDataList(){
        return this.currentIpInspectInspectionGridData;
    }
    setCurrentInspectionGridDataList(data: InspectionSaveCritDTO[]){
        this.currentIpInspectInspectionGridData = data;
    }
    getSelectedCriteriaRecord(){
        return this.selectedCriteria;
    }
    setSelectedCriteriaRecord(data: InspectionCriteriaDTO){
        this.selectedCriteria = data;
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
        return this.ipSelectRow;
    }

    getCurrentRecordIndex() {
        return this.currentIpRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: any[]) {
        this.ipInspectListGridData = originalGridData;
    }

    setCurrentGridResults(currentIpGridResults: any[]) {
        this.currentIpGridResults = currentIpGridResults;
    }

    setSelectedListRow(currentSelectedRecord: any) {
        this.originalIpSelectRow = lodash.cloneDeep(currentSelectedRecord);
        this.ipSelectRow = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentIpRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

}

