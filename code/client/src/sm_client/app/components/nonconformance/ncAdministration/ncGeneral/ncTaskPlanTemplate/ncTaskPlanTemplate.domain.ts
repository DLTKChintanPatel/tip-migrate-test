'use strict';
import { Injectable } from '@angular/core';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { NcTaskPlanTemplateUpper } from 'src/sm_client/app/common/dataservice/domain/ncTaskPlanTemplateUpper.model';
import { TaskPlanTemplateLowerDTO } from 'src/sm_client/app/common/dataservice/dto/taskPlanTemplateLowerDTO.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type NcTaskPlanTemplateDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class NcTaskPlanTemplateDomain extends EventQueueService<NcTaskPlanTemplateDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<NcTaskPlanTemplateUpper, NcTaskPlanTemplateDomainEventTypes> {
    currentRecordIndex: number,
    currentGridResults: (NcTaskPlanTemplateUpper) [],
    recordEdited: boolean,
    relationDataEdited: boolean,
    currentSelectedRecord: NcTaskPlanTemplateUpper,
    originalGridData: (NcTaskPlanTemplateUpper) [],
    newRecord: boolean,
    queryData: { active: boolean, usingChildren: boolean, templateName: string, templateDesc: string}; //Add properties, or create a separate type for queryData
    userData: { active: boolean, usingChildren: boolean, templateName: string, templateDesc: string};
    businessUnit: string,
    dataGrid: GridComponent,
    gridSettings: any,
    lowerGridSettings: any,
    buIndependent: boolean,
    menuAccessKey: string,
    tabInfoList: TabInfo[],
    viewOnly: boolean,
    ncTaskPlanTemplateRelationList: TaskPlanTemplateLowerDTO[];

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'NCfrmNcTaskPlanTemplates199';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.nctaskplantemplate", "RESULT");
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
        this.relationDataEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
        this.ncTaskPlanTemplateRelationList = [];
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

    setOriginalGridData(originalGridData: NcTaskPlanTemplateUpper[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: NcTaskPlanTemplateUpper[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: NcTaskPlanTemplateUpper) {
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
        this.relationDataEdited = false;
    }

    getNewRecord(queryData: any) {
        return {
            "templateName":     '',
            "templateDesc":     '',
            "businessUnit":     queryData.businessUnit,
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
            usingChildren: false,
            templateName: '',
            templateDesc: '',
        };
        this.userData = {
            active: true,
            usingChildren: false,
            templateName: '',
            templateDesc: '',
        };
    }
}
