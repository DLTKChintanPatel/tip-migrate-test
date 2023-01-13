import { Injectable } from "@angular/core";
import DataSource from "devextreme/data/data_source";
import lodash from "lodash";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { IpSetup } from "src/sm_client/app/common/dataservice/domain/ipSetup.model";
import { TipAttachmentBarComponent } from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";


type ipGlobalParamsEventType = "RECORD_CHANGED_OR_SAVED_OR_CANCELED" | "NAV_TO_ACTIVATION" | "INITIATE_NEW_RECORD";


export interface IpSetupMod extends Omit<IpSetup, "aqlDflt"> {
    aqlDflt?: string | number;
}
@Injectable({
    providedIn: 'root'
})
export class IpGlobalParamsDomain extends EventQueueService<ipGlobalParamsEventType ,any> implements DomainInterface {

    newQueryExecuted: boolean;
    saveDataDisable : boolean;
    dataChanged: boolean;
    isDefaultListsLoaded: boolean;
    isAqlListDataLoaded: boolean;
    screenEditable: boolean;
    mapSource: DataSource;
    globalParamsGridData: IpSetup[];
    selectedListRow: IpSetup;
    originalRecord : IpSetup;
    currentIpGlobalParamsRecordIndex: number;
    currentRecordIndex: number;
    currentGridResults: IpSetup[];
    allAttachmentBarComponents : TipAttachmentBarComponent[];
    gridSettings: any;
    aqlArrayList: aqlType[];
    classCodeElementArrayList: string[];
    inspectionLevelList: string[];
    autoLevelElementArrayList: autoLevelType[];
    methodElementArrayList: string[];
    accessType: string;
    businessUnit: string;
    isBuIndependent: boolean;


    constructor() {
        super();
        this.active();
    }
    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
    }
    shouldClear(userData: any): boolean {
        return !this.isBuIndependent && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    

    active() {
        this.isBuIndependent = false;
        this.newQueryExecuted = false;
        this.saveDataDisable = true;
        this.dataChanged = false;
        this.isDefaultListsLoaded = false;
        this.isAqlListDataLoaded = false;
        this.screenEditable = false;

        this.mapSource = null;
        this.globalParamsGridData = [];
        this.selectedListRow = {};
        this.originalRecord = {};
        this.currentIpGlobalParamsRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.allAttachmentBarComponents = [];
        this.gridSettings = {};
    }


    clear () {
        this.mapSource = null;
        this.globalParamsGridData = [];
        this.selectedListRow = {};
        this.originalRecord = {};
        this.currentIpGlobalParamsRecordIndex = 0;
        this.currentRecordIndex = 0;
        this.currentGridResults = [];
        this.allAttachmentBarComponents = [];
        this.gridSettings = {};
    }

    getSelectedListRow() {
        return this.selectedListRow;
    }

    setSelectedListRow(selectedListRow) {
        this.originalRecord = lodash.cloneDeep(selectedListRow);
        this.selectedListRow = selectedListRow;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    setCurrentGridResults(data) {
        this.currentGridResults = data;
    }

    setScreenAccess() {
        let isEditable = true;
        if (!this.selectedListRow || !this.screenEditable || this.accessType != 'E') {
            isEditable = false;
        }
        return isEditable;
    }
}

type autoLevelType = {
    autoLevel?: string
}

type aqlType = {
    aql?: number,
    order?: number
}