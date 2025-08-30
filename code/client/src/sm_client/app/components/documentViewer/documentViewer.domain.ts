// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../appEvent/event.queue.service';
import { DmDocumentResultDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentResultDTO.model';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../interfaces/codeMaintenanceDomain.interface';
import { DMDocumentQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/dmDocumentQueryRequestDTO.model';
import { DmPwadmin } from 'src/sm_client/app/common/dataservice/domain/dmPwadmin.model';
import { SupplierRestrictionObj } from '../../types/tipBasicTypes';
import { BusinessUnitDTO } from 'src/sm_client/app/common/dataservice/dto/businessUnitDTO.model';
import { GDepartments } from 'src/sm_client/app/common/dataservice/domain/gDepartments.model';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type DocumentViewerDomainEventTypes = DomainEventTypes | 'LANGUAGE_READY';

@Injectable({
  providedIn: 'root',
})
export class DocumentViewerDomain extends EventQueueService<DocumentViewerDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<DmDocumentResultDTO, DocumentViewerDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (DmDocumentResultDTO) [];
    recordEdited: boolean;
    currentSelectedRecord: DmDocumentResultDTO;
    originalGridData: (DmDocumentResultDTO) [];
    newRecord: boolean;
    queryData: DocumentViewerQueryType; //Add properties, or create a separate type for queryData
    userData: DocumentViewerQueryType;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    dmPwadmin: DmPwadmin;
    dmTypes: any[];
    departmentNumbers: GDepartments[];
    parentDmNumber: number = 0;
    supplierRestrictionObj: SupplierRestrictionObj;
    businessUnitList: BusinessUnitDTO[];
    departmentNumbersBu: any[];

    constructor () {
        super();
        this.buIndependent = false;

        // Returns tab list of 3 tabs - Query, List, Form View - Check method info
        // In case your tabs are different add to the default list or prepare your own list.
        this.dmPwadmin = {};
        this.clear();
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear(unAuthorized: boolean = false) {
        this.dmTypes = [];
        this.departmentNumbers = [];
        this.departmentNumbersBu = [];
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList(
            unAuthorized ? "app.unauthorizeddocumentviewer" : "app.documentviewer", "DOCUMENT_VIEWER");
        this.tabInfoList.pop();
    }
    
    setDmPwadmin (dmPwadmin: DmPwadmin): void {
        this.dmPwadmin = dmPwadmin;
    }

    getDmPwadmin(): DmPwadmin {
        return this.dmPwadmin;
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

    setOriginalGridData(originalGridData: DmDocumentResultDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: DmDocumentResultDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: DmDocumentResultDTO) {
        this.currentSelectedRecord = currentSelectedRecord;
        this.parentDmNumber = currentSelectedRecord.dmsn;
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
        this.queryData.dmDocumentNumber = null;
        this.queryData.identifier = "";
        this.queryData.title = "";
        this.queryData.referenceDocument = "";
        this.queryData.dmType = "";
        this.queryData.dmCategoryCode = "";
        this.queryData.departmentNumber = "";
        this.queryData.customer = "";
        this.queryData.author = "";
        this.queryData.owner = "";
        this.queryData.dateCreated = "";
        this.queryData.dateReleased = "";
        this.queryData.datePeriodicReviewDue = "";
        this.queryData.factoryCode = "";
        this.queryData.locationCode = "";
        this.queryData.programCode = "";
        this.queryData.keyword = "";
        this.queryData.contract = "";
        this.queryData.project = "";
        this.queryData.priorityRating = "";
        this.queryData.docSuperseded = false;
        this.queryData.showObsoleteDoc = false;
        this.queryData.docUsedAsTemplates = undefined;
        this.queryData.partNumber = "";
        this.queryData.supplier = "";
        this.queryData.siteCode = "";
        this.queryData.showWhereUsed = undefined;
        this.queryData.parentDoc = undefined;
        this.queryData.isOwnedByparent = undefined;
        this.queryData.assignedTo = "";
        this.queryData.dateCreatedFrom = undefined;
        this.queryData.dateCreatedTo = undefined;
        this.queryData.dateReleasedFrom = undefined;
        this.queryData.dateReleasedTo = undefined;
        this.queryData.docReviewDateFrom = undefined;
        this.queryData.docReviewDateTo = undefined;
    }

}

type DocumentViewerQueryType = {
    dmDocumentNumber?: number;
    identifier?: string;
    title?: string;
    referenceDocument?: string;
    dmType?: string;
    dmCategoryCode?: string;
    departmentNumber?: string;
    customer?: string;
    author?: string;
    owner?: string;
    dateCreated?: string;
    dateReleased?: string;
    datePeriodicReviewDue?: string;
    factoryCode?: string;
    locationCode?: string;
    programCode?: string;
    keyword?: string;
    contract?: string;
    project?: string;
    priorityRating?: string;
    docSuperseded?: boolean;
    showObsoleteDoc?: boolean;
    docUsedAsTemplates?: boolean;
    partNumber?: string;
    supplier?: string;
    siteCode?: string;
    showWhereUsed?: boolean;
    parentDoc?: boolean;
    isOwnedByparent?: boolean;
    assignedTo?: string;
    dateCreatedFrom?: string;
    dateCreatedTo?: string;
    dateReleasedFrom?: string;
    dateReleasedTo?: string;
    docReviewDateFrom?: string;
    docReviewDateTo?: string;

}
