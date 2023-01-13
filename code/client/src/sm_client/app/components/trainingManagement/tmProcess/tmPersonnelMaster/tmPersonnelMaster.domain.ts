// LINT_TAG 29D250A1D42B218201E777C06D95BB57DC7C714832767461DB2FC9A50D876296
'use strict';
import $log from 'hlog';
import { Injectable } from '@angular/core';
import { GridComponent } from '../../../tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../../appEvent/event.queue.service';
import { TabInfo } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../../interfaces/codeMaintenanceDomain.interface';
import { GenericCodeMaintenanceUtils } from '../../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { TmPersonnelDTO } from 'src/sm_client/app/common/dataservice/dto/tmPersonnelDTO.model';
import { TmSetup } from 'src/sm_client/app/common/dataservice/domain/tmSetup.model';
import { DOMAIN_EVENT_TYPES } from '../../../common/enums-angular';

export type TmPersonnelMasterDomainEventTypes = DOMAIN_EVENT_TYPES.RECORD_CHANGED |
                                                DOMAIN_EVENT_TYPES.CREATE_RECORD |
                                                DOMAIN_EVENT_TYPES.CANCEL_CHANGES |
                                                DOMAIN_EVENT_TYPES.SAVE_CHANGES |
                                                'OPEN_AUDIT_TRAIL';

export class TmPersonnelMasterDomain extends EventQueueService<TmPersonnelMasterDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<TmPersonnelDTO, TmPersonnelMasterDomainEventTypes> {
    businessUnit: string;
    originalGridData: (TmPersonnelDTO) [];
    currentGridResults: (TmPersonnelDTO) [];
    currentSelectedRecord: TmPersonnelDTO;
    currentRecordIndex: number;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    newRecord: boolean;
    queryData: {
        
    };
    dataGrid: GridComponent;
    viewOnly: boolean;
    recordEdited: boolean;

    //
    saveDataDisable: boolean;
    currentModified: boolean;
    mapSource: any[];
    active: boolean;
    lastQuery: any;
    addCol: any;
    startMs: number | null;
    currentRecord: TmPersonnelDTO;
    loginIdModified: boolean;
    tmSetup: TmSetup;
    tmPwadmin: any;
    departmentList: any;
    qfQuery: import("d:/Source/iframe/src/sm_client/app/components/tipBasicComponents/query-builder/query-builder.types").QueryBuilderQueryType;
    customTabSettings: { name: any; url: string; title: string; }[];
    
    constructor () {
        super();
        this.buIndependent = true;
        this.menuAccessKey = 'TMfrmTMPersonnelMaster571';
        // this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.trainingmanagement.tmpersonnelmaster", "DISP_COMMENT_REL", "result");
        
        // this.customTabSettings = this.setCustomTabSettings();
        // this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList("app.chvoidcomplaint", this.customTabSettings);
        this.clear();

        this.mapSource = [];
        this.active = true;
        this.queryData = [];
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
        this.originalGridData = [];
        this.lastQuery = null;
        this.currentGridResults = [];
        this.addCol = { "showLine": { 'val': true, 'display': 'ACTIVE' } };
        this.gridSettings = {};
    }

    // setCustomTabSettings() {
    //     return [
    //         {
    //             "name":     CODE_MAINTENANCE_TABS.QUERY,
    //             "url":      "tmpersonnelmasterlist",
    //             "title":    "PERSONNEL_LIST"
    //         },
    //         {
    //             "name":     CODE_MAINTENANCE_TABS.LIST,
    //             "url":      "personnelmaster",
    //             "title":    "PERSONNEL_MASTER"
    //         },
    //         {
    //             "name":     "form",
    //             "url":      "tmbusinessunit",
    //             "title":    "BUSINESS_UNIT"
    //         }
    //     ]
    // }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear () {
        this.clearQueryData();
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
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

    setOriginalGridData(originalGridData: TmPersonnelDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: TmPersonnelDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: TmPersonnelDTO) {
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

    getNewRecord(userData: any) {
        return {
            "whoModified": userData.loginId
        };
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
        this.queryData = {
            
        };
    }

    //
    createRecord() {
        //this.recordEdited = true;
        this.newRecord = true;
        this.saveDataDisable = false;
    }

    recordIsEdited() {
        this.recordEdited = true;
        this.saveDataDisable = false;
    }

    saveCancel() {
        this.recordEdited = false;
        this.newRecord = false;
        this.saveDataDisable = true;
    }

    setCurrentModified () {
        $log.info( "setCurrentModified" );
        this.currentModified = true;
    }

    getCurrentModified () {
        return this.currentModified;
    }
}
