'use strict';
import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CustomTabInfoListSettings, GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { AcExportLicense } from 'src/sm_client/app/common/dataservice/domain/AcExportLicense.model';
import * as lodash from 'lodash';
import { AcExportLicenseDetailDTO } from 'src/sm_client/app/common/dataservice/dto/acExportLicenseDetailDTO.model';
import { CODE_MAINTENANCE_TABS } from 'src/sm_client/app/components/common/enums-angular';
import { TipAttachmentBarComponent } from 'src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type ExportLicenseDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class ExportLicenseDomain extends EventQueueService<ExportLicenseDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<AcExportLicense, ExportLicenseDomainEventTypes> {
    currentRecordIndex: number,
    currentGridResults: (AcExportLicense) [],
    recordEdited: boolean,
    currentSelectedRecord: AcExportLicense,
    record: AcExportLicense,
    originalGridData: (AcExportLicense) [],
    newRecord: boolean,
    queryData: ExportLicenseQueryData,
    userData: ExportLicenseQueryData,
    businessUnit: string,
    dataGrid: GridComponent,
    gridSettings: any,
    buIndependent: boolean,
    menuAccessKey: string,
    tabInfoList: TabInfo[],
    viewOnly: boolean,
    partNumberMRUValues: string[],
    supplierMRUValues: string[],
     siteCodeMRUValues: string[],
    siteCodeList: string[],
    memoText: string,
    memoTextEdited: boolean,
    customTabSettings: CustomTabInfoListSettings,
    exportLicenseRelations: AcExportLicenseDetailDTO[],
    orignialExportLicenseRelations: AcExportLicenseDetailDTO[],
    copycurrentSelectedRecord: AcExportLicense,
    readOnly: boolean,
    commentAttachment: TipAttachmentBarComponent;

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'ACfrmExportLicense330';
        this.customTabSettings = this.getTabSettings();
        this.tabInfoList = GenericCodeMaintenanceUtils.getCustomTabInfoList("app.exportlicense", this.customTabSettings);
        this.clear();
    }

    getTabSettings(): CustomTabInfoListSettings {
        return [
            {
                title:  'QUERY',
                url:    'query',
                name:   CODE_MAINTENANCE_TABS.QUERY,
            },
            {
                title:  'LIST',
                url:    'list',
                name:   CODE_MAINTENANCE_TABS.LIST,
            },
            {
                title:  'EXPORT_LICENSE',
                url:    'formview',
                name:   CODE_MAINTENANCE_TABS.FORM_VIEW,
            },
            {
                title:  'PART_NUMBER_RELATION',
                url:    'partnumberrel',
                name:   'partnumberrel',
            },
            {
                title:  'LOGIN_ID_RELATION',
                url:    'loginidrel',
                name:   'loginidrel',
            },
            {
                title:  'COUNTRY_CODE_REL',
                url:    'countrycoderel',
                name:   'countrycoderel',
            }]
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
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
        this.record = {};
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

    setOriginalGridData(originalGridData: AcExportLicense[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: AcExportLicense[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: AcExportLicense) {
        this.currentSelectedRecord = currentSelectedRecord;
        this.record = lodash.cloneDeep(this.currentSelectedRecord);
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
        this.memoTextEdited = false;
    }

    getNewRecord(userData: any): AcExportLicense {
        this.exportLicenseRelations = [];
        this.copycurrentSelectedRecord = lodash.cloneDeep(this.currentSelectedRecord);
        return {
            businessUnit:           userData.businessUnit,
            RStatus:                "A",
            acExportLicensePk:      0,
            exportType:             "P",
            exportLicense:          "",
            exportLicenseDesc:      "",
            exportCommentMtsn:      0,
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

    setExportLicenseRelations(exportLicenseRelations: AcExportLicenseDetailDTO[]) {
        this.exportLicenseRelations = exportLicenseRelations;
    }

    getExportLicenseRelations() {
        return this.exportLicenseRelations;
    }

    clearQueryData(){
        this.queryData = {
            active:         true,
            usingChildren:  false,
            exportType:     "A",
        };
        this.userData = {
            active:         true,
            usingChildren:  false,
            exportType:     "A",
        };
    }

}

interface ExportLicenseQueryData {
    active?: boolean; 
    usingChildren?: boolean;
    exportLicense?: string;
    exportLicenseDesc?: string;
    exportAgency?: string;
    exportDestCountry?: string;
    exportClassificationUs?: string;
    exportClassificationUk?: string;
    exportDatePreparedFrom?: string;
    exportDatePreparedTo?: string;
    exportDateValidFrom?: string;
    exportDateValidTo?: string;
    exportType?: string;
    pmddtcCode?: string;
}
