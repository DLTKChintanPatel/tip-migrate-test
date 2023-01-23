// LINT_TAG AD297A7B188754B1AB745D053DBD1008B51CF0468BD9115AFBF4BC075B97CCDB
'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { IpMaster} from '../../../common/dataservice/domain/IpMaster.model';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import { DomainEventTypes, TabInfo } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';

import { CODE_MAINTENANCE_TABS } from '../../common/enums-angular';
import { IpMasterRelationQueryDTO } from 'src/sm_client/app/common/dataservice/dto/ipMasterRelationQueryDTO.model';
import { IpPwadmin } from 'src/sm_client/app/common/dataservice/domain/ipPwadmin.model';
import { IpSetup } from 'src/sm_client/app/common/dataservice/domain/ipSetup.model';
import { LazyLoadedChildHelper } from 'src/sm_client/app/sharedTools/LazyLoadedChildHelper';
import { OperationFindFormComponent } from '../../common/findFormAngular/operationFindForm/operationFindForm.component';
import { PartNumberFindFormComponent } from '../../common/findFormAngular/partNumberFindForm/partNumberFindForm.component';
import { IpSampLevel } from 'src/sm_client/app/common/dataservice/domain/ipSampLevel.model';
import lodash from 'lodash';

export type IpMasterRelationDomainEventTypes = DomainEventTypes;

@Injectable({
  providedIn: 'root',
})
export class IpMasterRelationDomain extends EventQueueService<IpMasterRelationDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<IpMaster, IpMasterRelationDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (IpMaster) [];
    recordEdited: boolean;
    currentSelectedRecord: ExtendedIpMaster;
    originalGridData: (IpMaster) [];
    newRecord: boolean;
    queryData: IpMasterQueryType; //Add properties, or create a separate type for queryData
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;
    partNumberDisabled: boolean;
    operationCodeDisabled: boolean;
    newQueryExecuted: boolean;
    ipSetup: IpSetup;
    partInformationList: any;
    selectedIpMasterRec: boolean;
    ipMasterRelGridData: IpMaster[];
    currentIpMasterRelRecordIndex: number;
    originalRecord: ExtendedIpMaster;
    ipPwAdmin: IpPwadmin;
    operationFindFormComponent = new LazyLoadedChildHelper<OperationFindFormComponent>();
    partNumberFindFormComponent = new LazyLoadedChildHelper<PartNumberFindFormComponent>();
    dataChanged: boolean;
    recordModified: boolean;
    saveDataDisable: boolean;
    createNewDisable: boolean;
    deleteDisable: boolean;
    recordCreationInProcess: boolean;

    constructor () {
        super();
        // Country code is bu Independent, if your module is not bu independent set false here;
        this.buIndependent = false;
        
        // Set your menu access param key here
        this.menuAccessKey = 'IPfrmIPCurrAutoLevel121';

        // Returns tab list of 3 tabs - Query, List, Form View - Check method info
        // In case your tabs are different add to the default list or prepare your own list.
        this.tabInfoList = this.getDefaultTabInfoList("app.ipmasterrelation", "SAMPLING");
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
                "url":      'app.ipmasterrelation.ipmasterrelationsampling',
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
        this.clearQueryData();
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = {};
        this.ipMasterRelGridData = [];
        this.createNewDisable = false;
        this.deleteDisable = false;
        this.recordCreationInProcess = false;

        this.newQueryExecuted = false;
        this.saveDataDisable = true;
        this.dataChanged = false;
        
    
        this.originalRecord = {};
        
        this.currentRecordIndex = 0;

        this.ipSetup = null;

        this.partNumberDisabled = true;
        this.operationCodeDisabled = true;
        this.partInformationList = [];
        this.ipPwAdmin = {};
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

    setOriginalGridData(originalGridData: IpMaster[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: IpMaster[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: IpMaster) {
        this.currentSelectedRecord = currentSelectedRecord ? currentSelectedRecord : null;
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
        this.originalRecord = lodash.cloneDeep(this.currentSelectedRecord);
        this.enabledDiabledHeaderFldsBasedOnIpSetup();
        this.recordCreationInProcess = true;
        return this.currentSelectedRecord = {
            "rStatus" : "A",
            "operationCode" : "",
            "partNumber" : "",
            "businessUnit" : userData.businessUnit,
            "ipMasterPk" : 0,
        };
        
    }

    enabledDiabledHeaderFldsBasedOnIpSetup() {
        this.partNumberDisabled = false;
        this.operationCodeDisabled = false;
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
    }

    headerFlagsReset() {
        this.partNumberDisabled = false;
        this.operationCodeDisabled = false;
    }

}

export interface IpMasterQueryType extends IpMasterRelationQueryDTO {
    reasonChangedSampling?: string;
    dateRevised?: string;
    active: boolean; 
    usingChildren: boolean;
}

export interface ExtendedIpMaster extends IpMaster {
    'isSamplingModified' ?: boolean;
    'partRevision'?: string;
}

export interface ExtendedIpSampLevel extends IpSampLevel {
    'isEdited' ?: string;
    "isNew"?: string
}
