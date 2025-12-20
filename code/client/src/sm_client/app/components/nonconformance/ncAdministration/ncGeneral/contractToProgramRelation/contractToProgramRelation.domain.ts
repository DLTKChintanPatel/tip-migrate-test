'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../../../appEvent/event.queue.service';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../../../interfaces/codeMaintenanceDomain.interface';
import { NcGeneralContractDataDTO } from 'src/sm_client/app/common/dataservice/dto/NcGeneralContractDataDTO.model';
import { ContractProgramRelDTO } from 'src/sm_client/app/common/dataservice/dto/contractProgramRelDTO.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';

export type ContractToProgramRelationDomainEventTypes = DomainEventTypes | "CONTRACT_CHANGED";

@Injectable({
  providedIn: 'root',
})
export class ContractToProgramRelationDomain extends EventQueueService<ContractToProgramRelationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<TempEmptyModel, ContractToProgramRelationDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (NcGeneralContractDataDTO) [];
    recordEdited: boolean;
    currentSelectedRecord: NcGeneralContractDataDTO;
    originalGridData: (NcGeneralContractDataDTO) [];
    newRecord: boolean;
    queryData: QueryData;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    contractProgramData: (ContractProgramRelDTO) [];
    selected

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'MDfrmContractToProgram953';

        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("/app/contracttoprogramrelation", "CONTRACT_TO_PROGRAM_RELATION", "programcode");
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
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

    clearQueryData() {
        this.queryData = {
            usingChildren : false,
            contract: ""
        };
    }
}

interface QueryData{
    usingChildren?: boolean;
    contract?: string;
}
