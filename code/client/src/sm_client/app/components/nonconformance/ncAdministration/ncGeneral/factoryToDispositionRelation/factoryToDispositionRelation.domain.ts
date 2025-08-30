// LINT_TAG C057D7B6C3272FBA53DC58C71D98544A467E3A27E3859C360E70F5A5D663DBE3
'use strict';
// TODO: Fix hlog import - import $log from "hlog";
import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../../../interfaces/codeMaintenanceDomain.interface';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { NcGeneralFactoryDataDTO } from 'src/sm_client/app/common/dataservice/dto/ncGeneralFactoryDataDTO.model';
import { FactoryDisposionCommentRelDTO } from 'src/sm_client/app/common/dataservice/dto/FactoryDisposionCommentRelDTO.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type FactoryToDispositionRelationDomainEventTypes = 'FACTORY_CHANGED' | 'RECORD_CHANGED';

@Injectable({
    providedIn: 'root',
})
export class FactoryToDispositionRelationDomain extends EventQueueService<FactoryToDispositionRelationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<NcGeneralFactoryDataDTO, FactoryToDispositionRelationDomainEventTypes> {
    businessUnit: string;
    originalGridData: (NcGeneralFactoryDataDTO) [];
    currentGridResults: (NcGeneralFactoryDataDTO) [];
    currentSelectedRecord: NcGeneralFactoryDataDTO;
    currentRecordIndex: number;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    newRecord: boolean;
    queryData: {
        usingChildren: boolean,
        factoryCode: string,
        factoryDesc: string
    };
    userData: {
        usingChildren: boolean,
        factoryCode: string,
        factoryDesc: string
    };
    dataGrid: GridComponent;
    viewOnly: boolean;
    recordEdited: boolean;
    factoryDispositionData: FactoryDisposionCommentRelDTO;
    
    constructor() {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'NCfrmFactoryToDispCmnts199';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.factorytodispositionrelation", "DISP_COMMENT_REL", "result");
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

    setOriginalGridData(originalGridData: NcGeneralFactoryDataDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: NcGeneralFactoryDataDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: NcGeneralFactoryDataDTO) {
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
            factoryCode:   '',
            factoryDesc:   ''
        };
        this.userData = {
            usingChildren: false,
            factoryCode:   '',
            factoryDesc:   ''
        };
    }
}