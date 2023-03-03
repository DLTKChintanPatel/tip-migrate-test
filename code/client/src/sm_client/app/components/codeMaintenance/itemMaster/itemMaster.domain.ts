'use strict';

import {Injectable, ViewChild} from '@angular/core';
import {GridComponent} from '../../tipBasicComponents/grid/grid.component';
import {EventQueueService} from '../../../appEvent/event.queue.service';
import {DomainEventTypes, TabInfo} from '../genericCodeMaintenance/genericCodeMaintenance.types';
import {CodeMaintenanceDomainInterface} from '../../../interfaces/codeMaintenanceDomain.interface';
import {BusinessUnitDTO} from "../../../common/dataservice/dto/businessUnitDTO.model";
import {GetItemMasterQueryResponseObject} from "../../../common/dataservice/dto/getItemMasterQueryResponseObject.model";
import {GItemMasterIntControl} from "../../../common/dataservice/domain/gItemMasterIntControl.model";
import {AcItemMasterUiConfig} from "../../../common/dataservice/domain/acItemMasterUiConfig.model";
import {TipAttachmentSettings} from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {SnSetupDTO} from "../../../common/dataservice/dto/snSetupDTO.model";
import {SnLowerLevelByPnDTO} from "../../../common/dataservice/dto/snLowerLevelByPnDTO.model";

export type CustomerMasterDomainEventTypes = DomainEventTypes
    | "SET_CURRENT_SCREEN"
    | 'ITEM_MASTER_UI_CONFIG_EDITED'
    | 'UPDATE_DOMAIN_OBJ'
    | 'SAVE_CUSTOM_ELEMENT_DATA'
    | 'SAVE_RELATED_SEGMENTS'
    | 'SAVE_INTERVAL_CONTROL'
    | 'ERROR_ON_SAVE'
    | 'LOAD_ITEM_MASTER_HOLD_DATA'
    | 'RECORD_CHANGED_OR_SAVED_OR_CANCELED';

type HeaderDataType = {
    partNumber?: string,
    partDesc?: string,
    manufacturingPlanRequired?: string,
    planningApprovalType?: string,
    planningApprovalTypeList?: string[],
}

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
    saveDataDisable: boolean;
    createNewDisable: boolean;
    deleteDisable: boolean;
    recordCreationInProcess: boolean;
    accessType: string;


    buObject: BusinessUnitDTO;
    parentBuObject: BusinessUnitDTO;

    firstLoad: boolean;
    /// need to check
    uiConfig: AcItemMasterUiConfig;
    uiConfigObject: AcItemMasterUiConfig;
    allAttachmentBarSettings: TipAttachmentSettings[];
    snSetupObj: SnSetupDTO;
    headerData: HeaderDataType;
    headerDisable: boolean;

    updateTcBomLowerList: SnLowerLevelByPnDTO[];
    isTraceByRecordChanged: boolean;
    updateTcBomListGridDataResult: SnLowerLevelByPnDTO[];
    currentSelectedUpdateTcBomRecordList: SnLowerLevelByPnDTO [];
    currentSelectedUpdateTcBomRecordIndex: number;
    currentSelectedUpdateTcBomRecord: SnLowerLevelByPnDTO;
    disableItemControlFields: boolean;

    ///after
    itemMasterGridData = [];
    currentItemMasterRecordIndex = -1;
    itemMasterList = [];

    intervalControlListGridData: GItemMasterIntControl[];
    intervalControlRecord: GItemMasterIntControl;
    intervalControlRecordIndex: number;
    intervalControlListGridContainer: string;
    intervalControlListGridGenericName: string;
    intervalControlDataFail: any;
    @ViewChild(GridComponent) intervalControlDataGrid: GridComponent;

    constructor() {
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

    clear() {
        this.queryData = {
            active: true,
            usingChildren: false,
        };
        this.recordEdited = false;
        this.newRecord = false;
        this.originalGridData = [];
        this.currentGridResults = [];
        this.currentSelectedRecord = {};
        this.currentRecordIndex = -1;
        this.gridSettings = {};
        this.uiConfig = {};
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


    getUpdateTcBomLowerList(): SnLowerLevelByPnDTO[] {
        return this.updateTcBomLowerList;
    }

    setUpdateTcBomLowerList(value: SnLowerLevelByPnDTO[]) {
        this.updateTcBomLowerList = value;
    }

    getUpdateTcBomListGridDataResult(): SnLowerLevelByPnDTO[] {
        return this.updateTcBomListGridDataResult;
    }

    setUpdateTcBomListGridDataResult(value: SnLowerLevelByPnDTO[]) {
        this.updateTcBomListGridDataResult = value;
    }

    getCurrentSelectedUpdateTcBomRecordIndex(): number {
        return this.currentSelectedUpdateTcBomRecordIndex;
    }

    setCurrentSelectedUpdateTcBomRecordIndex(value: number) {
        this.currentSelectedUpdateTcBomRecordIndex = value;
    }

    getCurrentSelectedUpdateTcBomRecord(): SnLowerLevelByPnDTO {
        return this.currentSelectedUpdateTcBomRecord;
    }

    setCurrentSelectedUpdateTcBomRecord(value: SnLowerLevelByPnDTO) {
        this.currentSelectedUpdateTcBomRecord = value;
    }

    getIntervalControlListGridData(): GItemMasterIntControl[] {
        return this.intervalControlListGridData;
    }

    setIntervalControlListGridData(value: GItemMasterIntControl[]) {
        this.intervalControlListGridData = value;
    }

    getIntervalControlRecord(): GItemMasterIntControl {
        return this.intervalControlRecord;
    }

    setIntervalControlRecord(value: GItemMasterIntControl) {
        this.intervalControlRecord = value;
    }

    getIntervalControlRecordIndex(): number {
        return this.intervalControlRecordIndex;
    }

    setIntervalControlRecordIndex(value: number) {
        this.intervalControlRecordIndex = value;
    }

    setUiConfig(type) {
        this.uiConfig = type;
    }

    recordChanged(): void {
        this.saveDataDisable = false;
        this.createNewDisable = true;
        this.deleteDisable = true;
    }

    getOriginalGridData() : GetItemMasterQueryResponseObject[] {
        return this.originalGridData;
    }

    getCurrentGridResults() : GetItemMasterQueryResponseObject[] {
        return this.currentGridResults;
    }

    getCurrentSelectedRecord() : GetItemMasterQueryResponseObject {
        return this.currentSelectedRecord;
    }

    getCurrentRecordIndex() : number {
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

    clearQueryData() {
        this.queryData = {
            active: true,
            usingChildren: false
        };
    }


}
