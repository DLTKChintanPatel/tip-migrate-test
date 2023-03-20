import { Injectable } from "@angular/core";
import DataSource from "devextreme/data/data_source";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { TipQaUiElement } from "../../tipBasicComponents/tip-qa-ui/tip-qa-ui.types";



@Injectable({
    providedIn: 'root'
})
export class IpMainDomain extends EventQueueService<any,any> implements DomainInterface {
   
    ipTypes: any;
    inspectDetails: any;
    origDetails: any;
    ipSelectRow: any;
    ipMaintenanceListGridData: any;
    currentIpGridResults: any;
    flagChange : boolean;
    gSerialAssign: any;
    createIP : boolean;
    readOnly : boolean;
    inactiveList : boolean;
    queryCheckBoxData: any;
    ipMapSource: DataSource;
    currentIpRecordIndex: number;
    recordEdited: boolean;
    selectedWO: any;
    serialNumbers: any;
    qfQuery: any;
    part: any;
    operation: any;
    focusId: string;
    lookupObj: Map<string|number, TipQaUiElement>;
    savedDataWarningMsgs: any;

    constructor() {
        super();
        this.ipTypes = [];
        this.inspectDetails = { "ipRec": {} };
        this.origDetails = {};
        this.ipSelectRow = {};
        this.ipMaintenanceListGridData = [];
        this.currentIpGridResults = [];
        this.flagChange = false;
        this.gSerialAssign = null;
        this.createIP = false;
        this.readOnly = false;
        this.inactiveList = false;
        this.queryCheckBoxData = {};
        this.clearQueryCheckBoxData();
    }
    onBusinessUnitUpdated(userData: any) {
        
    }
    shouldClear(userData: any): boolean {
       return false;
    }
  
    createMapSource() {
        this.ipMapSource = new DataSource({
            "store":    this.ipMaintenanceListGridData,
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