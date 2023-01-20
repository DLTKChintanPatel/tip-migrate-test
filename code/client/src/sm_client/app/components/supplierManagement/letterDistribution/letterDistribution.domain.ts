// LINT_TAG ABEBA97D9D9EF6D701D27A3299BD71043A7333E541E4CD570148413D44C03E09
'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { SrLetterDistribution } from 'src/sm_client/app/common/dataservice/domain/srLetterDistribution.model';
import { SrVendorLetter } from 'src/sm_client/app/common/dataservice/domain/srVendorLetter.model';
import { SrVendorType } from 'src/sm_client/app/common/dataservice/domain/srVendorType.model';
import { SrCategoryDTO } from 'src/sm_client/app/common/dataservice/dto/srCategoryDTO.model';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { DomainEventTypes, TabInfo } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';

export type LetterDistributionDomainEventTypes = DomainEventTypes;

export interface LetterDistributionGridDataType extends SrLetterDistribution {
    supplierTypeDesc?: string,
    setupTypeObj?: SrVendorLetter,
    supplierTypeObj?: SrVendorType,
    srCategoryObj?: SrCategoryDTO;
}

@Injectable({
    providedIn: 'root',
})
export class LetterDistributionDomain extends EventQueueService<LetterDistributionDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<LetterDistributionGridDataType, LetterDistributionDomainEventTypes> {
    businessUnit: string;
    originalGridData: LetterDistributionGridDataType [];
    currentGridResults: LetterDistributionGridDataType [];
    currentSelectedRecord: LetterDistributionGridDataType;
    currentRecordIndex: number;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    newRecord: boolean;
    dataGrid: GridComponent;
    viewOnly: boolean;
    recordEdited: boolean;
    queryData: {
        active: boolean;
        distributionName: any;
        description: any;
        supplier: any;
        supplierType: any;
        srCategory: any;
        printGroup: any;
        mrpStatus: any;
        automateDistribution: boolean;
        usingChildren: any;
    };
    mrpStatusList: string[] = [ '', 'A', 'U', 'D' ];
    letterSetupTypeList: SrVendorLetter[];
    supplierTypeList: SrVendorType[];
    srCategoryList: SrCategoryDTO[];
    readOnly: boolean;

    constructor () {
        super();
        this.clear();
        this.buIndependent = true;
        this.menuAccessKey = 'SRfrmSRMonthlyLetter35';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.suppliermanagement.letterdistribution.letterdistribution", "LETTER_DISTRIBUTION");
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return false;
    }

    clear() {
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
        this.readOnly = false;
        this.letterSetupTypeList = [];
        this.supplierTypeList = [];
        this.srCategoryList = [];
        this.clearQueryData();
    }

    clearQueryData() {
        this.queryData = {
            "active":               true,
            "distributionName":     "",
            "description":          "",
            "supplier":             "",
            "supplierType":         this.supplierTypeList.length > 0 ? this.supplierTypeList[0] : "",
            "srCategory":           "",
            "printGroup":           "",
            "mrpStatus":            "",
            "automateDistribution": undefined,
            "usingChildren":        false
        };
    }

    clearFlags() {
        this.recordEdited = false;
        this.newRecord = false;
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

    setOriginalGridData(originalGridData: LetterDistributionGridDataType[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: LetterDistributionGridDataType[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: LetterDistributionGridDataType) {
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
}
