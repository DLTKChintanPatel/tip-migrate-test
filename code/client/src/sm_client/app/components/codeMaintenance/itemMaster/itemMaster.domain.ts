'use strict';

import { Injectable } from '@angular/core';
import { GridComponent } from '../../tipBasicComponents/grid/grid.component';
import { EventQueueService } from '../../../appEvent/event.queue.service';
import { DomainEventTypes, TabInfo } from '../genericCodeMaintenance/genericCodeMaintenance.types';
import { CodeMaintenanceDomainInterface } from '../../../interfaces/codeMaintenanceDomain.interface';
import {BusinessUnitDTO} from "../../../common/dataservice/dto/businessUnitDTO.model";
import {GetItemMasterQueryResponseObject} from "../../../common/dataservice/dto/getItemMasterQueryResponseObject.model";

export type CustomerMasterDomainEventTypes = DomainEventTypes | "SET_CURRENT_SCREEN";

@Injectable({
    providedIn: 'root',
})
export class ItemMasterDomain extends EventQueueService<CustomerMasterDomainEventTypes, any> implements DomainInterface, CodeMaintenanceDomainInterface<GetItemMasterQueryResponseObject, CustomerMasterDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (GetItemMasterQueryResponseObject) [];
    recordEdited: boolean;
    currentSelectedRecord: GetItemMasterQueryResponseObject;
    modifiedItemMasterRecord: GetItemMasterQueryResponseObject;
    originalGridData: (GetItemMasterQueryResponseObject) [];
    newRecord: boolean;
    queryData: { [key: string]: any; };
    businessUnit: string;
    dataGrid: GridComponent;
    gridSettings: any;
    buIndependent: boolean;
    menuAccessKey: string;
    tabInfoList: TabInfo[];
    viewOnly: boolean;

    newQueryExecuted: boolean;
    saveDataDisable : boolean;
    createNewDisable : boolean;
    deleteDisable : boolean;
    recordCreationInProcess : boolean;
    accessType: string;



    buObject: BusinessUnitDTO;
    parentBuObject: BusinessUnitDTO;

    firstLoad : boolean;
    /// need to check
    uiConfig: any;
    allAttachmentBarSettings: any;
    snSetupObj: any;
    headerData: any;
    headerDisable: boolean;
    updateTcBomLowerList : any[];
    isTraceByRecordChanged : boolean;
    updateTcBomListGridDataResult : any[];
    currentSelectedUpdateTcBomRecordList :any [];
    currentSelectedUpdateTcBomRecordIndex : number;
    currentSelectedUpdateTcBomRecord :any;

    ///after
    itemMasterGridData = [];
    currentItemMasterRecordIndex = -1;
    itemMasterList = [];
    intervalControlListGridData = [];

    constructor () {
        super();
        this.buIndependent = false;
        this.menuAccessKey = 'MDfrmItemMaster953';

        this.uiConfig = {};
        this.newQueryExecuted = false;

        this.createNewDisable = false;
        this.deleteDisable = false;
        this.saveDataDisable = false;
        this.recordCreationInProcess = false;

        this.itemMasterGridData = [];
        this.currentItemMasterRecordIndex = -1;
        this.currentRecordIndex = -1;
        this.currentGridResults = [];
        this.itemMasterList = [];
        this.gridSettings = {};
        this.headerDisable = false;
        this.intervalControlListGridData = [];

        this.modifiedItemMasterRecord = null;

        this.headerData = {};
        this.snSetupObj = null;


        this.accessType = "";
        this.allAttachmentBarSettings = [];
        this.clearUpdateTcBomModalProperties();
        this.clear();
    }

    clearUpdateTcBomModalProperties() {
        this.firstLoad = true;
        this.updateTcBomLowerList = [];
        this.isTraceByRecordChanged = false;
        this.updateTcBomListGridDataResult = [];
        this.currentSelectedUpdateTcBomRecordList = [];
        this.currentSelectedUpdateTcBomRecordIndex = 0;
        this.currentSelectedUpdateTcBomRecord = {};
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
            usingChildren: false,
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = null;
    }

    // getCustomTabInfoList() {
    //     return [
    //         {
    //             "name": "queryTab",
    //             "url": "app.itemmaster.itemmasterquery",
    //             "title": "QUERY"
    //         },
    //         {
    //             "name": "listTab",
    //             "url": "app.itemmaster.itemmasterlist",
    //             "title": "LIST"
    //         },
    //         {
    //             "name": "generalTab",
    //             "url": "app.codemaintenance.customermaster.customermastergeneral",
    //             "title": "GENERAL"
    //         },
    //         {
    //             "name": "partNumberTab",
    //             "url": "app.itemmaster.itemmasterpartnumber",
    //             "title": "PART_NUMBER"
    //         },
    //         {
    //             "name": "snControlTab",
    //             "url": "app.itemmaster.itemmastersncontrol",
    //             "title": "SERIAL_NUMBER_CONTROL"
    //         },
    //         {
    //             "name": "integrationTab",
    //             "url": "app.itemmaster.itemmasterintegration",
    //             "title": "INTEGRATION"
    //         },
    //         {
    //             "name": "itemMasterControlTab",
    //             "url": "app.itemmaster.itemmastercontrol",
    //             "title": "ITEM_MASTER_CONTROL"
    //         },
    //         {
    //             "name": "oppertunityCountTab",
    //             "url": "app.itemmaster.itemmasteropportunitycount",
    //             "title": "OPPORTUNITY_COUNT"
    //         },
    //         {
    //             "name": "alternatePartsTab",
    //             "url": "app.itemmaster.itemmasteralternateparts",
    //             "title": "ALTERNATE_PARTS"
    //         },
    //         {
    //             "name": "integrationTab",
    //             "url": "app.itemmaster.itemmasterrelatedsegments",
    //             "title": "RELATED_SEGMENTS"
    //         }
    //     ]
    // }

    recordChanged() : void {
        this.saveDataDisable = false;
        this.createNewDisable = true;
        this.deleteDisable = true;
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

    setOriginalGridData(originalGridData: GetItemMasterQueryResponseObject[]) {
        this.originalGridData = originalGridData;
    }

    setCurrentGridResults(currentGridResults: GetItemMasterQueryResponseObject[]) {
        this.currentGridResults = currentGridResults;
    }

    setCurrentSelectedRecord(currentSelectedRecord: GetItemMasterQueryResponseObject) {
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
    }


}