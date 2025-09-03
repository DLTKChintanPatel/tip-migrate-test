import { Injectable } from "@angular/core";
import DataSource from "devextreme/data/data_source";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { GApprGroups } from "src/sm_client/app/common/dataservice/domain/gApprGroup.model";
import { ApprGroupsRequestDTO } from "src/sm_client/app/common/dataservice/dto/apprGroupsRequestDTO.model";
import { ApprovalGroupSuppRelDTO } from "src/sm_client/app/common/dataservice/dto/approvalGroupSuppRelDTO.model";
import { RelationTabDomainInterface } from "src/sm_client/app/interfaces/relationTabInterfaces/relationTabDomain.interface";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

type ApprovalGroupEventType = "RECORD_CHANGED" | "SAVE_DATA" | "CANCEL_DATA" | "CREATE_RECORD" | "REACTIVATE_RECORD";

@Injectable({
    providedIn: 'root'
})

export class ApprovalGroupDomain extends EventQueueService<ApprovalGroupEventType,any> implements DomainInterface, RelationTabDomainInterface {

    mapSource: DataSource,
    queryData: QueryType,
    userData: QueryType,
    active: boolean,
    isNew: boolean,
    approvalGroupGridData: GApprGroups[],
    usingChildren: boolean,
    approvalGroupHasSupplier: boolean,
    currentSelectedRecord: GApprGroups,
    currentRecordIndex: number,
    saveDataDisable: boolean,
    recordEdited: boolean,
    originalGridData: GApprGroups[],
    createNewDisable: boolean,
    deleteDisable: boolean,
    screenIsViewOnly: boolean,
    viewOnly: boolean,
    firstLoad: boolean,
    approvalGroupSupplierAccessGridData: ApprovalGroupSuppRelDTO,
    relationDataEdited: boolean,
    businessUnit: string;

    constructor() {
        super();
        this.clear();
    }
   
    onBusinessUnitUpdated(userData: any) {
       this.businessUnit = userData.businessUnit;
    }
    shouldClear(userData: any): boolean {
        return userData.businessUnit != this.businessUnit;
    }
    clear() {
        this.mapSource = null;
        this.queryData = {};
        this.userData = {};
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
        this.userData = {};
    }

}

export interface ApprGroupsRequestDTOMod extends ApprGroupsRequestDTO {
    rstatus?: string;
    supplierNumber?: string,
    siteCode?: string
}

type QueryType = {
    approvalGroup?: string
    groupName?: string
    supplierNumber?: string
    siteCode?: string
    forceLoginidUse?: boolean
    sendReminderEmail?: boolean
}