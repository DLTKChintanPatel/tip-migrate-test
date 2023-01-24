// LINT_TAG 60E62B050DD917882DA05BB63CDFD8D124C7A1DBF495D54BDBA7C120246B533F
'use strict';
import { Injectable } from '@angular/core';
import DevExpress from 'devextreme';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { CmType } from 'src/sm_client/app/common/dataservice/domain/cmType.model';
import { TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { DOMAIN_EVENT_TYPES } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';

export type CmTypeDomainEventTypes = DOMAIN_EVENT_TYPES | "CM_SHOW_HISTORY_CHANGED" | "CM_TYPE_RECORD_DELETED";

@Injectable({
    providedIn: 'root',
})
export class CmTypeDomain extends EventQueueService<CmTypeDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<CmType, CmTypeDomainEventTypes> {
    businessUnit: string;
    originalGridData: CmType [];
    currentGridResults: CmType [];
    currentSelectedRecord: CmType;
    currentRecordIndex: number;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    newRecord: boolean;
    queryData: any;
    dataGrid: GridComponent;
    viewOnly: boolean;
    recordEdited: boolean;
    
    booleanFields: string[];
    detailedDateFields: string[];
    localizationService: {};
    showHistory: boolean;
    saveDataDisable: boolean;
    isScreenReadOnly: boolean;
    cmTypeGridData: CmType[];
    cmTypeGridResults: CmType[];
    savedIsScreenReadOnly: boolean;
    savedCmTypeGridResults: CmType[];
    savedCurrentRecordIndex: number;
    savedCurrentSelectedRecord: {};
    savedCmTypeGridData: CmType[];
    savedGridSettings: {};
    isCommentsUpdated: boolean;
    comments: string;
    isStyleEngineering: boolean;
    mapSource: DevExpress.data.DataSource<any, any>;
    currentSelectedRecordOriginalData: CmType;

    constructor () {
        super();
        this.buIndependent = true;
        this.menuAccessKey = 'CMfrmCmType1135';
        this.clear();

        this.booleanFields = this.getBooleanFields();
        this.detailedDateFields = [
            "dateModified",
        ];
        this.localizationService = {};
    }

    getBooleanFields() {
        return [
            "autoAssignAuthorWa",
            "autoAssignAuthorWcl",
            "restrictTaskCompletion",
            "editTaskPlanDateComplete",
            "activateParallelEmails",
            "loginApprWpPriInterCont",
            "loginApprWclPriInterCont",
            "reqlinkedCaClsBefCompCm",
            "useCmTypeToCaTypeRel",
            "restrictCls",
            "alwRvrsFromCls",
            "rvrsCmntPrmpt",
            "forceReverseComment",
            "reasCmntPrmpt",
            "forceReassignComment",
            "limitReassignToAuthor",
            "forceCmSummary",
            "forceChangeDisposition",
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
            "sendTaskEmailPrior",
            "transferTextGenCA",
            "reqCategoryCode",
            "reqChangeClassification",
            "reqChangeDesc",
            "reqChangeEffectivity",
            "reqChangePriority",
            "reqDmNumber",
            "reqReasonForChange",
            "alwVdFromNew",
            "alwVdFromWp",
            "alwVdFromWa",
            "alwVdFromWcl",
            "alwVdFromCls",
            "resetEscIfReassign",
            "reqTaskActionDueDate",
            "sendTaskEmailAssigned",
            "sendEmailReassigned",
            "sendTaskEmailApproved",
            "usingCaTrace",
            "useEmailForCm"
        ];
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear() {
        this.showHistory = false;
        this.newRecord = false;
        this.recordEdited = false;
        this.saveDataDisable = true;
        this.isScreenReadOnly = false;
        this.currentRecordIndex = 0;
        this.currentSelectedRecord = {};
        this.cmTypeGridData = [];
        this.cmTypeGridResults = [];
        this.gridSettings = {};

        this.savedIsScreenReadOnly = false;
        this.savedCmTypeGridResults = [];
        this.savedCurrentRecordIndex = 0;
        this.savedCurrentSelectedRecord = {};
        this.savedCmTypeGridData = [];
        this.savedGridSettings = {};
        this.isCommentsUpdated = false;
        this.comments = "";
        this.isStyleEngineering = false;
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.isCommentsUpdated = false;
        this.comments = "";
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.cmTypeGridData.slice(),
            "paginate": false
        });
        this.cmTypeGridResults = (this.mapSource.store() as any)._array.slice();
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

    setOriginalGridData(originalGridData: CmType[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: CmType[]) {
        this.currentGridResults = currentGridResults;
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

    isBuIndependent() {
        return this.buIndependent;
    }

    getMenuAccessKey() {
        return this.menuAccessKey;
    }

    getTabInfoList() {
        return this.tabInfoList;
    }

    // clearFlags() {
    //     this.recordEdited = false;
    //     this.newRecord = false;
    // }

    getNewRecord(userData: any) {
        return { };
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

    clearQueryData(){
        this.queryData = { };
    }
}
