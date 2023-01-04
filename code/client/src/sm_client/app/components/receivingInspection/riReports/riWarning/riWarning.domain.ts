import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { GridComponent } from "../../../tipBasicComponents/grid/grid.component";
import { FindFormLoginIdDTO } from "src/sm_client/app/common/dataservice/dto/findFormLoginIdDTO.model";
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import { TabInfo } from "../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";

export type RiWarningDomainEventTypes = "";

const AP = new WeakMap();

@Injectable({
    providedIn: 'root',
})

export class RiWarningDomain extends EventQueueService<RiWarningDomainEventTypes, any> implements DomainInterface {
    businessUnit: string;
    accessType: string;
    dataGrid: GridComponent;
    originalGridData: FindFormLoginIdDTO[];
    currentRiWarningRecipientGridResults: FindFormLoginIdDTO[];
    currentSelectedRecord: FindFormLoginIdDTO;
    currentRecordIndex: number;
    customTabSettings: CustomTabInfoListSettings;
    tabInfoList: TabInfo[];
    
    constructor() {
        super();
        this.clear();
        // this.mapSource = [];
        // this.memoMap = new Map();
        this.customTabSettings = this.getTabSettings();
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList('app.riwarning', this.customTabSettings);

    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear() {
        AP.set(this, {});
    }

    getTabSettings() {
        return [
            {
                title:'SCHEDULE',
                url:'schedule',
                name:'schedule',
            },
            {
                title:'RECIPIENT',
                url:'recipient',
                name:'recipient',
            },
        ]
    }

    getTabInfoList() {
        return this.tabInfoList;
    }
    
    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentRiWarningRecipientGridResults() {
        return this.currentRiWarningRecipientGridResults;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    setCurrentGridResults(gridResults: FindFormLoginIdDTO[]) {
        this.currentRiWarningRecipientGridResults = gridResults;
    }

    setCurrentSelectedRecord(record: FindFormLoginIdDTO) {
        this.currentSelectedRecord = record;
    }

    setCurrentRecordIndex(index: number) {
        this.currentRecordIndex = index;
    }
}