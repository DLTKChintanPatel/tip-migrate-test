'use strict';

import {Injectable, signal} from '@angular/core';
import {GridComponent} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import {TabInfo} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import {
    CustomTabInfoListSettings
} from "src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import {TipAttachmentBarComponent, TipAttachmentSettings} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {EventQueueService} from "../../../../../appEvent/event.queue.service";
import {SpcSetupDTO} from "src/sm_client/app/common/dataservice/dto/spcSetupDTO.model";
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type ImSetupDomainEventTypes = 'SPC_PARAMETERS_RECORD_CHANGED';

@Injectable({
    providedIn: 'root',
})
export class SpcParametersDomain extends EventQueueService<ImSetupDomainEventTypes, any> implements DomainInterface {
    currentRecordIndex: number;
    currentGridResults: (SpcSetupDTO) [];
    recordEdited: boolean;
    currentSelectedRecord: SpcSetupDTO;
    currentSelectedOriginalRecord: SpcSetupDTO;
    originalGridData: (SpcSetupDTO) [];
    newRecord: boolean;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    customTabSettings: CustomTabInfoListSettings;
    latestSpcSetupSn?: number;

    allAttachmentBarComponents: TipAttachmentBarComponent[];
    attachmentSettings: TipAttachmentSettings;
    refreshDataSource = signal<number>(0);

    constructor() {
        super();
        this.menuAccessKey = 'SPCfrmSpcSetup481';
        this.tabInfoList = this.getCustomTabInfoList();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    getCustomTabInfoList() {
        return [
            {
                "name": "revisionHistoryTab",
                "url": "/app/statisticalprocesscontrol/spcparameters/spcparametersrevisionhistory",
                "title": "REVISION_HISTORY"
            },
            {
                "name": "generalTab",
                "url": "/app/statisticalprocesscontrol/spcparameters/spcparametersgeneral",
                "title": "GENERAL"
            },
            {
                "name": "controlTab",
                "url": "/app/statisticalprocesscontrol/spcparameters/spcparameterscontrol",
                "title": "CONTROL"
            },
            {
                "name": "commentsTab",
                "url": "/app/statisticalprocesscontrol/spcparameters/spcparameterscomments",
                "title": "COMMENTS"
            }
        ]
    }

    clear() {
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.gridSettings = {};
        this.currentRecordIndex = -1;
        this.currentSelectedRecord = {};
        this.currentSelectedOriginalRecord = {};
        this.allAttachmentBarComponents = [];
    }

    initiateCurrentRecord() {
        return {
            revisedBy: "",
            spcsetupSn: 0,
            revisionDate: ""
        }
    }

    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentGridResults() {
        return this.currentGridResults;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecord;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: SpcSetupDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: SpcSetupDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: SpcSetupDTO) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    isBuIndependent() {
        return this.buIndependent;
    }

    getMenuAccessKey() {
        return this.menuAccessKey;
    }

    getTabInfoList() {
        return this.tabInfoList;
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
    }

    setDataGrid(dataGrid: GridComponent) {
        this.dataGrid = dataGrid;
    }

    getDataGrid() {
        return this.dataGrid;
    }

    setViewOnly(viewOnly: boolean) {
        this.viewOnly = viewOnly;
    }

    isViewOnly() {
        return this.viewOnly;
    }

    setRecordEdited(recordEdited: boolean) {
        this.recordEdited = recordEdited;
    }

    isRecordEdited() {
        return this.recordEdited;
    }

    setNewRecord(newRecord: boolean) {
        this.newRecord = newRecord;
    }

    isNewRecord() {
        return this.newRecord;
    }
}
