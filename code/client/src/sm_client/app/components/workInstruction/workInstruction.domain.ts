'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from '../../appEvent/event.queue.service';
import { IpSetup } from "src/sm_client/app/common/dataservice/domain/ipSetup.model";
import { RoutingListDTO } from "src/sm_client/app/common/dataservice/dto/routingListDTO.model";
import { WorkOrderQueryResult } from "src/sm_client/app/common/dataservice/dto/workOrderQueryResult.model";
import DataSource from "devextreme/data/data_source";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import * as lodash from 'lodash';
import { SnSpecInstructions } from 'src/sm_client/app/common/dataservice/domain/snSpecInstructions.model';
import { WoOpStepResultTextDTO } from 'src/sm_client/app/common/dataservice/dto/woOpStepResultTextDTO.model';
import { GWorkOrders } from 'src/sm_client/app/common/dataservice/domain/gWorkOrders.model';
import { MODULE_NAME } from '../common/enums-angular';
import { DomainInterface } from "../../interfaces/domain.interface";

export type WorkInstructionDomainEventTypes = 'OPERATION_CHANGED' |
    'UPDATE_LANG'|
    'OP_STEP_LIST_CHANGED'|
    'OP_STEP_CHANGED'|
    'WORK_INSTRUCTIONS_CLEARED'|
    'UPDATE_WORK_ORDER_SELECTION' |
    'SPECIFIC_INSTRUCTION_CHANGED' |
    'SAVE_ELEMENT_REL' |
    'SPECIFIC_INSTRUCTION_LIST_CHANGED' |
    'APPROVAL_PARENT_RECORD_CHANGED' |
    'WO_RECORD_CHANGED' |
    'SPECIFIC_LIST_GRID_DATA_CLEARED' |
    'RESET_ALL_DIRTY_FLAGS';

const TIC = new WeakMap();
const AP = new WeakMap();

export type PartitionedHtmlStringsAndSpanIds = {
    instructionStringsPartionedBySpan: string[];
    customElementSpanIds: number[];
}

export interface WILockState {
    lockedWorkOrder: string;
    lockedByOther: boolean;
    recordLockStatusMessage: string;
    pendingSaveCount: number;
    isStepOrderDirty: boolean;
    lastWorkOrder: string;
    lockedWorkOrdersByOthers: string[];
}

export interface WISpecificInstructionLockState {
    lockedSn: number;
    lockedByOther: boolean;
    recordLockStatusMessage: string;
    lastCheckedLockSn: number;
    lockedWorkOrdersByOthers: string[];
}

@Injectable({
    providedIn: 'root',
})
export class WorkInstructionDomain extends EventQueueService<WorkInstructionDomainEventTypes, any> implements DomainInterface {

    queryData: QueryType;
    isOperationAccesible: boolean;
    fullScreenDisable: boolean;
    dataObject: DataObject;
    screenIsViewOnly: boolean;
    workInstructions: WorkInstructionsDTO;
    ipSetup: IpSetup;
    moduleSetupCanEdit: boolean;
    planningApprovalType: string;
    sfeSetup: any;
    alwEditRouteInspStepOnly: boolean;
    recordEdited: boolean;
    accessType: string;
    woMaxStepOrder: number;
    woMaxStepOrderSub: number;
    selectedRouting: RoutingListDTO;
    queryRouteType: any;
    mapSource: DataSource;
    specificInstructionAttachmentBarSettings: any;
    specificInstructionAttachmentBars: TipAttachmentBarComponent[];
    allAttachmentBars: TipAttachmentBarComponent[];
    current: any;
    customDataCaptureView: any;
    allowedOpMethods: string[];
    attachmentGrpList: TipAttachmentSettings | null;
    visibleAttachmentGrpList: TipAttachmentSettings | null;
    canEditCurrentOperationStep: boolean;
    saveDataDisable: boolean;
    recordAssetGroupsGridData: any;
    newRecord: boolean;
    active: boolean;
    gridSettings: any;
    woListGridData: WorkOrderQueryResult[];
    routeListGridData: RoutingListDTO[];
    auditTrailRouteRev: number | null;
    maxRouteRev: number | null;
    planningApprovalTypeForChangeEvent: string;

