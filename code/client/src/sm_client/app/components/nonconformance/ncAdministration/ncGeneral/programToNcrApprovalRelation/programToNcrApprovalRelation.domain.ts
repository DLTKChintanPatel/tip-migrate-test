// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { NcGeneralProgramDataDTO } from 'src/sm_client/app/common/dataservice/dto/ncGeneralProgramDataDTO.model';
import { ProgramLoginRelDTO } from 'src/sm_client/app/common/dataservice/dto/programLoginRelDTO.model';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type ProgramToNcrApprovalRelationDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class ProgramToNcrApprovalRelationDomain extends EventQueueService<ProgramToNcrApprovalRelationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<NcGeneralProgramDataDTO, ProgramToNcrApprovalRelationDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: NcGeneralProgramDataDTO[];
    recordEdited: boolean;
    currentSelectedRecord: NcGeneralProgramDataDTO;
    originalGridData: NcGeneralProgramDataDTO[];
    newRecord: boolean;
    queryData: ProgramToNcrApprovalRelationQueryType;
    userData: ProgramToNcrApprovalRelationQueryType;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    programCodeNcrApprovalData: ProgramLoginRelDTO[];
    screenIsViewOnly: boolean;

    constructor () {
        super();
        // Country code is bu Independent, if your module is not bu independent set false here;
        this.buIndependent = false;
        
        // Set your menu access param key here
        this.menuAccessKey = 'NCfrmNcProgramToLogin199';

        // Returns tab list of 3 tabs - Query, List, Form View - Check method info
        // In case your tabs are different add to the default list or prepare your own list.
        this.tabInfoList = this.getDefaultTabInfoList("app.programtoncrapprovalrelation", "NCR_APPROVAL_REL","result");
        this.clear();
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

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
        this.originalGridData = [];
        this.queryData = {
            active: true,
            usingChildren: false
        };
        this.userData = {
            active: true,
            usingChildren: false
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

    setOriginalGridData(originalGridData: NcGeneralProgramDataDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: NcGeneralProgramDataDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: NcGeneralProgramDataDTO) {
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
            usingChildren : false
        };
        this.userData = {
            active: true,
            usingChildren : false
        };
    }

}

type ProgramToNcrApprovalRelationQueryType = {
    active?: boolean,
    usingChildren?: boolean,
    programCode?: string,
    programDesc?: string,
    useProgramMrbAppr?: boolean
}
