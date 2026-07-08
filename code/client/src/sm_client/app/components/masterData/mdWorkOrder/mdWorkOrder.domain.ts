import { Injectable } from "@angular/core";
import DataSource from "devextreme/data/data_source";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { GWorkOrders } from "src/sm_client/app/common/dataservice/domain/gWorkOrders.model";
import { SfePwadmin } from "src/sm_client/app/common/dataservice/domain/sfePwadmin.model";
import { SfeWorkOrderPriority } from "src/sm_client/app/common/dataservice/domain/sfeWorkOrderPriority.model";
import { WorkOrderNotesResponseDTO } from "src/sm_client/app/common/dataservice/dto/workOrderNotesResponseDTO.model";
import { WorkOrderQueryResult } from "src/sm_client/app/common/dataservice/dto/workOrderQueryResult.model";
import { TipAttachmentBarComponent } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipAuditTrailComponent } from "../../tipProcessComponents/tip-audit-trail/tip-audit-trail.component";
import { PaginatedGridDomain } from "src/sm_client/app/components/tipBasicComponents/grid/paginatedGrid.domain";
import { QueryBuilderQueryType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";
import { DomainInterface } from "../../../interfaces/domain.interface";

type ApprovalGroupEventType = "WORK_ORDER_CREATE"
                              | "WORK_ORDER_SAVE"
                             | "WORK_ORDER_CHANGED"
                             | "WO_RECORD_CHANGED"
                             | "WO_LIST_NAVIGATE"
                             |"RELOAD_WO_LIST";
@Injectable({
    providedIn: 'root'
})
export class MdWorkOrderDomain extends PaginatedGridDomain<WorkOrderQueryResultMod,ApprovalGroupEventType> implements DomainInterface {

    mapSource: DataSource;
    woData: WoDataType;
    currentWorkOrderData: GWorkOrders;
    originalGridData: WorkOrderQueryResultMod[];
    currentGridResults: WorkOrderQueryResultMod[];
    selectedListRow: WorkOrderQueryResultMod;
    workOrderNotesData: WorkOrderNotesResponseDTO;
    currentWoRecordIndex: number;
    active: boolean;
    alreadyCreated: boolean;
    sfeWorkOrderPriorityList:any;
    loadPriorityList: boolean;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    screenIsViewOnly: boolean;
    accessType: string;
    recordEdited: boolean;
    newRecord: boolean;
    sfeWoPriorities: SfeWorkOrderPriority[];
    sfeSetup: SfePwadmin;
    fromSfeWoPriorty: boolean;
    isReadOnlyFromSfeWoPriority: boolean;
    userData: QueryType;
    isBUOracleERPIntegrated: boolean;
    workInstructions: any;
    businessUnit: string;
    fracasIdentifierList: string[];
    gWarehouseList: string[];
    auditTrailComponent = new LazyLoadedChildHelper<TipAuditTrailComponent>();
    query: QueryBuilderQueryType;
    
    constructor() {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
    }

    shouldClear(userData: any): boolean {
        return this.businessUnit && userData && this.businessUnit != userData.businessUnit;
    }

    getSelectedListRow (): WorkOrderQueryResultMod {
        return this.selectedListRow;
    }

    setSelectedListRow ( selectedListRow: WorkOrderQueryResultMod ): void {
        this.selectedListRow = selectedListRow;
        this.gridStateInfo.selectedHeaderRowIndex = this.currentWoRecordIndex;
    }

    // Object that holds the original list grid data
    setOriginalGridData ( results: WorkOrderQueryResult[] ): void {
        this.originalGridData = results;
    }

    getOriginalGridData (): WorkOrderQueryResultMod[] {
        return this.originalGridData;
    }

    // Object that holds the current sorted and filtered list grid data
    setCurrentGridResults ( results: WorkOrderQueryResult[] ): void {
        this.currentGridResults = results;
    }

    getCurrentGridResults (): WorkOrderQueryResultMod[] {
        return this.currentGridResults;
    }

    setIsWoCreating ( value: boolean ): void {
        this.woData.isWoCreating = value;
    }

    getIsWoCreating (): boolean {
        return ( this.woData.isWoCreating ? this.woData.isWoCreating : false );
    }

    setIsWoUpdating ( value: boolean ) {
        this.woData.isWoUpdating = value;
    }

    getIsWoUpdating (): boolean {
        return ( this.woData.isWoUpdating ? this.woData.isWoUpdating : false );
    }

    setWorkOrderNotesData ( data: WorkOrderNotesResponseDTO ): void {
        this.workOrderNotesData = data;
    }

    getWorkOrderNotesData (): WorkOrderNotesResponseDTO {
        return this.workOrderNotesData;
    }
    initGridStateInfo() {
		this.resetGridStateInfo("workOrder");
	}

    clear (): void {
    
        this.mapSource = null;
        this.woData = {};
        this.currentWorkOrderData = {};
        this.originalGridData = [];
        this.currentGridResults = [];
        this.selectedListRow = {};
        this.workOrderNotesData = {};
        this.currentWoRecordIndex = 0;
        this.active = true;
        this.alreadyCreated = false;
        this.sfeWorkOrderPriorityList = [];
        this.loadPriorityList = true;
        this.allAttachmentBarComponents = [];
        this.workInstructions = {};
        this.query = {}
        this.initGridStateInfo();
    }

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

type WoDataType = {
    isWoCreating?: boolean,
    isWoUpdating?: boolean,
}

export type QueryType = {
    mdWOStatus?: string[]
    mdCurrentSNAssignment?: boolean
    routingReleased?: boolean
    fromHost?: boolean
    mdDateCompletionScheduled?: string
    mdDateAddedToSystem?: string
    mdActive?: boolean,
    mdWorkOrder?: string
    mdWOType?: string
    mdPartNumber?: string
    mdPartRevision?: string
    mdSNPatternFormat?: string
    mdOrderQty?: number
    mdSubJobNumber?: string
    mdCustomerNumber?: string
    mdDateAddedToSystemFrom?: Date
    mdDateAddedToSystemTo?: Date
    mdDateReleasedFrom?: Date
    mdDateReleasedTo?: Date
    mdDateCompletionScheduledFrom?: Date
    mdDateCompletionScheduledTo?: Date
    mdContract?: string
    mdWOPriority?: number
    mdWOOffset?: number
    mdPlanner?: string
    mdProject?: string
    taskName?: string
    mdBOMConfigID?: string
    planningGroup?: string
    priority?: string
    mdProductGroup?: string
    mdProdSubGroup?: string
    mdAcctClassCode?: string
    mdRepairNum?: string
    mdWorkSupervisor?: string
    mdFracasIdentifier?: string
    mdWareHouse?: string
    mdSerialNumber?: string
    mdPartStandardCost?: number
    mdActualCost?: number
    mdTotalIncurCost?: number
    projectPriorityRating?: string
    prioritySequence?: number
    hostWorkOrderPriority?: number
    lotCode?: string
    groupNumber?: string
    defaultBuildTo?: string
    subassembly?: string
    rawMaterial?: string
    commonStock?: string
    projAbbrev?: string
    //mdRoutingTemplateUsed?: string
    mdTemplateRouteCodeUsed?: string
    mdRoutingTemplateRev?: number
    mdRoutingNum?: number
    mdRoutingRev?: string
    mdWOTemplateUsed?: string
    mdWOTemplateRev?: number
    planNumber?: number
    planRevision?: number
    alternate?: string
    mdRoutingType?: string

}
