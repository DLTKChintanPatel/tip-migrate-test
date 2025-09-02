'use strict';

import { Injectable } from '@angular/core';
import { EventQueueService } from '../../appEvent/event.queue.service';
import { CodeMaintenanceDomainInterface } from '../../interfaces/codeMaintenanceDomain.interface';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import {GPartGroup} from "src/sm_client/app/common/dataservice/domain/gPartGroup.model";
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type PartGroupToCommonRelDomainEventTypes = DomainEventTypes;

const AP = new WeakMap();
@Injectable({
    providedIn: 'root',
})
export class PartGroupToCommonRelationDomain extends EventQueueService<PartGroupToCommonRelDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GPartGroup, PartGroupToCommonRelDomainEventTypes> {

    usingChildren: boolean;
    businessUnit: string;
    queryData: {partGroup : string, partGroupDesc : string, usingChildren: boolean};
    userData: {partGroup : string, partGroupDesc : string, usingChildren: boolean};
    partGroupToCommonGridData : (GPartGroup) [];
    firstLoad : boolean;
    currentSelectedPartGroupRecord : GPartGroup;
    currentRecordIndex : number;
    accessType: string;
    dataGrid: GridComponent;
    originalGridData: (GPartGroup) [];
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    gridSettings: any;
    recordEdited: boolean;
    newRecord: boolean;
    viewOnly: boolean;
   // currentGridResults: (GPartGroup) [];

    constructor () {
        super();
        this.queryData = {partGroup : "", partGroupDesc : "", usingChildren: false};
        this.userData = {partGroup : "", partGroupDesc : "", usingChildren: false};
        this.usingChildren = false;
        this.menuAccessKey = 'IPfrmIpPgrpToCrit121';
        this.tabInfoList = this.getDefaultTabInfoList("app.partgrouptocommonrelation", "COMMON_CRITERIA_RELATION");
        this.clear();
    }
   
    getDefaultTabInfoList(baseUrl: string, formViewTitle?: string) {
        let baseScreenName = "partgrouptocommon";
        baseUrl = baseUrl + "." + baseScreenName;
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
                "url":      baseUrl + "criteria",
                "title":    formViewTitle
            }
        ]
    }
    getOriginalGridData() {
        return this.originalGridData;
    }

    getCurrentGridResults() {
        return this.partGroupToCommonGridData;
    }

    getCurrentSelectedRecord() {
        return this.currentSelectedPartGroupRecord;
    }

    getCurrentRecordIndex() {
        return this.currentRecordIndex;
    }

    getGridSetting() {
        return this.gridSettings;
    }

    setOriginalGridData(originalGridData: GPartGroup[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GPartGroup[]) {
        this.partGroupToCommonGridData = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GPartGroup) {
        this.currentSelectedPartGroupRecord = currentSelectedRecord;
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

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clearQueryData(){
        this.queryData = {
            partGroup: "",
            partGroupDesc: "",
            usingChildren: false
        };
        this.userData = {
            partGroup: "",
            partGroupDesc: "",
            usingChildren: false
        };
    }

    clear () {
        AP.set( this, {} );
    }

    static factory () {
        return new PartGroupToCommonRelationDomain();
    }
} 