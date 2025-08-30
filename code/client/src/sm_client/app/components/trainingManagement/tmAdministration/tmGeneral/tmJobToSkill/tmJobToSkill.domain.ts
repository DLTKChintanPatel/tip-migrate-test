// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { TmJobCode } from 'src/sm_client/app/common/dataservice/domain/tmJobCode.model';
import { TmJobCodeToSkillLevelRelationDetailsDTO } from 'src/sm_client/app/common/dataservice/dto/tmJobCodeToSkillLevelRelationDetailsDTO.model';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type TmJobToSkillDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class TmJobToSkillDomain extends EventQueueService<TmJobToSkillDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<TmJobCode, TmJobToSkillDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (TmJobCode) [];
    recordEdited: boolean;
    currentSelectedRecord: TmJobCode;
    originalGridData: (TmJobCode) [];
    newRecord: boolean;
    queryData: TmJobToSkillQuery; //Add properties, or create a separate type for queryData
    userData: TmJobToSkillQuery;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    originalRelationData: any[];
    usingChildren: boolean;
    currentSelectedRelation: any;
    screenReadOnly: boolean;
    currentTmJobToSkillRelationGridResults: TmJobCodeToSkillLevelRelationDetailsDTO[];

    constructor () {
        super();
        // Country code is bu Independent, if your module is not bu independent set false here;
        this.buIndependent = false;
        
        // Set your menu access param key here
        this.menuAccessKey = 'TMfrmTMJobToSkills598';

        // Returns tab list of 3 tabs - Query, List, Form View - Check method info
        // In case your tabs are different add to the default list or prepare your own list.
        this.tabInfoList = this.getDefaultTabInfoList("app.trainingmanagement.tmjobtoskill", "SKILL_RELATION",'relation');
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    getDefaultTabInfoList(baseUrl: string, formViewTitle?: string, formViewUrl?: string) {
        let baseScreenName = baseUrl.split(".").pop();
        baseUrl = baseUrl + "." + baseScreenName;
        formViewUrl = formViewUrl ? formViewUrl : "formview";
        return [
            {
                "name":     CODE_MAINTENANCE_TABS.QUERY,
                "url":      baseUrl + "query",
                "title":    "QUERY"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.LIST,
                "url":      baseUrl + "list",
                "title":    "LIST"
            },
            {
                "name":     CODE_MAINTENANCE_TABS.FORM_VIEW,
                "url":      baseUrl + formViewUrl,
                "title":    formViewTitle ? formViewTitle : "FORM_VIEW"
            }
        ]
    }
    clear () {
        this.clearQueryData();
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
        this.currentSelectedRelation = {};
        this.currentTmJobToSkillRelationGridResults = [];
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

    setOriginalGridData(originalGridData: TmJobCode[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: TmJobCode[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: TmJobCode) {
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
            active: true,
            usingChildren : false,
            jobCode: null,
            jobCodeDesc: null
        };
        this.userData = {
            active: true,
            usingChildren : false,
            jobCode: null,
            jobCodeDesc: null
        };
    }

}

type TmJobToSkillQuery = {
    active?: boolean,
    usingChildren?: boolean,
    jobCode?: string,
    jobCodeDesc?: string
}
