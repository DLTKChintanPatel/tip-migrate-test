import { Injectable } from "@angular/core";
import DataSource from "devextreme/data/data_source";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { GApprGroups } from "src/sm_client/app/common/dataservice/domain/gApprGroup.model";
import { ApprovalGroupSuppRelDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupSuppRelDTO.model";
import { RelationTabDomainInterface } from "src/sm_client/app/interfaces/relationTabInterfaces/relationTabDomain.interface";


type ApprovalGroupEventType = "RECORD_CHANGED" | "SAVE_DATA" | "CANCEL_DATA" | "CREATE_RECORD" | "REACTIVATE_RECORD";

@Injectable({
    providedIn: 'root'
})

export class ApprovalGroupDomain extends EventQueueService<ApprovalGroupEventType,any> implements DomainInterface, RelationTabDomainInterface {

    mapSource: DataSource;
    queryData: any;
    active: boolean;
    isNew: boolean;
    approvalGroupGridData: GApprGroups[];
    usingChildren: boolean;
    approvalGroupHasSupplier: boolean;
    currentSelectedRecord: GApprGroups;
    currentRecordIndex: number;
    saveDataDisable: boolean;
    recordEdited: boolean;
    originalGridData: GApprGroups[];
    createNewDisable: boolean;
    deleteDisable: boolean;
    screenIsViewOnly: boolean;
    viewOnly: boolean;
    firstLoad: boolean;
    approvalGroupSupplierAccessGridData: ApprovalGroupSuppRelDTO;
    relationDataEdited: boolean;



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
    clear() {
        this.mapSource = null;
        this.queryData = {};
        this.active = true;
        this.isNew = false;
        this.approvalGroupGridData = [];
        this.usingChildren = false;
        this.approvalGroupHasSupplier = false;
        this.currentSelectedRecord = {};
        this.originalGridData = [];
    }
    clearQueryData() {
        this.queryData = {};
    }

}