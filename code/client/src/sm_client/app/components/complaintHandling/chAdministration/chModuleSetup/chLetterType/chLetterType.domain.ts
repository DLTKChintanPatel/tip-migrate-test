import { Injectable } from "@angular/core";
import { EventQueueService } from "src/sm_client/app/appEvent/event.queue.service";
import { ChStandardLetter } from "src/sm_client/app/common/dataservice/domain/chStandardLetter.model";
import { TabInfo } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";

export type ChLetterTypeDomainEventTypes = "RECORD_CHANGED" | "SAVE_CHANGES" | "CANCEL_CHANGES";

const AP = new WeakMap();

@Injectable({
    providedIn: 'root',
})

export class ChLetterTypeDomain extends EventQueueService<ChLetterTypeDomainEventTypes, any> implements DomainInterface{
    businessUnit: string;
    customTabSettings: CustomTabInfoListSettings;
    tabInfoList: TabInfo[];
    newRecord: boolean;
    screenReadOnly: boolean;
    currentSelectedRecord: ChStandardLetter;
    modifiedRecord: ChStandardLetter;
    originalGridData: ChStandardLetter[];
    currentChLetterTypeGridResults: ChStandardLetter[];
    recordEdited: boolean;
    loadGrid: boolean;
    loadIntroductionMemo: boolean;
    loadClosingMemo: boolean;
    dataGrid: any;
    currentRecordIndex: number;
    originalIntroductionText: string;
    originalClosingText: string;
    modifiedIntroductionText: string;
    modifiedClosingText: string;
    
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

    getCurrentGridResults() {
        return this.currentChLetterTypeGridResults;
    }

    isRecordEdited() {
        return this.recordEdited;
    }

    getTabInfoList() {
        return this.tabInfoList;
    }

    getDataGrid() {
        return this.dataGrid;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord;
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
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {  
        this.currentSelectedRecord = {};
        this.modifiedRecord = {};
        this.loadGrid = true;
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
    }
}