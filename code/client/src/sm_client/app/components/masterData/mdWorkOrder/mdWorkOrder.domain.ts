import { Injectable } from "@angular/core";
import DataSource from "devextreme/data/data_source";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { GWorkOrders } from "src/sm_client/app/common/dataservice/domain/gWorkOrders.model";
import { SfePwadmin } from "src/sm_client/app/common/dataservice/domain/sfePwadmin.model";
import { WorkOrderNotesResponseDTO } from "src/sm_client/app/common/dataservice/dto/workOrderNotesResponseDTO.model";
import { WorkOrderQueryResult } from "src/sm_client/app/common/dataservice/dto/workOrderQueryResult.model";
import { TipAttachmentBarComponent } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";

@Injectable({
    providedIn: 'root'
})
export class MdWorkOrderDomain extends EventQueueService<any,any> implements DomainInterface {

    mapSource: DataSource;
    woData: any;
    currentWorkOrderData: GWorkOrders;
    originalGridData: WorkOrderQueryResult[];
    currentGridResults: WorkOrderQueryResultMod[];
    selectedListRow: any;
    workOrderNotesData: WorkOrderNotesResponseDTO;
    currentWoRecordIndex: number;
    active: boolean;
    alreadyCreated: boolean;
    mdSetup: any;
    sfeWorkOrderPriorityList:any;
    loadPriorityList: boolean;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    screenIsViewOnly: boolean;
    accessType: string;
    recordEdited: boolean;
    newRecord: boolean;
    sfeWoPriorities: any[];
    sfeSetup: SfePwadmin;
    fromSfeWoPriorty: boolean;
    isReadOnlyFromSfeWoPriority: boolean;
    queryData: any;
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
    

    getSelectedListRow () {
        return this.selectedListRow;
    }

    setSelectedListRow ( selectedListRow ) {
        this.selectedListRow = selectedListRow;
    }

    // Object that holds the original list grid data
    setOriginalGridData ( results ) {
        this.originalGridData = results;
    }

    getOriginalGridData () {
        return this.originalGridData;
    }

    // Object that holds the current sorted and filtered list grid data
    setCurrentGridResults ( results ) {
        this.currentGridResults = results;
    }

    getCurrentGridResults () {
        return this.currentGridResults;
    }

    setIsWoCreating ( value ) {
        this.woData.isWoCreating = value;
    }

    getIsWoCreating () {
        return ( this.woData.isWoCreating ? this.woData.isWoCreating : false );
    }

    setIsWoUpdating ( value ) {
        this.woData.isWoUpdating = value;
    }

    getIsWoUpdating () {
        return ( this.woData.isWoUpdating ? this.woData.isWoUpdating : false );
    }

    setWorkOrderNotesData ( data: WorkOrderNotesResponseDTO ) {
        this.workOrderNotesData = data;
    }

    getWorkOrderNotesData () {
        return this.workOrderNotesData;
    }

    clear () {
    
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
        this.mdSetup = {};
        this.sfeWorkOrderPriorityList = [];
        this.loadPriorityList = true;
        this.allAttachmentBarComponents = [];
        this.workInstructions = {};
    }



}

export interface WorkOrderQueryResultMod extends WorkOrderQueryResult {
    prioritySn?: number
}