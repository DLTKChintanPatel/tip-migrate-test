import { Injectable } from "@angular/core";
import DataSource from "devextreme/data/data_source";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { GWorkOrders } from "src/sm_client/app/common/dataservice/domain/gWorkOrders.model";
import { SfePwadmin } from "src/sm_client/app/common/dataservice/domain/sfePwadmin.model";
import { SfeWorkOrderPriority } from "src/sm_client/app/common/dataservice/domain/sfeWorkOrderPriority.model";
import { WorkOrderNotesResponseDTO } from "src/sm_client/app/common/dataservice/dto/workOrderNotesResponseDTO.model";
import { WorkOrderQueryRequestDTO } from "src/sm_client/app/common/dataservice/dto/workOrderQueryRequestDTO.model";
import { WorkOrderQueryResult } from "src/sm_client/app/common/dataservice/dto/workOrderQueryResult.model";
import { TipAttachmentBarComponent } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";

@Injectable({
    providedIn: 'root'
})
export class MdWorkOrderDomain extends EventQueueService<any,any> implements DomainInterface {

    mapSource: DataSource;
    woData: WoDataType;
    currentWorkOrderData: GWorkOrders;
    originalGridData: WorkOrderQueryResult[];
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
    queryData: WorkOrderQueryRequestDTO;
    isBUOracleERPIntegrated: boolean;
    workInstructions: any;
    
    constructor() {
        super();
        this.clear();
    }
    
    
    onBusinessUnitUpdated(userData: any) {
        return false;
    }
    shouldClear(userData: any): boolean {
        return false;
    }
    

    getSelectedListRow (): WorkOrderQueryResultMod {
        return this.selectedListRow;
    }

    setSelectedListRow ( selectedListRow: WorkOrderQueryResultMod ): void {
        this.selectedListRow = selectedListRow;
    }

    // Object that holds the original list grid data
    setOriginalGridData ( results: WorkOrderQueryResult[] ): void {
        this.originalGridData = results;
    }

    getOriginalGridData (): WorkOrderQueryResult[] {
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
    }



}

export interface WorkOrderQueryResultMod extends WorkOrderQueryResult {
    prioritySn?: number;
}

type WoDataType = {
    isWoCreating?: boolean,
    isWoUpdating?: boolean,
}