// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { RskPotAreaOfImpact } from 'src/sm_client/app/common/dataservice/domain/RskPotAreaOfImpact.model';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type PotentialAreasOfImpactDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class PotentialAreasOfImpactDomain extends EventQueueService<PotentialAreasOfImpactDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<RskPotAreaOfImpact, PotentialAreasOfImpactDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (RskPotAreaOfImpact) [];
    recordEdited: boolean;
    currentSelectedRecord: RskPotAreaOfImpact;
    originalGridData: (RskPotAreaOfImpact) [];
    newRecord: boolean;
    queryData: { active: boolean; usingChildren: boolean; potentialAreasOfImpact: string;};
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'RSKfrmRskPotentialAreasOfImpact1119';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.codemaintenance.potentialareasofimpact", "POTENTIAL_AREAS_OF_IMPACT");
        this.clear();
    }

    onBusinessUnitUpdated(queryData: any) {
        this.businessUnit = queryData.businessUnit
    }

    shouldClear(queryData: any): boolean {
        return !this.isBuIndependent() && (!queryData || !this.businessUnit || this.businessUnit !== queryData.businessUnit);
    }

    clear () {
        this.queryData = {
            active: true,
            usingChildren: false,
            potentialAreasOfImpact: ""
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

    setOriginalGridData(originalGridData: RskPotAreaOfImpact[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: RskPotAreaOfImpact[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: RskPotAreaOfImpact) {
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

    getNewRecord(queryData: any) {
        return {
            "revisedBy":        queryData.loginId,
            "businessUnit":     queryData.businessUnit,
            "RStatus":          "A"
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
            potentialAreasOfImpact: ""
        };
    }

}
