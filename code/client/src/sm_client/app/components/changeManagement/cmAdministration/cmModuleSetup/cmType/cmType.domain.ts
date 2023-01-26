// LINT_TAG 60E62B050DD917882DA05BB63CDFD8D124C7A1DBF495D54BDBA7C120246B533F
'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { CmType } from 'src/sm_client/app/common/dataservice/domain/cmType.model';
import { LocalizationService } from 'src/sm_client/app/common/localizationServiceAngular/localizationService';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';

export type CmTypeDomainEventTypes = "CM_TYPE_RECORD_CHANGED" | "CM_SHOW_HISTORY_CHANGED" | "CM_TYPE_RECORD_DELETED" | "UI_CONFIG_LANGUAGE_CHANGED_BROADCAST";

@Injectable({
    providedIn: 'root',
})
export class CmTypeDomain extends EventQueueService<CmTypeDomainEventTypes, any> implements DomainInterface {
    businessUnit: string;
    cmTypeGridData: CmType[];
    cmTypeGridResults: CmType[];
    currentSelectedRecord: CmType;
    currentRecordIndex: number;
    cmTypeGridDataSource: TipGridDataSource<CmType>;
    gridSettings: {};
    savedCmTypeGridData: CmType[];
    savedCmTypeGridResults: CmType[];
    savedCurrentRecordIndex: number;
    savedCurrentSelectedRecord: {};
    savedGridSettings: {};
    currentSelectedRecordOriginalData: CmType;
    showHistory: boolean;
    newRecord: boolean;
    recordEdited: boolean;
    saveDataDisable: boolean;
    isScreenReadOnly: boolean;
    savedIsScreenReadOnly: boolean;
    relationDataEdited: boolean;
    isCommentsUpdated: boolean;
    comments: string;
    isStyleEngineering: boolean;
    localizationService: LocalizationService;
    allAttachmentBars: TipAttachmentBarComponent[];

    constructor () {
        super();
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear() {
        this.cmTypeGridData = [];
        this.cmTypeGridResults = [];
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.gridSettings = {};
        this.savedCmTypeGridData = [];
        this.savedCmTypeGridResults = [];
        this.savedCurrentRecordIndex = 0;
        this.savedCurrentSelectedRecord = {};
        this.savedGridSettings = {};
        this.currentSelectedRecordOriginalData = {};
        this.showHistory = false;
        this.newRecord = false;
        this.recordEdited = false;
        this.saveDataDisable = true;
        this.isScreenReadOnly = false;
        this.savedIsScreenReadOnly = false;
        this.relationDataEdited = false;
        this.isCommentsUpdated = false;
        this.comments = "";
        this.isStyleEngineering = false;
        this.allAttachmentBars = [];
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.isCommentsUpdated = false;
        this.comments = "";
    }

    getCmTypeGridData() {
        return this.cmTypeGridData;
    }

    getCurrentCmTypeGridResults() {
        return this.cmTypeGridResults;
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

    isRecordEdited() {
        return this.recordEdited;
    }

    isNewRecord() {
        return this.newRecord;
    }

    setCmTypeGridData(cmTypeGridData: CmType[]) {
        this.cmTypeGridData = cmTypeGridData;
    }

    setCurrentCmTypeGridResults(cmTypeGridResults: CmType[]) {
        this.cmTypeGridResults = cmTypeGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: CmType) {
        this.currentSelectedRecord = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    setRecordEdited(recordEdited: boolean) {
        this.recordEdited = recordEdited;
    }

    setNewRecord(newRecord: boolean) {
        this.newRecord = newRecord;
    }
}
