'use strict';
import { Injectable } from '@angular/core';
import {EventQueueService} from 'src/sm_client/app/appEvent/event.queue.service';
import { ApqType } from 'src/sm_client/app/common/dataservice/domain/apqType.model';
import { ApqTypeHist } from 'src/sm_client/app/common/dataservice/domain/apqTypeHist.model';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { RelationTabDomainInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabDomain.interface';
import { LocalizationService } from 'src/sm_client/app/common/localizationService/localizationService';
import { TipAttachmentBarComponent, TipAttachmentSettings } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type ApqTypeDomainEventTypes = 
    'APQ_TYPE_RECORD_CHANGED' |
    'CANCEL_APQ_TYPE_CHANGES' |
    'APQ_SHOW_HISTORY_CHANGED' | 
    'UI_CONFIG_LANGUAGE_CHANGED';

@Injectable({
    providedIn: 'root',
  })
export class ApqTypeDomain extends EventQueueService<ApqTypeDomainEventTypes, any> implements DomainInterface, RelationTabDomainInterface {
    dataToConvert: string[];
    localizationService: LocalizationService;
    saveDataWarningModalActive: boolean;
    recordEdited: boolean;
    newRecord: boolean;
    relationDataEdited: boolean;
    saveDataDisable: boolean;
    isScreenReadOnly: boolean;
    savedIsScreenReadOnly: boolean;
    isCommentsUpdated: boolean;
    comments: string
    currentRecordIndex: number;
    currentSelectedRecord: ApqType | ApqTypeHist;
    currentSelectedRecordOriginalData: ApqType | ApqTypeHist;
    apqTypeGridOriginalData: ApqType[] | ApqTypeHist[];
    apqTypeGridData: ApqType[] | ApqTypeHist[];
    apqTypeGridResults: ApqType[] | ApqTypeHist[];
    savedCurrentRecordIndex: number;
    savedCurrentSelectedRecord: ApqType | ApqTypeHist;
    savedApqTypeGridOriginalData: ApqType[] | ApqTypeHist[];
    savedApqTypeGridData: ApqType[] | ApqTypeHist[];
    savedApqTypeGridResults: ApqType[] | ApqTypeHist[];
    showHistory: boolean;
    mapSource: any;
    timeOfDayWarn: boolean;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    allAttachmentSettings: TipAttachmentSettings[];
    businessUnit: string;
    gridSettings: any;
    dataGrid: any;
    apqTypeGridDataSource: TipGridDataSource<any>;

    constructor () {
        super();
        this.clear();
        this.dataToConvert = [
            "alwVdFromNew",
            "alwVdFromWp",
            "alwVdFromWa",
            "alwVdFromWcl",
            "alwVdFromCls",
            "autoAssignAuthorWa",
            "autoAssignAuthorWcl",
            "restrictTaskCompletion",
            "editTaskPlanDateComplete",
            "activateParallelEmails",
            "restrictCls",
            "alwRvrsFromCls",
            "rvrsCmntPrmpt",
            "forceReverseComment",
            "reasCmntPrmpt",
            "forceReassignComment",
            "resetEscIfReassign",
            "limitReassignToAuthor",
            "sendEmailReassigned",
            "reqTaskActionDueDate",
            "sendTaskEmailAssigned",
            "sendTaskEmailPrior",
            "forceApqSummary",
            "lockSupplierFld",
            "lockPnFld",
            "lockContractFld",
            "lockProjectFld",
            "lockPoFld",
            "lockPlannerFld",
            "lockProgramFld",
            "lockCustomerNumber",
            "lockPoLineFld",
            "lockSiteCode",
            "lockBuyerFld",
            "lockCustomerName",
            "validateAssignedToDueDateWp",
            "requireCommentOnDateExtended"
        ];
        this.saveDataWarningModalActive = false;
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear() {
        this.recordEdited = false;
        this.newRecord = false;
        this.relationDataEdited = false;
        this.saveDataDisable = true;
        this.isScreenReadOnly = false;
        this.savedIsScreenReadOnly = false;
        this.isCommentsUpdated = false;
        this.comments = "";
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.currentSelectedRecordOriginalData = {};
        this.apqTypeGridOriginalData = [];
        this.apqTypeGridData = [];
        this.apqTypeGridResults = [];
        this.savedCurrentRecordIndex = 0;
        this.savedCurrentSelectedRecord = {};
        this.savedApqTypeGridOriginalData = [];
        this.savedApqTypeGridData = [];
        this.savedApqTypeGridResults = [];
        this.showHistory = false;
        this.mapSource = {};
        this.timeOfDayWarn = false;
        this.allAttachmentBarComponents = [];
        this.allAttachmentSettings = [];
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.isCommentsUpdated = false;
        this.comments = "";
    }

    createMapSource() {
        this.apqTypeGridDataSource.refreshMapSource();
    }

    getOriginalGridData() {
        return this.apqTypeGridData;
    }

    getCurrentApqTypeGridResults() {
        return this.apqTypeGridResults;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRecordOriginalData;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: any[]) {
        this.apqTypeGridData = originalGridData;
    }

    setCurrentApqTypeGridResults(currentApqTypeGridResults: any[]) {
        this.apqTypeGridResults = currentApqTypeGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: any) {
        this.currentSelectedRecordOriginalData = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }
}
