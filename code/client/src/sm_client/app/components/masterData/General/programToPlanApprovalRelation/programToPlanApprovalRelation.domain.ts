'use strict';
import { Injectable } from '@angular/core';
import { GdProgramToLoginDTO } from 'src/sm_client/app/common/dataservice/dto/GdProgramToLoginDTO.model';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { GProgramCode } from 'src/sm_client/app/common/dataservice/domain/gProgramCode.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type ProgramToPlanApprovalRelationDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class ProgramToPlanApprovalRelationDomain extends EventQueueService<ProgramToPlanApprovalRelationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GProgramCode, ProgramToPlanApprovalRelationDomainEventTypes> {
    currentRecordIndex: number,
    currentGridResults: (GProgramCode) [],
    recordEdited: boolean,
    currentSelectedRecord: GProgramCode,
    originalGridData: (GProgramCode) [],
    newRecord: boolean,
    queryData: { usingChildren: boolean, programCode: string, programDesc: string, loginId: string}; //Add properties, or create a separate type for queryData
    userData: { usingChildren: boolean, programCode: string, programDesc: string, loginId: string};
    businessUnit: string,
    dataGrid: GridComponent,
    gridSettings: any,
    buIndependent: boolean,
    menuAccessKey: string,
    tabInfoList: TabInfo[],
    viewOnly: boolean,
    currentLoginIdData: GdProgramToLoginDTO[];

    constructor () {
        super();
        this.buIndependent = false;
        
        this.menuAccessKey = 'MDfrmProgramToPlanAprovalRelation953';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.programtoplanapprovalrelation", "PLAN_APPROVAL_RELATION");
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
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
        this.currentLoginIdData = [];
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
            usingChildren: false,
            programCode: '',
            programDesc: '',
            loginId: '',
        };
        this.userData = {
            usingChildren: false,
            programCode: '',
            programDesc: '',
            loginId: '',
        };
    }
}
