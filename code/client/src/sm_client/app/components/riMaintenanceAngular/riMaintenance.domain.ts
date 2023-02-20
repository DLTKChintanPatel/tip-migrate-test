// LINT_TAG 41E818E12242CDCFA36BA555EA8650C72B617EE90C9426826F82B63059465E1E
'use strict';
import { AnyForUntypedForms } from '@angular/forms';
import $log from 'hlog';
import lodash from 'lodash';
import { EventQueueService } from '../../appEvent/event.queue.service';
import { SerialNumberRangeRequestDTO } from '../../common/dataservice/dto/serialNumberRangeRequestDTO.model';
import { ByPartNumber } from '../supplierManagement/viewMonthlyResults/byPartNumber/byPartNumber.component';
import { GridComponent } from '../tipBasicComponents/grid/grid.component';
import { TipGridDataSource } from '../tipBasicComponents/grid/gridDataSource.util';
import { Injectable } from '@angular/core';
export type RiMaintenanceDomainEventTypes = "UPDATE_LANG" | "RI_MAINTENANCE_RECORD_CHANGED" | "CANCEL_RI_MAINTENANCE_CHANGES" | "RI_MAINTENANCE_RECORD_DELETED" | "RI_MAINTENANCE_INITIALIZE_LAYOUT"
                                              |"RELOAD_CRITERIA_TAB" | "RI_MAINTENANCE_RECORD_CHANGED";
@Injectable({
    providedIn: "root"
})
export class RiMaintenanceDomain extends EventQueueService<RiMaintenanceDomainEventTypes, any> implements DomainInterface{
    isScreenReadOnly: boolean;
    riSetup:any;
    riPwAdmin:any;
    focusId:string;
    savedDataConfirmMsgs:string[];
    allowViewEditInspections:boolean;
    gridSettings:any;
    queryCheckBoxData:any;
    recordIsEdited:boolean;
    subrecordIsEdited:boolean;
    currentRIIndex:number;
    firstRILoad: boolean;
    isIdentificationTabEdited:boolean;
    isTraceableCodesTabEdited:boolean;
    isDateDetailTabEdtied:boolean;
    displayLabelID:any;
    suffixFocusId:string;
    uiLayout:any;
    isDateDetailTabEdited:boolean;
    initiationCriteria:boolean;
    previewCriteria:boolean;
    firstRICriteriaLoad:boolean;
    riMaintenanceListData:any;
    currentRiMaintenanceGridResults:any;
    currentSelectedRI:any;
    RIIdentDeliveryDateDetailListData:any;
    riIdentRec:any;
    modifiedRiIdentRec:any;
    drawRedBorderRiIdent:any;
    actualCriteriaGridData:any;
    RICriteriaListData:any;
    currentRICriteriaGridResults:any;
    currentSelectedRICriteria:any;
    currentRICriteriaIndex:number;
    currentRINonTraceableResultResults:any;
    currentRINonTraceableResultRecord:any;
    RINonTraceableResultData:any;
    currentRINonTraceableResultIndex:number;
    firstRINonTraceableResultLoad:boolean;
    currentRITraceableResultResults:any;
    currentRITraceableResultRecord:any;
    RITraceableResultData:any;
    firstRITraceableResultLoad:boolean;
    currentRITraceableResultIndex:number;
    allAttachmentBarSettings:any;
    riCommentOld:any;
    initiationData:any;
    recordNew:boolean;
    isFieldsReadOnly:boolean;
    startMs:any;
    dataGrid: GridComponent;
    riMaintenanceListGridDataSource: TipGridDataSource<any>;
    userData: any;

    constructor() {
        super();
        this.isScreenReadOnly = true;
        this.riSetup = {};
        this.riPwAdmin = {};
        this.allowViewEditInspections = false;
        this.gridSettings = {};

        // Query Check boxes
        this.queryCheckBoxData = {};
        this.clearQueryCheckBoxData();

        this.clear();
    }

    onBusinessUnitUpdated(userData: any): void {
        this.setUserData(userData)
    }

    setUserData(userData: any): void {
        this.userData = userData;
    }

    shouldClear(userData: any): boolean {
        return (userData && this.userData && this.userData.businessUnit !== userData.businessUnit)
    }

