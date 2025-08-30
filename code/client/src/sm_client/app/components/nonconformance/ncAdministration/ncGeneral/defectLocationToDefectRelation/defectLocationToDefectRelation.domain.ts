// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { DefectLocationDefectRelDTO } from 'src/sm_client/app/common/dataservice/dto/defectLocationDefectRelDTO.model';
import { NcGeneralDefectLocationDataDTO } from 'src/sm_client/app/common/dataservice/dto/ncGeneralDefectLocationDataDTO.model';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type DefectLocationToDefectRelationDomainEventTypes = DomainEventTypes | "DEFECT_LOCATION_CHANGED";

@Injectable({
  providedIn: 'root',
})
export class DefectLocationToDefectRelationDomain extends EventQueueService<DefectLocationToDefectRelationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<NcGeneralDefectLocationDataDTO, DefectLocationToDefectRelationDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (NcGeneralDefectLocationDataDTO) [];
    recordEdited: boolean;
    currentSelectedRecord: NcGeneralDefectLocationDataDTO;
    originalGridData: (NcGeneralDefectLocationDataDTO) [];
    newRecord: boolean;
    queryData: { active: boolean; usingChildren: boolean; defectLocation: string, defectLocDesc: string;}; //Add properties, or create a separate type for queryData
    userData: { active: boolean; usingChildren: boolean; defectLocation: string, defectLocDesc: string;};
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    defectLocationDefectData: DefectLocationDefectRelDTO[]

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'MDfrmDefectLocToDefect953';
        this.tabInfoList = this.getDefaultTabInfoList("app.defectlocationtodefectrelation", "DEFECT_CODE_RELATION");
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
            defectLocation: null,
            defectLocDesc: null,
        };
        this.userData = {
            active: true,
            usingChildren: false,
            defectLocation: null,
            defectLocDesc: null,
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
        this.defectLocationDefectData = [];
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

    setOriginalGridData(originalGridData: NcGeneralDefectLocationDataDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: NcGeneralDefectLocationDataDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: NcGeneralDefectLocationDataDTO) {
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
            defectLocation: null,
            defectLocDesc: null,
        };
        this.userData = {
            active: true,
            usingChildren : false,
            defectLocation: null,
            defectLocDesc: null,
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
