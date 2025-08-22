// LINT_TAG 324AFFF3ADA69358B5AAB62511D47EE37799227962A1D5F9DAC9F05E4ED72D72
'use strict';
import { Injectable } from '@angular/core';
import {EventQueueService} from 'src/sm_client/app/appEvent/event.queue.service';
import { TipGridDataSource } from 'src/sm_client/app/components/tipBasicComponents/grid/gridDataSource.util';
import { RelationTabDomainInterface } from 'src/sm_client/app/interfaces/relationTabInterfaces/relationTabDomain.interface';
import { LocalizationService } from 'src/sm_client/app/common/localizationService/localizationService';
import { CaTypeHist } from 'src/sm_client/app/common/dataservice/domain/caTypeHist.model';
import { CaType } from 'src/sm_client/app/common/dataservice/domain/caType.model';
import DataSource from 'devextreme/data/data_source';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type CaTypeDomainEventTypes = 
    'CA_TYPE_RECORD_CHANGED' |
    'CA_TYPE_RECORD_CHANGED_CHILD' |
    'CANCEL_CA_TYPE_CHANGES' |
    'CA_SHOW_HISTORY_CHANGED' | 
    'UI_CONFIG_LANGUAGE_CHANGED'|
    'SAVE_CONFIGURATION';

@Injectable({
    providedIn: 'root',
  })
export class CaTypeDomain extends EventQueueService<CaTypeDomainEventTypes, any> implements DomainInterface, RelationTabDomainInterface {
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
    currentSelectedRecord: CaType | CaTypeHist | any;
    currentSelectedRecordOriginalData: CaType | CaTypeHist;
    caTypeGridOriginalData: CaType[] | CaTypeHist[] | any;
    caTypeGridData: CaType[] | CaTypeHist[] | any;
    caTypeGridResults: CaType[] | CaTypeHist[];
    savedCurrentRecordIndex: number;
    savedCurrentSelectedRecord: CaType | CaTypeHist;
    savedCaTypeGridOriginalData: CaType[] | CaTypeHist[];
    savedCaTypeGridData: CaType[] | CaTypeHist[];
    savedCaTypeGridResults: CaType[] | CaTypeHist[];
    showHistory: boolean;
    mapSource: any;
    timeOfDayWarn: boolean;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
    businessUnit: string;
    gridSettings: any;
    dataGrid: any;
    caTypeGridDataSource: TipGridDataSource<any>;
    caTypeFilterValue: any;
    savedCaTypeFilterValue: string;
	firstLoad: boolean;

    constructor () {
        super();
        this.clear();
        this.saveDataWarningModalActive = false;
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear () {
        this.recordEdited = false;
        this.newRecord = false;
        this.relationDataEdited = false;
        this.saveDataDisable = true;
        this.isScreenReadOnly = false;
        this.savedIsScreenReadOnly = false;
        this.currentRecordIndex = 0;
        this.allAttachmentBarComponents = [];
        this.currentSelectedRecord = {
            "caTypeExt": {
                "notiTempltWarnUser":      'Default CA Escalation Template',
                "notiTempltEscalation":    'Default CA Escalation Template',
                "notiTempltAssigned":      'Default CA Escalation Template',
                "notiTempltApproved":      'Default CA Escalation Template',
                "notiTempltTaskCompleted": 'Default CA Escalation Template',
                "notiTempltReassigned":    'Default CA Notification Template',
                "useEmailForCa":           'T',
                'reqTaskActionDueDate':    'F',
                'statusForTaskEmail':      'P',
                'sendTaskEmailAssigned':   'T',
                'sendTaskEmailApproved':   'F',
                'sendTaskEmailPrior':      'F',
                'ownerValidate':           'O',
                "editOwnerWoReverseValue": "",
                "discrepancyDesc":         "",
                "discrepancyDescTable":    null,
                "followUpDesc":            "",
                "followUpDescTable":       ""
            }
        };
        this.caTypeGridOriginalData = [];
        this.caTypeGridData = [];
        this.caTypeGridResults = [];
        this.caTypeFilterValue = "";
        this.savedCurrentRecordIndex = 0;
        this.savedCurrentSelectedRecord = {};
        this.savedCaTypeGridOriginalData = [];
        this.savedCaTypeGridData = [];
        this.savedCaTypeGridResults = [];
        this.savedCaTypeFilterValue = "";
        this.showHistory = false;
        this.mapSource = {};
    }

    createMapSource() {
        // this.caTypeGridDataSource.refreshMapSource();
        this.mapSource =  new DataSource( {
            "store":    this.caTypeGridData.slice(),
            "paginate": false
        });

    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    getOriginalGridData() {
        return this.caTypeGridData;
    }

    getCurrentCaTypeGridResults() {
        return this.caTypeGridResults;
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
        this.caTypeGridData = originalGridData;
    }

    setCurrentCaTypeGridResults(currentCaTypeGridResults: any[]) {
        this.caTypeGridResults = currentCaTypeGridResults;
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
