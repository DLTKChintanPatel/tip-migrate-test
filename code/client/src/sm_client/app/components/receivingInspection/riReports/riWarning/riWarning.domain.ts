import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { FindFormLoginIdDTO } from "src/sm_client/app/common/dataservice/dto/findFormLoginIdDTO.model";
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { DomainInterface } from "../../../../interfaces/domain.interface";

export type RiWarningDomainEventTypes = "";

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