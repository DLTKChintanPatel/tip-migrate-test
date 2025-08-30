// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import DataSource from 'devextreme/data/data_source';
import { EventQueueService } from '../../appEvent/event.queue.service';
import { GCharMngmntBubbles } from 'src/sm_client/app/common/dataservice/domain/gCharMngmntBubbles.model';
import { GCharMngmntPartNumRel } from 'src/sm_client/app/common/dataservice/domain/gCharMngmntPartNumRel.model';
import { IpSetup } from 'src/sm_client/app/common/dataservice/domain/ipSetup.model';
import { RiSetup } from 'src/sm_client/app/common/dataservice/domain/riSetup.model';
import { CharManagementQueryRequestDTO } from 'src/sm_client/app/common/dataservice/dto/charManagementQueryRequestDTO.model';
import { GCharMangMentQueryDTO } from 'src/sm_client/app/common/dataservice/dto/gCharMangMentQueryDTO.model';
import { CodeMaintenanceDomainInterface } from '../../interfaces/codeMaintenanceDomain.interface';
import { LazyLoadedChildHelper } from '../../sharedTools/LazyLoadedChildHelper';
import { DomainEventTypes, TabInfo } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from 'src/sm_client/app/components/codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { CustomerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/customerFindForm/customerFindForm.component';
import { ManufacturerFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/manufacturerFindForm/manufacturerFindForm.component';
import { OperationFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { PoNumberFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/poNumberFindForm/poNumberFindForm.component';
import { ProcessFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/processFindForm/processFindForm.component';
import { SupplierFindFormComponent } from 'src/sm_client/app/components/common/findFormAngular/supplierFindForm/supplierFindForm.component';
import { GridComponent } from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import { CharManagementFormView } from './charManagementFormView/charManagementFormView.component';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type CharManagementDomainEventTypes = DomainEventTypes | 'SAVE_RECORD' | 'RECORD_CHANGED';

@Injectable({
  providedIn: 'root',
})
export class CharManagementDomain extends EventQueueService<CharManagementDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GCharMangMentQueryDTO, CharManagementDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (GCharMangMentQueryDTO) [];
    recordEdited: boolean;
    currentSelectedRecord: GCharMangMentQueryDTO;
    originalGridData: (GCharMangMentQueryDTO) [];
    newRecord: boolean;
    queryData: CharManagementQueryType; //Add properties, or create a separate type for queryData
    userData: CharManagementQueryType;
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    mapSource: DataSource<GCharMangMentQueryDTO, GCharMangMentQueryDTO>;
    fileRef: File;
    charManagementRecord: GCharMangMentQueryDTO;
    originalSelectedRecord: GCharMangMentQueryDTO;
    findFormLoaded: {};
    isDeletingOrReactivating: boolean;
    isReactivating: boolean;
    userHasEditAccess: boolean;
    bubbleList: GCharMngmntBubbles[];
    updatedBubbleList: GCharMngmntBubbles[];
    tesseractWorker: Tesseract.Worker;
    ipSetup: IpSetup;
    riSetup: RiSetup;
    exporting: boolean;
    loadCounter: number;
    segmentsDetected: boolean;
    activePartNumRelList: GCharMngmntPartNumRel[];
    charMngmntAllBubbles: GCharMngmntBubbles[];
    
    operationFindForm = new LazyLoadedChildHelper<OperationFindFormComponent>();
    processFindForm = new LazyLoadedChildHelper<ProcessFindFormComponent>();
    customerFindForm = new LazyLoadedChildHelper<CustomerFindFormComponent>();
    partNumberFindForm = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    poNumberFindForm = new LazyLoadedChildHelper<PoNumberFindFormComponent>();
    supplierFindForm = new LazyLoadedChildHelper<SupplierFindFormComponent>();
    manufacturerFindForm = new LazyLoadedChildHelper<ManufacturerFindFormComponent>();
    charManagementListGridData: any;
    formViewScope: CharManagementFormView;

    constructor () {
        super();
        
        this.buIndependent = false;

        this.menuAccessKey = 'IPfrmIpCharacteristicManagement4';

        this.tabInfoList = GenericCodeMaintenanceUtils.getDefaultTabInfoList("app.charmanagement", "CHARECTERISTICS");

        this.originalGridData = [];
        this.gridSettings = {};
        this.currentGridResults = [];
        this.fileRef = null;
        this.charManagementRecord = null;
        this.currentSelectedRecord = null;
        this.originalSelectedRecord = null;
        this.currentRecordIndex = -1;
        this.newRecord = false;
        this.recordEdited = false;
        this.findFormLoaded = {};
        this.isDeletingOrReactivating = false;
        this.isReactivating = false;
        this.userHasEditAccess = true;
        this.bubbleList = [];
        this.updatedBubbleList = [];
        this.tesseractWorker = null;
        this.ipSetup = null;
        this.riSetup = null;
        this.exporting = false;
        this.loadCounter = 0;
        this.segmentsDetected = true;
        this.activePartNumRelList = [];
        this.charMngmntAllBubbles = [];
        this.clear();
    }

    getIpRiSetup(inspectionType) {
        return inspectionType == "IP" ? this.ipSetup : this.riSetup;
    }

    onBusinessUnitUpdated(userData: any) {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
    }

    clear () {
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

    setOriginalGridData(originalGridData: GCharMangMentQueryDTO[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GCharMangMentQueryDTO[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GCharMangMentQueryDTO) {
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

export interface CharManagementQueryType extends CharManagementQueryRequestDTO {
    siteCodeList?: string[];
    active?: boolean,
    usingChildren?: boolean,
    charManagementStatus?: string,
}
