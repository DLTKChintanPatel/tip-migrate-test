// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { NcGeneralProcessDataDTO } from 'src/sm_client/app/common/dataservice/dto/ncGeneralProcessDataDTO.model';
import { ProcessToDefectRelDTO } from 'src/sm_client/app/common/dataservice/dto/processToDefectRelDTO.model';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type ProcessToDefectRelationDomainEventTypes = DomainEventTypes | "PROCESS_CODE_CHANGED";

@Injectable({
  providedIn: 'root',
})
export class ProcessToDefectRelationDomain extends EventQueueService<ProcessToDefectRelationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<NcGeneralProcessDataDTO, ProcessToDefectRelationDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (NcGeneralProcessDataDTO) [];
    recordEdited: boolean;
    currentSelectedRecord: NcGeneralProcessDataDTO;
    originalGridData: (NcGeneralProcessDataDTO) [];
    newRecord: boolean;
    queryData: { active: boolean; usingChildren: boolean; processCode: string; processDesc: string;}; //Add properties, or create a separate type for queryData
    userData: { active: boolean; usingChildren: boolean; processCode: string; processDesc: string;};
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    processDefectData: ProcessToDefectRelDTO[];

    constructor () {
        super();
        this.buIndependent = false;        
        this.menuAccessKey = 'MDfrmProcessToDefect953';
        this.tabInfoList = this.getDefaultTabInfoList("app.processtodefectrelation", "DEFECT_CODE_REL");
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit   
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.queryData = {
            active: true,
            usingChildren: false,
            processCode: null,
            processDesc: null,
        };
        this.userData = {
            active: true,
            usingChildren: false,
            processCode: null,
            processDesc: null,
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
        this.processDefectData = [];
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

    setOriginalGridData(originalGridData: NcGeneralProcessDataDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: NcGeneralProcessDataDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: NcGeneralProcessDataDTO) {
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
            active: true,
            usingChildren : false,
            processCode: null,
            processDesc: null
        };
        this.userData = {
            active: true,
            usingChildren : false,
            processCode: null,
            processDesc: null
        };
    }
    
    getDefaultTabInfoList(baseUrl: string, formViewTitle?: string) {
        let baseScreenName = baseUrl.split(".").pop();
        baseUrl = baseUrl + "." + baseScreenName;
        return [
            {
                "name":     CODE_MAINTENANCE_TABS.QUERY,
                "url":      baseUrl + "query",
                "title":    "QUERY"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.LIST,
                "url":      baseUrl + "list",
                "title":    "LIST"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.FORM_VIEW,
                "url":      baseUrl + "defectcode",
                "title":    formViewTitle
            }
        ];
    }
}