    // 4619
    serialNumbers: any;
    failedPreReleaseMaterialSerialNumbers: any;
    failedOpSerialNumbers: any;
    assignedSerialNumbers: any;
    scrapStatusBySerial: Map<any,any>;
    openNcSerialNumbers: any;
    changeCommentsAttachSettings: TipAttachmentSettings;
    wiLockState: WILockState = {
        lockedWorkOrder: '',
        lockedByOther: false,
        recordLockStatusMessage: '',
        pendingSaveCount: 0,
        isStepOrderDirty: false,
        lastWorkOrder: '',
        lockedWorkOrdersByOthers: []
    };
    topicSubscribers: any[] = [];

    // Specific Instruction Lock (independent of work order lock)
    wiSpecInstLockState: WISpecificInstructionLockState = {
        lockedSn: 0,
        lockedByOther: false,
        recordLockStatusMessage: '',
        lastCheckedLockSn: null,
        lockedWorkOrdersByOthers: []
    };
    wiSpecInstTopicSubscribers: any[] = [];
    readonly wiSpecInstLockModuleCode: string = MODULE_NAME.SN;
    readonly wiLockModuleCode: string = MODULE_NAME.WO;

    // Method required by lock infrastructure
    setScreenReadOnlyForSpecInst(): void {}

    /**
     * Clear Specific Instruction lock state
     * @param resetLastChecked - Optional: also reset lastCheckedLockSn (used on component destroy)
     */
    clearSpecificInstructionLockState(resetLastChecked: boolean = false): void {
        this.wiSpecInstLockState.lockedSn = 0;
        this.wiSpecInstLockState.lockedByOther = false;
        this.wiSpecInstLockState.recordLockStatusMessage = '';
        if (resetLastChecked) {
            this.wiSpecInstLockState.lastCheckedLockSn = null;
        }
    }

    constructor () {
        super();
        TIC.set( this, {} );
        AP.set( this, {} );

        this.queryData = {};
        this.dataObject = {};

        this.isOperationAccesible = true;
        this.fullScreenDisable = true;
        this.sfeSetup = {
            sfePwAdmin: {}
        }
        //this.currentOperationInfo = {};
        //this.selectedWorkOrderData = {};

        //this.ncType = {};
        //this.ncSerailMasterList = {};
        //this.isNcNonTraceble = false;
        //this.isNcLotControlled = false;
        //this.isNcSerialized = false;
        //this.highestLetter = '';
        // this.originalOperationGridData = []; // This hold the pure data which comes from the DB (without sorting or filterting). This is needed to check prior operation are complete or not

        // this.enums = new Enums();
        this.planningApprovalType = '';
        this.gridSettings = {};

        // this.infoTI = {
        //     "queryType":      'SFE_TI',
        //     "query":          'getSFETraceableItemList',
        //     "recordIndex":    0,
        //     "gridController": "sfeListGridContainerTI",
        //     "gridConfig":     {},
        //     "gridData":       [],
        //     "gridContainer":  'gridContainerTI',
        //     "gridResults":    [],
        //     "genericName":    this.enums.SFE_LIST_GENERIC_NAME_TI
        // };

        // this.infoWO = {
        //     "queryType":      'SFE_WO',
        //     "query":          'getSFEWorkOrderList',
        //     "recordIndex":    0,
        //     "gridController": "sfeListGridContainerWO",
        //     "gridConfig":     {},
        //     "gridData":       [],
        //     "gridContainer":  'gridContainerWO',
        //     "gridResults":    [],
        //     "genericName":    this.enums.SFE_LIST_GENERIC_NAME_WO
        // };

        // this.snSetup = {};
        // this.current = this.infoWO;
        // this.sfePwAdmin = {};
        // this.sfeList = null;
        // this.sfeInstructionData = null;
        // this.sfeOperationNotesData = null;
        // this.originalOperationGridData = [];
        // this.currentOperationInfo = {};
        // this.opGridController = 'sfeOperationsGridContainer';
        // this.opGridResults = [];
        // this.sfeOperationsListGenericName = "";
        // this.opResIndex;

        // this.ipInspectionRecordGridData = [];
        // this.testInspectRecordGridData = [];
        // this.nonconformanceGridData = [];
        // this.traceableConfigGridData = [];
        // this.currentGridResults = [];
        // this.selectedListRow = null;

        // this.QEChoices = [];

        // this.quickQueryEntry = false;

        // // wo step relation
        // this.newRecord = false;
        this.recordEdited = false;
        // this.screenIsViewOnly = false;
        this.workInstructions = {
            header: {},
            selectedWo:{},
        };
        this.active = true;
        this.moduleSetupCanEdit = false;
        this.canEditCurrentOperationStep = true;
        this.ipSetup = {};
        this.alwEditRouteInspStepOnly = false;
        this.allowedOpMethods = [ "I", "S" ];

        this.specificInstructionAttachmentBarSettings = [];
        this.specificInstructionAttachmentBars = [];
        this.allAttachmentBars = [];
        this.current = {
            gridResults: []
        }
        this.customDataCaptureView = [];
    }

