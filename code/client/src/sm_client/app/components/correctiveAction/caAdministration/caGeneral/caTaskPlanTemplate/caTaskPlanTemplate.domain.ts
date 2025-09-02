'use strict';
import { Injectable } from '@angular/core';
// MIGRATION: UI-Router removed
import { NavigationService } from '../../../../../services/navigation.service';

import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import * as lodash from 'lodash';
import { CaTaskPlanTemplateLowerDTO } from 'src/sm_client/app/common/dataservice/dto/CaTaskPlanTemplateLowerDTO.model';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { CaTaskPlanTemplateUpper } from 'src/sm_client/app/common/dataservice/domain/caTaskPlanTemplateUpper.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type CaTaskPlanTemplateDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class CaTaskPlanTemplateDomain extends EventQueueService<CaTaskPlanTemplateDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<CaTaskPlanTemplateUpper, CaTaskPlanTemplateDomainEventTypes> {
    currentRecordIndex: number,
    currentGridResults: (CaTaskPlanTemplateUpper) [],
    recordEdited: boolean,
    currentSelectedRecord: CaTaskPlanTemplateUpper,
    originalGridData: (CaTaskPlanTemplateUpper) [],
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
    caTaskPlanTemplateRelationList: CaTaskPlanTemplateLowerDTO[];

    constructor (private navigationService : NavigationService) {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'CAfrmCaTaskPlanTemplates160';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.cataskplantemplate", "RESULT");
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
        this.caTaskPlanTemplateRelationList = [];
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

    setOriginalGridData(originalGridData: CaTaskPlanTemplateUpper[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: CaTaskPlanTemplateUpper[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: CaTaskPlanTemplateUpper) {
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
