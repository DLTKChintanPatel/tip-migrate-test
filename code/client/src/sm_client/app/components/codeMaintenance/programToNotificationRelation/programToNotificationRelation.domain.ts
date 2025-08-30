// LINT_TAG 42EAC7F6CA8952C6558DABFEC74736C1AE50A0E29A2D1E2A3C107E3E11AFFAE5
'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { GProgramCode } from 'src/sm_client/app/common/dataservice/domain/gProgramCode.model';
import { ProgramCodeListRequestDTO } from 'src/sm_client/app/common/dataservice/dto/programCodeListRequestDTO.model';
import { GtProgramToLoginResponseDTO } from 'src/sm_client/app/common/dataservice/dto/gtProgramToLoginResponseDTO.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type ProgramToNotificationRelationDomainEventTypes = DomainEventTypes | 'PROGRAM_CODE_CHANGED';

@Injectable({
    providedIn: 'root',
})
export class ProgramToNotificationRelationDomain extends EventQueueService<ProgramToNotificationRelationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GProgramCode, ProgramToNotificationRelationDomainEventTypes> {
    businessUnit: string;
    originalGridData: GProgramCode [];
    currentGridResults: GProgramCode [];
    currentSelectedRecord: GProgramCode;
    currentRecordIndex: number;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    newRecord: boolean;
    queryData: ProgramCodeListRequestDTO;
    userData: ProgramCodeListRequestDTO;
    dataGrid: GridComponent;
    viewOnly: boolean;
    recordEdited: boolean;
    programToNotificationData: GtProgramToLoginResponseDTO[];
    
    constructor() {
        super();
        this.buIndependent = true;
        this.menuAccessKey = 'GTfrmGtProgramToLogin476';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.programtonotificationrelation", "PROGRAMME_TO_NOTIFICATION_GROUP_RELATION");
        this.clear();
    }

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

    setOriginalGridData(originalGridData: GProgramCode[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GProgramCode[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GProgramCode) {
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
            programCode:   '',
            programDesc:   ''
        };
        this.userData = {
            programCode:   '',
            programDesc:   ''
        };
    }
}