    clear () {
        AP.set( this, {} );
        // this.setNcData( {} );
        // this.ncType = {};
        // this.ncSerailMasterList = {};
        // this.isNcNonTraceble = false;
        // this.isNcLotControlled = false;
        // this.isNcSerialized = false;
        // this.highestLetter = '';
    }

    clearData () {
        TIC.set( this, {} );
        //this.setTiCreateObj(null);
    }
    addData ( tiData ) {
        TIC.set( this, lodash.merge( TIC.get( this ), tiData ) );
        this.dumpToLog();
    }
    getData () {
        return TIC.get( this );
    }

    get tiCreateObj () {
        let val = this.getData().tiCreateObj;
        if ( !val ) {
            this.addData( { "tiCreateObj": null } );
            val = this.getData().tiCreateObj;
        }
        return val;
    }
    setTiCreateObj ( dto ) {
        this.addData( { "tiCreateObj": null } );
        this.addData( { "tiCreateObj": dto } );
        // TODO: Fix hlog usage - $log.info( 'ticDomain::tiCreateObj', dto );
    }

    dumpToLog () {
        // TODO: Fix hlog usage - $log.info( 'testInspectCreate', TIC.get( this ) );
    }

    // clearDomain () {
    //     this.sfeInstructionData = null;
    //     this.sfeOperationNotesData = null;
    // }

    // clearOperationDependentData () {
    //     this.sfeInstructionData = null;
    //     this.sfeOperationNotesData = null;
    // }

    // setCurrentGridResults ( results ) {
    //     this.current.gridResults = results;
    // }

    // getCurrentGridResults () {
    //     return this.current.gridResults;
    // }

    // setOpCurrentGridResults ( results ) {
    //     this.opGridResults = results;
    // }

    // getOpCurrentGridResults () {
    //     return this.opGridResults;
    // }

    // getSelectedListRow () {
    //     return this.current.selectedListRow;
    // }

    // setSelectedListRow ( selectedListRow ) {
    //     this.current.selectedListRow = selectedListRow;
    // }

    // getQueryType () {
    //     return this.current.queryType;
    // }

    // setQueryType ( qt ) {
    //     if ( qt == "SFE_WO" && this.current != this.infoWO ) {
    //         this.current = this.infoWO;
    //     }
    //     if ( qt == "SFE_TI" && this.current != this.infoTI ) {
    //         this.current = this.infoTI;
    //     }
    // }

    // setSfePwadmin ( pwadmin ) {
    //     this.sfePwAdmin = pwadmin;
    // }

    // getSfePwadmin () {
    //     return this.sfePwAdmin;
    // }

    // setSnSetup ( snSetup ) {
    //     this.snSetup = snSetup;
    // }

    // getSnSetup () {
    //     return this.snSetup;
    // }

    // setSfeInstructionData ( data ) {
    //     this.sfeInstructionData = data;
    // }

    // getSfeInstructionData () {
    //     return this.sfeInstructionData;
    // }

    // setNcData ( result ) {
    //     this.ncData = result;
    // }

    // getNcData () {
    //     return this.ncData;
    // }

    // setNcType ( type ) {
    //     this.ncType = type;
    // }

    // getNcType () {
    //     return this.ncType;
    // }

    // getSelectedClockedListRow(){
    //     return this.selectedClockedListRow;
    // }

    // setSelectedClockedListRow(selectedClockedListRow){
    //     this.selectedClockedListRow = selectedClockedListRow;
    // }

    // setClockedGridResults(results){
    //     this.clockedGridResults = results;
    // }

    // getClockedGridResults(){
    //     return this.clockedGridResults;
    // }

    // setSfeOperationNotesData ( data ) {
    //     this.sfeOperationNotesData = data;
    // }

    // getSfeOperationNotesData () {
    //     return this.sfeOperationNotesData;
    // }

    onBusinessUnitUpdated(userData: any) {}

    shouldClear(userData: any): boolean {
        return false;
    }
}

