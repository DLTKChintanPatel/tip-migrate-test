'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { GtMasterResponseDTO } from '../../../common/dataservice/dto/gtMasterResponseDTO.model';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';

export type GtEscalationDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class GtEscalationDomain extends EventQueueService<GtEscalationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GtMasterResponseDTO, GtEscalationDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (GtMasterResponseDTO) [];
    recordEdited: boolean;
    currentSelectedRecord: GtMasterResponseDTO;
    originalGridData: (GtMasterResponseDTO) [];
    newRecord: boolean;
    queryData: GtEscalationQueryData;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    dateFields: string[];

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'GTfrmGtEscalation476';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.gtescalation", "RESULT");
        this.dateFields = ['escCalibDate', 'escTransDate'];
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

    setOriginalGridData(originalGridData: GtMasterResponseDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GtMasterResponseDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GtMasterResponseDTO) {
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

    getNewRecord(userData: any): Object {
        return {
            businessUnit: userData.businessUnit,
        }
    }

    getTabInfoList() {
        return this.tabInfoList;
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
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
        this.queryData = {};
    }

}

interface GtEscalationQueryData {
    toolNum?: string;
    escCalibDate?: string;
    escTransDate?: string;
}
