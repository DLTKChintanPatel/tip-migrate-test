'use strict';
import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { GtIndustrialSecClassResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtIndustrialSecClassResponseDTO.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type IndustrialSecurityClassificationDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class IndustrialSecurityClassificationDomain extends EventQueueService<IndustrialSecurityClassificationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GtIndustrialSecClassResponseDTO, IndustrialSecurityClassificationDomainEventTypes> {
    currentRecordIndex: number,
    currentGridResults: (GtIndustrialSecClassResponseDTO) [],
    recordEdited: boolean,
    currentSelectedRecord: GtIndustrialSecClassResponseDTO,
    originalGridData: (GtIndustrialSecClassResponseDTO) [],
    newRecord: boolean,
    queryData: IndustrialSecurityClassificationQueryData,
    userData: IndustrialSecurityClassificationQueryData,
    businessUnit: string,
    dataGrid: GridComponent,
    gridSettings: any,
    buIndependent: boolean,
    menuAccessKey: string,
    tabInfoList: TabInfo[],
    viewOnly: boolean;

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'GTfrmIndustrialSecClassification262';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.codemaintenance.industrialsecurityclassification", "INDUSTRIAL_SECURITY_CLASSIFICATION");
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
            active: true
        };
        this.userData = {
            active: true
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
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

    setOriginalGridData(originalGridData: GtIndustrialSecClassResponseDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GtIndustrialSecClassResponseDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GtIndustrialSecClassResponseDTO) {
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
            "businessUnit":         userData.businessUnit,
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
            active: true
        };
        this.userData = {
            active: true
        };
    }

}

interface IndustrialSecurityClassificationQueryData {
    active?: boolean; 
    usingChildren?: boolean;
    industrialSecClass?: string;
    industrialSecClassDesc?: string;
}