export type QueryType = {
    businessUnit?: string
    routeCode?: string
    description?: string
    routingNumber?: number
    routingReleased?: boolean
    auditTrailRevision?: number
    routingRevision?: string
    alternate?: string
    hostOrganization?: string
    orgRouteCode?: string
    ncNumber?: string
    dateRevisedFrom?: Date
    dateRevisedTo?: Date
    whoModified?: string
    routingTypeList?: string[]
    operationCode?: string
    workCenter?: string
    departmentCode?: string
    processCode?: string
    toolNumber?: string
    skillLevel?: string
    changeEventParent?: boolean
    revisedBy?: boolean
    routeType?: string
    other?: any
    currentSNAssignment?: any
    fromHost?: any
    rework?: any
    primary?: any
    standard?: any
}

export type DataObject = {
    mdWorkOrder?: string
    mdWOStatus?: string
    mdWOType?: string
    mdPartNumber?: string
    mdPartRevision?: string
    mdSNPatternFormat?: string
    mdDateAddedToSystemFrom?: Date
    mdDateAddedToSystemTo?: Date
    mdSubJobNumber?: string
    mdCustomerNumber?: string
    mdOrderQty?: number
    mdDateCompletionScheduledFrom?: Date
    mdDateCompletionScheduledTo?: Date
    mdContract?: string
    mdWOPriority?: string
    mdWOOffset?: number
    mdPlanner?: string
    mdProject?: string
    mdBOMConfigID?: string
    mdProductGroup?: string
    mdProdSubGroup?: string
    mdAcctClassCode?: string
    mdRepairNum?: string
    mdWorkSupervisor?: string
    mdFracasIdentifier?: string
    mdWareHouse?: string
    mdPartStandardCost?: number
    mdActualCost?: number
    mdTotalIncurCost?: number
    mdTemplateRouteCodeUsed?: string
    mdRoutingTemplateRev?: number
    mdRoutingNum?: number
    mdRoutingRev?: string  // TFS-2506384: Renamed from mdMRPRev to match ROUTING_REVISION
    mdWOTemplateUsed?: string
    mdWOTemplateRev?: number
    mdRoutingType?: string
    mdDateReleasedFrom?: Date
    mdDateReleasedTo?: Date
    mdSerialNumber?: string
    currentSNAssignment?: boolean
    routingReleased?: boolean
    fromHost?: boolean
}

type dateField = "adddate" | "jobdate" | "schCompleteDate" 
           | "configEffDate" | "dateModifiedRouting" | "hostLastImportDate";

export interface WorkOrderQueryResultMod extends Omit<WorkOrderQueryResult, dateField> {
    prioritySn?: number;
    adddate?: Date | string;
    jobdate?: Date | string;
    schCompleteDate?: Date | string;
    configEffDate?: Date | string;
    dateModifiedRouting?: Date | string;
    hostLastImportDate?: Date | string;
    projectDesc?: string;
    templateRoutingSeqIdUsed?: number;
    templateRouteRevUsed?: number;
    templateRouteNumberUsed?: number;
    routeCodeSn?: number

}

export interface ChangeEventMassUpdateDTO {
    workOrder?: string;
    planNumber?: number;
    planRevision?: number;
    woMaxStepOrder?: number;
    woMaxStepOrderSub?: number;
}

interface WorkOrderDTO extends GWorkOrders, WorkOrderQueryResult {
    stepQty?: number;
    serialNumber?: string;
    workCenter?: string;
    traceByInventoryItemNumber?: string;
    woplanningApprovalType?: string;
}

interface WoOpStepDTO extends WoOpStepResultTextDTO {
    goperationPk?: number;
}

interface WorkInstructionsDTO {
    header?: any;
    queryType?: string;
    recordEdited?: boolean;
    createdDate?: Date;
    lastModifiedDate?: Date;
    createdBy?: string;
    lastModifiedBy?: string;
    disallowApprove?: boolean;
    workInstructionId?: number;
    workOrderList?: WorkOrderDTO[];
    selectedWo?: WorkOrderDTO;
    selectedWoIndex?: number;
    routingList?: RoutingListDTO[];
    selectedRouting?: RoutingListDTO;
    selectedRoutingIndex?: number;
    opListGridData?: WoOpStepDTO[];
    selectedOperationStep?: WoOpStepDTO;
    selectedOperationStepIndex?: number;
    specificInstructionsIndex?: number;
    specificInstructionList?: SnSpecInstructions[];
    specificInstructions?: SnSpecInstructions;
    specificInstructionsText?: string;
    specificInstructionsHeader?: any;
    specificInstructionsHeaderText?: string;
    textEdited?: boolean;
}
