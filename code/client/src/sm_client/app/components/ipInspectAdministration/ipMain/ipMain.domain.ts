import { Injectable } from "@angular/core";
import DataSource from "devextreme/data/data_source";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { GWorkOrders } from "src/sm_client/app/common/dataservice/domain/gWorkOrders.model";
import { IpType } from "src/sm_client/app/common/dataservice/domain/ipType.model";
import { IPInspectionResponseDTO } from "src/sm_client/app/common/dataservice/dto/iPInspectionResponseDTO.model";
import { IPInspectRecord } from "src/sm_client/app/common/dataservice/dto/iPInspectRecord.model";
import { ItemMasterDTO } from "src/sm_client/app/common/dataservice/dto/itemMasterDTO.model";
import { OperationCodeResponseDTO } from "src/sm_client/app/common/dataservice/dto/operationCodeResponseDTO.model";
import { SerialDTO } from "src/sm_client/app/common/dataservice/dto/serialDTO.model";
import { QueryBuilderQueryType } from "src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types";
import {  TipQaUiElement } from "src/sm_client/app/components/tipBasicComponents/tip-qa-ui/tip-qa-ui.types";
import { IpSetup } from "src/sm_client/app/common/dataservice/domain/ipSetup.model";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

type IpMainEventType = "PREP_QUERYBUILDER" | "IP_RECORD_CREATE"
                      | "IP_RECORD_CHANGED" | "IP_RECORD_SAVE" | "IP_RECORD_CANCEL";
@Injectable({
    providedIn: 'root'
})
export class IpMainDomain extends EventQueueService<IpMainEventType,any> implements DomainInterface {
   
    ipTypes: IpType[];
    inspectDetails: IpInspectDetailsType;
    origDetails: IpInspectDetailsType;
    ipSelectRow: IpInspectRecordType;
    ipMaintenanceListGridData: IpInspectRecordType[];
    currentIpGridResults: IpInspectRecordType[];
    flagChange !: boolean;
    createIP !: boolean;
    readOnly !: boolean;
    inactiveList !: boolean;
    queryCheckBoxData: {waitingInspection?: boolean, startedInspection?: boolean, completedInspection?: boolean};
    ipMapSource: DataSource;
    currentIpRecordIndex: number;
    recordEdited: boolean;
    selectedWO: GWorkOrders;
    serialNumbers: string[];
    qfQuery: QueryBuilderQueryType;
    part: ItemMasterDTO;
    operation: OperationCodeResponseDTO;
    focusId: string;
    lookupObj: Map<string|number, TipQaUiElement>;
    savedDataWarningMsgs: string[][];
    businessUnit: string;
    stepQty: number;
    ipSetup: IpSetup;

    constructor() {
        super();
        this.ipTypes = [];
        this.inspectDetails = { "ipRec": {} };
        this.origDetails = {};
        this.ipSelectRow = {};
        this.ipMaintenanceListGridData = [];
        this.currentIpGridResults = [];
        this.flagChange = false;
        this.createIP = false;
        this.readOnly = false;
        this.inactiveList = false;
        this.queryCheckBoxData = {};
        this.clearQueryCheckBoxData();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
        
    }
    shouldClear(userData: any): boolean {
       return this.businessUnit && userData && this.businessUnit != userData.businessUnit;
    }
  
    createMapSource() {
        this.ipMapSource = new DataSource({
            "store": this.ipMaintenanceListGridData,
            "paginate": false
        });
    }

    clearQueryCheckBoxData() {
        this.queryCheckBoxData.waitingInspection = true;
        this.queryCheckBoxData.startedInspection = false;
        this.queryCheckBoxData.completedInspection = false;
    }

    clear() {
        this.inspectDetails = { "ipRec": {} };
        this.origDetails = { "ipRec": {} };
        this.ipSelectRow = {};
        this.ipMaintenanceListGridData = [];
        this.currentIpGridResults = [];
        this.flagChange = false;
        this.createIP = false;
        this.inactiveList = false;
        this.currentIpRecordIndex = 0;
    }
}

type dateType = "orderDate" | "dueDate" | "dateInsp" | "dateCompleted";

export interface IpInspectRecordType extends Omit<IPInspectRecord, dateType> {
    orderDate?: Date | string;
    dueDate?: Date | string;
    dateInsp?: Date | string;
    dateCompleted?: Date | string;
    priority?: string
    lotCode?: string;
    ipTypes?: {id: string, name: string}[];
    qtyRejected?: number
    ipTypeSelectionList?: string[]

}

type omitType = "ipRec" | "serialList";
export interface IpInspectDetailsType extends Omit<IPInspectionResponseDTO, omitType> {
    ipRec?: IpInspectRecordType;
    assignedSerialNumbers?: SerialDTO[];
    serialList?: SerialListType;
    assigned?: any;

}

export type SerialListType =  SerialDTO[] | { serialNum?: SerialDTO, quantity?: number}[]
