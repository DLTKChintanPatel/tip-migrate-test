'use strict';
import { Injectable } from '@angular/core';
// MIGRATION: UI-Router removed
import { NavigationService } from 'src/sm_client/app/services/navigation.service';

import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from '../genericCodeMaintenance/genericCodeMaintenance.utils';
import * as lodash from 'lodash';
import { GTaskPlanTemplateUpper } from 'src/sm_client/app/common/dataservice/domain/gTaskPlanTemplateUpper.model';
import { GTaskPlanTemplateLowerDetailsDTO } from 'src/sm_client/app/common/dataservice/dto/gTaskPlanTemplateLowerDetailsDTO.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";
export type DmTaskPlanTemplateDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class DmTaskPlanTemplateDomain extends EventQueueService<DmTaskPlanTemplateDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GTaskPlanTemplateUpper, DmTaskPlanTemplateDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (GTaskPlanTemplateUpper) [];
    recordEdited: boolean;
    currentSelectedRecord: GTaskPlanTemplateUpper;
    originalGridData: (GTaskPlanTemplateUpper) [];
    newRecord: boolean;
    queryData: { active: boolean, usingChildren: boolean, templateName: string, templateDesc: string, appliesToDM: boolean, appliesToAPQ: boolean, appliesToCM: boolean}; //Add properties, or create a separate type for queryData
    userData: { active: boolean, usingChildren: boolean, templateName: string, templateDesc: string, appliesToDM: boolean, appliesToAPQ: boolean, appliesToCM: boolean};
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    lowerGridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    dmTaskPlanTemplateRelationList: GTaskPlanTemplateLowerDetailsDTO[];
    fromModule: string;
    fromModuleChanged: boolean;

    constructor (private navigationService : NavigationService) {
        super();
        this.buIndependent = false;
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.dmtaskplantemplate", "TASK_PLAN_TEMPLATE");
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit;
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit) || this.fromModuleChanged;
    }

    clear () {
        this.fromModule = this.navigationService.getCurrentParams().module;
        this.menuAccessKey = '';
        if (lodash.isEqual(this.fromModule, 'DM')) {
            this.menuAccessKey = 'DMfrmGTaskPlanTemplates657';
        } else if (lodash.isEqual(this.fromModule, 'APQ')) {
            this.menuAccessKey = 'APQfrmApqTaskPlanTemplates1079';
        } else if (lodash.isEqual(this.fromModule, 'CM')) {
            this.menuAccessKey = 'CMfrmCmTaskPlanTemplate1134';
        }
        this.clearQueryData();
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
        this.dmTaskPlanTemplateRelationList = [];
        this.fromModuleChanged = false;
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

    setOriginalGridData(originalGridData: GTaskPlanTemplateUpper[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GTaskPlanTemplateUpper[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GTaskPlanTemplateUpper) {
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
            "dmTaskPlanTemplate":        '',
            "dmTaskPlanTemplateDesc":    '',
            "businessUnit":      userData.businessUnit,
            "appliesToDM":  this.fromModule == 'DM' ? 'T' : 'F',
            "appliesToAPQ": this.fromModule == 'APQ' ? 'T' : 'F',
            "appliesToCM":  this.fromModule == 'CM' ? 'T' : 'F',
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
            appliesToDM: this.fromModule == 'DM' ? true : null,
            appliesToAPQ: this.fromModule == 'APQ' ? true : null,
            appliesToCM: this.fromModule == 'CM' ? true : null,
        };
        this.userData = {
            active: true,
            usingChildren: false,
            templateName: '',
            templateDesc: '',
            appliesToDM: this.fromModule == 'DM' ? true : null,
            appliesToAPQ: this.fromModule == 'APQ' ? true : null,
            appliesToCM: this.fromModule == 'CM' ? true : null,
        };
    }
}
