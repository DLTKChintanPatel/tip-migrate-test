// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../../appEvent/event.queue.service';
import { RiMaintainLocByInspDTO } from 'src/sm_client/app/common/dataservice/dto/RiMaintainLocByInspDTO.model';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../../interfaces/codeMaintenanceDomain.interface';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type RiMaintainLocByInspectionDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class RiMaintainLocByInspectionDomain extends EventQueueService<RiMaintainLocByInspectionDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<RiMaintainLocByInspDTO, RiMaintainLocByInspectionDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (RiMaintainLocByInspDTO) [];
    recordEdited: boolean;
    currentSelectedRecord: RiMaintainLocByInspDTO;
    originalGridData: (RiMaintainLocByInspDTO) [];
    newRecord: boolean;
    queryData: {
        receiverNum: string,
        partNumber: string,
        dateRecFrom: Date,
        dateRecTo : Date,
        supplier: string,
        siteCode: string,
        poNumber: string,
        location: string,
        warehouse: string,
        factoryCode: string
    };
    userData: {
        receiverNum: string,
        partNumber: string,
        dateRecFrom: Date,
        dateRecTo : Date,
        supplier: string,
        siteCode: string,
        poNumber: string,
        location: string,
        warehouse: string,
        factoryCode: string
    };
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;

    constructor () {
        super();

        this.buIndependent = true;
        this.menuAccessKey = 'RIfrmLocationField2';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.rimaintainlocbyinspection", "BY_INSPECTION");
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
            receiverNum: "",
            partNumber: "",
            dateRecFrom: null,
            dateRecTo : null,
            supplier: "",
            siteCode: "",
            poNumber: "",
            location: "",
            warehouse: "",
            factoryCode: ""
        };
        this.userData = {
            receiverNum: "",
            partNumber: "",
            dateRecFrom: null,
            dateRecTo : null,
            supplier: "",
            siteCode: "",
            poNumber: "",
            location: "",
            warehouse: "",
            factoryCode: ""
        };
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

    setOriginalGridData(originalGridData: RiMaintainLocByInspDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: RiMaintainLocByInspDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: RiMaintainLocByInspDTO) {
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
            receiverNum: "",
            partNumber: "",
            dateRecFrom: null,
            dateRecTo : null,
            supplier: "",
            siteCode: "",
            poNumber: "",
            location: "",
            warehouse: "",
            factoryCode: ""
        };
    }

}
