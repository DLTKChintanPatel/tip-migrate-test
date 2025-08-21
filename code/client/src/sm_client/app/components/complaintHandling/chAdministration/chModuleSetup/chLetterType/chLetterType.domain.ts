import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { ChStandardLetter } from "src/sm_client/app/common/dataservice/domain/chStandardLetter.model";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import { GridComponent } from "src/sm_client/app/components/tipBasicComponents/grid/grid.component";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type ChLetterTypeDomainEventTypes = "RECORD_CHANGED" | "SAVE_CHANGES" | "CANCEL_CHANGES" | "RECORD_DELETE";

const AP = new WeakMap();

@Injectable({
    providedIn: 'root',
})

export class ChLetterTypeDomain extends EventQueueService<ChLetterTypeDomainEventTypes, any> implements DomainInterface{
    businessUnit: string;
    mapSource: any[];
    customTabSettings: CustomTabInfoListSettings;
    tabInfoList: TabInfo[];
    newRecord: boolean;
    screenReadOnly: boolean;
    recordEdited: boolean;
    loadGrid: boolean;
    loadIntroductionMemo: boolean;
    saveDataDisable: boolean;
    loadClosingMemo: boolean;
    originalIntroductionText: string;
    originalClosingText: string;
    modifiedIntroductionText: string;
    modifiedClosingText: string;
    queryData: any;
    active: boolean;

    originalGridData: ChStandardLetter[];
    gridSettings: any;
    modifiedRecord: ChStandardLetter;
    dataGrid: GridComponent;
    gridDataResults: ChStandardLetter[];
    currentRecordIndex: number;
    currentSelectedRecord: ChStandardLetter;
    
    constructor() {
        super();
        this.clear();
        this.customTabSettings = this.getTabSettings();
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList('app.chlettertype', this.customTabSettings);
    }

    getTabSettings() {
        return [
            {
                title: 'LIST',
                url:'list',
                name:'list',
            },
            {
                title: 'GENERAL',
                url:'general',
                name:'general',
            },
            {
                title: 'INTRODUCTION',
                url:'introduction',
                name:'introduction',
            },
            {
                title: 'CLOSING',
                url:'closing',
                name:'closing',
            },
        ]
    }

    setOriginalGridData(gridData) {
        this.originalGridData = gridData;
    }

    getOriginalGridData() {
        return this.originalGridData;
    }
    
    getGridSetting() {
        return this.gridSettings;
    }

    getCurrentGridResults() {
        return this.gridDataResults;
    }
    
    getDataGrid() {
        return this.dataGrid;
    }
    
    getCurrentSelectedRecord() {
        return this.currentSelectedRecord;
    }

    setCurrentGridResults(gridResults) {
        this.gridDataResults = gridResults;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    isRecordEdited() {
        return this.recordEdited;
    }

    getTabInfoList() {
        return this.tabInfoList;
    }

    setCurrentSelectedRecord(record: ChStandardLetter) {
        this.currentSelectedRecord = record;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    setCurrentRecordIndex(index: number) {
        this.currentRecordIndex = index;
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
        // return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {  
        AP.set( this, {} );
        this.mapSource = [];
        this.active = true;
        this.queryData = {};
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.modifiedRecord = {};
        this.loadIntroductionMemo = false;
        this.loadClosingMemo = false;
        this.modifiedIntroductionText = '';
        this.modifiedClosingText = '';
        this.originalIntroductionText = '';
        this.originalClosingText = '';
        this.loadGrid = true;

        this.originalGridData = [];
        this.gridSettings = {};
        this.gridDataResults = [];
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = {};
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
    }
}