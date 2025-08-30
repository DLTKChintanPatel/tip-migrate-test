// LINT_TAG ABEBA97D9D9EF6D701D27A3299BD71043A7333E541E4CD570148413D44C03E09
'use strict';
import { Injectable } from '@angular/core';
import { EventQueueService } from 'src/sm_client/app/appEvent/event.queue.service';
import { SrLetterDistribution } from 'src/sm_client/app/common/dataservice/domain/srLetterDistribution.model';
import { SrVendorLetter } from 'src/sm_client/app/common/dataservice/domain/srVendorLetter.model';
import { SrVendorType } from 'src/sm_client/app/common/dataservice/domain/srVendorType.model';
import { SrCategoryDTO } from 'src/sm_client/app/common/dataservice/dto/srCategoryDTO.model';
import { CodeMaintenanceDomainInterface } from 'src/sm_client/app/interfaces/codeMaintenanceDomain.interface';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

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
        distributionName: string;
        description: string;
        supplier: string;
        supplierType: SrVendorType;
        srCategory: SrCategoryDTO;
        printGroup: string;
        mrpStatus: string;
        automateDistribution: boolean;
        usingChildren: boolean;
    };
    userData: {
        active: boolean;
        distributionName: string;
        description: string;
        supplier: string;
        supplierType: SrVendorType;
        srCategory: SrCategoryDTO;
        printGroup: string;
        mrpStatus: string;
        automateDistribution: boolean;
        usingChildren: boolean;
    };
    mrpStatusList: string[] = [ '', 'A', 'U', 'D' ];
    letterSetupTypeList: SrVendorLetter[];
    supplierTypeList: SrVendorType[];
    srCategoryList: SrCategoryDTO[];

    constructor () {
        super();
        this.clear();
        this.buIndependent = false;
        this.menuAccessKey = 'SRfrmSRMonthlyLetter35';
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.suppliermanagement.letterdistribution", "LETTER_DISTRIBUTION");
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
        this.currentSelectedRecord = {};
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
            "supplierType":         this.supplierTypeList.length > 0 ? this.supplierTypeList[0] : {},
            "srCategory":           {},
            "printGroup":           "",
            "mrpStatus":            "",
            "automateDistribution": undefined,
            "usingChildren":        false
        };
        this.userData = {
            "active":               true,
            "distributionName":     "",
            "description":          "",
            "supplier":             "",
            "supplierType":         this.supplierTypeList.length > 0 ? this.supplierTypeList[0] : {},
            "srCategory":           {},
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
            "distributionDesc":     "",
            "businessUnit":         userData.businessUnit,
            "month":                (new Date()).getMonth() == 0 ? ((new Date()).getMonth() + 1).toString(): ((new Date()).getMonth()).toString(),
            "year":                 new Date().getFullYear().toString(),
            "limitRating":          "F",
            "includeMonth":         "F",
            "useSupplier":          "F",
            "setupTypeObj":         this.letterSetupTypeList && this.letterSetupTypeList.length > 0 ? this.letterSetupTypeList[0] : {},
            "siteCode":             "<ALL>",
            "reportOption":         "supplier",
            "automateDistribution": "F",
            "revisedBy":            userData.loginId,
            "dateRevised":          new Date(),
            "supplier":             "",
            "supplierType":         "",
            "printGroup":           "",
            "mrpStatus":            "",
            "srCategory":           "",
            "qualOneMonth":         "",
            "delOneMonth":          "",
            "overallOneMonth":      "",
            "qualThreeMonth":       "",
            "delThreeMonth":        "",
            "overallThreeMonth":    "",
            "qualSixMonth":         "",
            "delSixMonth":          "",
            "overallSixMonth":      "",
            "qualTwelveMonth":      "",
            "delTwelveMonth":       "",
            "overallTwelveMonth":   "",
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
