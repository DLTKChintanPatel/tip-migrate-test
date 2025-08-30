// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../../../appEvent/event.queue.service';
import { NcGeneralContractDataDTO } from 'src/sm_client/app/common/dataservice/dto/NcGeneralContractDataDTO.model';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../../../interfaces/codeMaintenanceDomain.interface';
import { CODE_MAINTENANCE_TABS } from "src/sm_client/app/components/common/enums-angular";
import { ContractLocationRelDTO } from 'src/sm_client/app/common/dataservice/dto/contractLocationRelDTO.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";
export type ContractToLocationRelationDomainEventTypes = DomainEventTypes | "CONTRACT_CHANGED";

@Injectable({
  providedIn: 'root',
})
export class ContractToLocationRelationDomain extends EventQueueService<ContractToLocationRelationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<NcGeneralContractDataDTO, ContractToLocationRelationDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (NcGeneralContractDataDTO) [];
    recordEdited: boolean;
    currentSelectedRecord: NcGeneralContractDataDTO;
    originalGridData: (NcGeneralContractDataDTO) [];
    newRecord: boolean;
    queryData: { active: boolean; usingChildren: boolean; contract: string;}; //Add properties, or create a separate type for queryData
    userData: { active: boolean; usingChildren: boolean; contract: string;};
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    contractLocationData: ContractLocationRelDTO[];

    constructor () {
        super();
        this.buIndependent = false;
        
        // Set your menu access param key here
        this.menuAccessKey = 'MDfrmContractToLocation953';
        this.tabInfoList = this.getDefaultTabInfoList("app.contracttolocationrelation", "LOCATION_CODE_REL");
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
            contract: ''
        };
        this.userData = {
            active: true,
            usingChildren: false,
            contract: ''
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
        this.contractLocationData = [];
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

    setOriginalGridData(originalGridData: NcGeneralContractDataDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: NcGeneralContractDataDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: NcGeneralContractDataDTO) {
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
            contract: ''
        };
        this.userData = {
            active: true,
            usingChildren : false,
            contract: ''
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
                "url":      baseUrl + "locationcode",
                "title":    formViewTitle
            }
        ]
    }

}
