// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import {Injectable} from '@angular/core';
import {GridComponent} from '../../tipBasicComponents/grid/grid.component';
import {DomainEventTypes, TabInfo} from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types";
import {CustomTabInfoListSettings} from "../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils";
import {SrVendorLetter} from "../../../common/dataservice/domain/srVendorLetter.model";
import {ImSetup} from "../../../common/dataservice/domain/imSetup.model";
import {TipAttachmentSettings} from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {EventQueueService} from "../../../appEvent/event.queue.service";

export type ImSetupDomainEventTypes = 'IM_REVISION_HISTORY_RECORD_CHANGED';

@Injectable({
    providedIn: 'root',
})
export class ImSetupDomain extends EventQueueService<ImSetupDomainEventTypes, any> implements DomainInterface {
    currentRecordIndex: number;
    currentGridResults: (ImSetup) [];
    recordEdited: boolean;
    currentSelectedRecord: ImSetup;
    lastSelectedRecord: ImSetup;
    originalGridData: (ImSetup) [];
    newRecord: boolean;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    customTabSettings: CustomTabInfoListSettings;

    mtsnMap: {};
    allAttachmentBarSettings: TipAttachmentSettings[];
    actualCommentsText: string;
    commentsText: string;
    commentsTextUpdated: boolean;
    excludedLocationGridData: ExcludeLocationType[];
    previousExcludedLocationGridData: ExcludeLocationType[];
    isAddingNewLocateCode: boolean;
    isRevisionNew: boolean;

    constructor() {
        super();
        this.menuAccessKey = 'TCMfrmIMSetup1010';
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
                "name": "revisionhistory",
                "url": "app.imsetup.revisionhistory",
                "title": "LIST"
            },
            {
                "name": "activation",
                "url": "app.imsetup.activation",
                "title": "ACTIVATION"
            },
            {
                "name": "validation",
                "url": "app.imsetup.validation",
                "title": "VALIDATION"
            },
            {
                "name": "comments",
                "url": "app.imsetup.comments",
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
        this.lastSelectedRecord = {};
        this.mtsnMap = {};
        this.allAttachmentBarSettings = [];
        this.actualCommentsText = "";
        this.commentsTextUpdated = false;
        this.excludedLocationGridData = [];
        this.previousExcludedLocationGridData = [];
        this.isAddingNewLocateCode = false;
        this.isRevisionNew = false;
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

    setOriginalGridData(originalGridData: SrVendorLetter[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: SrVendorLetter[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: SrVendorLetter) {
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

type ExcludeLocationType = {
    locateCode: string
}