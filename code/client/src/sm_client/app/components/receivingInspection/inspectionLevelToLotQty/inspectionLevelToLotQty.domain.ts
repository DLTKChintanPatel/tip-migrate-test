import { Injectable } from "@angular/core";
import DataSource from "devextreme/data/data_source";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { GSampleLevelsDTO } from "src/sm_client/app/common/dataservice/domain/gSampleLevelsDTO.model";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";

export type InspectionLevelToLotQtyDomainEventTypes = 'INSPECTION_LEVEL_RECORD_CHANGED' | 'UPDATED_INSPECTION_LEVEL_LIST';

const AP = new WeakMap();

@Injectable({
    providedIn: 'root',
})

export class InspectionLevelToLotQtyDomain extends EventQueueService<InspectionLevelToLotQtyDomainEventTypes, any> implements DomainInterface{
    businessUnit: string;
    //customTabSettings: CustomTabInfoListSettings;
    tabInfoList: TabInfo[];
    // readOnly: boolean;
    recordEdited: boolean;
    currentRecordIndex: number;
    inspectionLevelGridResults: any;
    saveDataDisable: boolean;
    currentSelectedRecord: GSampleLevelsDTO;
    inspectionLevelGridData: GSampleLevelsDTO[];
    accessType: string;
    isScreenReadOnly: boolean;
    mapSource: DataSource;
    
    constructor() {
        super();
        this.clear();
        //this.customTabSettings = this.getTabSettings();
        /** First argument in getCustomTabInfoList is the state name from *.state file */
        //this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList('app.codemaintenance.inspectionleveltolotqty', this.customTabSettings);
        this.tabInfoList = this.getTabSettings();
    }

    getTabSettings() {
        return [
            {
                title:'INSPECTION_LEVEL_LIST',
                url:'app.riinspectionleveltolotqty.inspectionlevellist',
                name:'inspectionLevelList'
            },
            {
                title:'LOT_QUANTITY_RELATION',
                url:'app.riinspectionleveltolotqty.inspectionlevellotqtyrel',
                name:'inspectionLevelLotQtyRel'
            },
        ]
    }

    getTabInfoList() {
        return this.tabInfoList;
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {  
        this.currentSelectedRecord = {};
    }

    createMapSource() {
        this.mapSource = new DataSource({
            store: this.inspectionLevelGridData.slice(),
            paginate: false
        });
    }
}