    clear() {
        // General
        this.recordIsEdited = false;
        this.subrecordIsEdited = false;

        // List Tab
        this.riMaintenanceListData = [];
        this.currentRiMaintenanceGridResults = [];
        this.currentRIIndex = -1;
        this.firstRILoad = true;
        this.currentSelectedRI = {};
        this.gridSettings = {};

        // Identification tab
        this.RIIdentDeliveryDateDetailListData = [];
        this.riIdentRec = {};
        this.modifiedRiIdentRec = {};
        this.isIdentificationTabEdited = false;
        this.isDateDetailTabEdtied = false;
        this.isTraceableCodesTabEdited = false;
        this.drawRedBorderRiIdent = {};
        this.displayLabelID = {
            "supplier":            'SUPPLIER',
            "siteCode":            'SITE_CODE',
            "manufacturer":        'MANUFACTURER',
            "location":            'LOCATION_CODE',
            "factoryCode":         'FACTORY_CODE',
            "programCode":         'PROGRAM_CODE',
            "wdsProject":          'PROJECT',
            "contract":            'CONTRACT',
            "poNumber":            'PO_NUMBER',
            "partFamily":          'PART_FAMILY',
            "partRevision":        'PART_REVISION',
            "lotResult":           'INSPECTORS_REMARKS',
            "warehouse":           'WAREHOUSE',
            "partCriticalityCode": 'PART_CRITICALITY_CODE',
            "partGroup":           'PART_GROUP',
        };
        this.savedDataConfirmMsgs = [];
        this.suffixFocusId = '';
        this.uiLayout = {
            "typeRev": 0 // Default for new configuration
        };

        // Criteria Tab
        this.actualCriteriaGridData = [];
        this.RICriteriaListData = [];
        this.currentSelectedRICriteria = {};
        this.currentRICriteriaGridResults = [];
        this.firstRICriteriaLoad = false;
        this.currentRICriteriaIndex = 0;
        this.previewCriteria = false;
        this.initiationCriteria = false;

        // non-traceable Result
        this.RINonTraceableResultData = [];
        this.currentRINonTraceableResultRecord = {};
        this.currentRINonTraceableResultResults = [];
        this.firstRINonTraceableResultLoad = false;
        this.currentRINonTraceableResultIndex = 0;

        // Traceable Result
        this.RITraceableResultData = [];
        this.currentRITraceableResultRecord = {};
        this.currentRITraceableResultResults = [];
        this.firstRITraceableResultLoad = false;
        this.currentRITraceableResultIndex = 0;

        // Initiation Modal
        this.initiationData = {};

        this.riCommentOld = null;
        this.isFieldsReadOnly = true;
        this.recordNew = false;

        this.allAttachmentBarSettings = [];
    }

    clearQueryCheckBoxData() {
        this.queryCheckBoxData.waitingInspection = true;
        this.queryCheckBoxData.startedInspection = false;
        this.queryCheckBoxData.completedInspection = false;
        this.queryCheckBoxData.waitingSourceInspection = false;
        this.queryCheckBoxData.startedSourceInspection = false;
        this.queryCheckBoxData.completedSourceInspection = false;
        this.queryCheckBoxData.skippable = undefined;
    }

    clearTabs() {
        this.isIdentificationTabEdited = false;
        this.isDateDetailTabEdited = false;
        this.isTraceableCodesTabEdited = false;
        this.recordIsEdited = false;
        this.recordNew = false;
        this.drawRedBorderRiIdent = {};
        this.savedDataConfirmMsgs = [];
        this.modifiedRiIdentRec = lodash.cloneDeep(this.riIdentRec);
    }

    clearCriteriaTab() {
        this.RICriteriaListData = lodash.cloneDeep(this.actualCriteriaGridData);
    }

    cancelChanges() {
        this.clearTabs();
    }

    checkEditStatusForAllTab() {
        return this.isIdentificationTabEdited || this.isDateDetailTabEdited;
    }

    setRiSetup(riSetup) {
        this.riSetup = riSetup;
    }

    setRiPwAdmin(riPwAdmin) {
        this.riPwAdmin = riPwAdmin;
        this.allowViewEditInspections = riPwAdmin.allowViewEditInspections == 'T' ? true : false;
    }

    getFlagChange() {
        return this.recordIsEdited;
    }

    setFlagChange(value) {
        this.recordIsEdited = value;
    }

    objectIsEmpty(obj) {
        return (!obj || Object.keys(obj).length <= 0);
    }

    isRecordInactive() {
        return this.objectIsEmpty(this.currentSelectedRI) || this.currentSelectedRI.rStatus == "I";
    }


    // Ri Maintenance List Grid Datasource functions start

    createMapSource() {
        this.riMaintenanceListGridDataSource.refreshMapSource();
    }

    getOriginalGridData() {
        return this.riMaintenanceListData;
    }

    getCurrentGridResults() {
        return this.currentRiMaintenanceGridResults;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedRI;
    }

    getCurrentRecordIndex() {
        return this.currentRIIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: any[]) {
        this.riMaintenanceListData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: any[]) {
        this.currentRiMaintenanceGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: any) {
        this.currentSelectedRI = currentSelectedRecord;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRIIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    // Ri Maintenance List Grid Datasource functions end

}
