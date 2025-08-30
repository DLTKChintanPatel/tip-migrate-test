'use strict';

import {Injectable} from '@angular/core';
import {GridComponent} from 'src/sm_client/app/components/tipBasicComponents/grid/grid.component';
import {DomainEventTypes, TabInfo} from '../genericCodeMaintenance/genericCodeMaintenance.types';
import {CodeMaintenanceDomainInterface} from '../../../interfaces/codeMaintenanceDomain.interface';
import {BusinessUnitDTO} from "src/sm_client/app/common/dataservice/dto/businessUnitDTO.model";
import {GetItemMasterQueryResponseObject} from "src/sm_client/app/common/dataservice/dto/getItemMasterQueryResponseObject.model";
import {GItemMasterIntControl} from "src/sm_client/app/common/dataservice/domain/gItemMasterIntControl.model";
import {AcItemMasterUiConfig} from "src/sm_client/app/common/dataservice/domain/acItemMasterUiConfig.model";
import {TipAttachmentBarComponent} from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {SnSetupDTO} from "src/sm_client/app/common/dataservice/dto/snSetupDTO.model";
import {SnLowerLevelByPnDTO} from "src/sm_client/app/common/dataservice/dto/snLowerLevelByPnDTO.model";
import { isObjectNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import { PaginatedGridDomain } from 'src/sm_client/app/components/tipBasicComponents/grid/paginatedGrid.domain';
import { DomainInterface } from "src/sm_client/app/interfaces/domain.interface";

export type CustomerMasterDomainEventTypes = DomainEventTypes
    | "SET_CURRENT_SCREEN"
    | 'ITEM_MASTER_UI_CONFIG_EDITED'
    | 'UPDATE_DOMAIN_OBJ'
    | 'SAVE_CUSTOM_ELEMENT_DATA'
    | 'SAVE_RELATED_SEGMENTS'
    | 'SAVE_INTERVAL_CONTROL'
    | 'ERROR_ON_SAVE'
    | 'LOAD_ITEM_MASTER_HOLD_DATA'
    | 'OPEN_HOLD_MODAL'
    | 'RECORD_CHANGED_OR_SAVED_OR_CANCELED'
    | 'RELOAD_ITEM_MASTER_LIST';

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
export class ItemMasterDomain extends PaginatedGridDomain<GetItemMasterQueryResponseObject, CustomerMasterDomainEventTypes> implements DomainInterface, CodeMaintenanceDomainInterface<GetItemMasterQueryResponseObject, CustomerMasterDomainEventTypes> {
    currentRecordIndex: number;
    currentGridResults: (GetItemMasterQueryResponseObject) [];
    recordEdited: boolean;
    currentSelectedRecord: GetItemMasterQueryResponseObject;
    modifiedItemMasterRecord: GetItemMasterQueryResponseObject;
    originalGridData: (GetItemMasterQueryResponseObject) [];
    newRecord: boolean;
    queryData: { [key: string]: any; };
    userData: { [key: string]: any; };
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
    activeRecordsGrid?: boolean;
    buObject: BusinessUnitDTO;
    parentBuObject: BusinessUnitDTO;

    uiConfig: AcItemMasterUiConfig;
    uiConfigObject: AcItemMasterUiConfig;
    allAttachmentBarComponents: TipAttachmentBarComponent[];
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

    intervalControlListGridData: GItemMasterIntControl[];
    intervalControlRecord: GItemMasterIntControl;
    intervalControlRecordIndex: number;
    intervalControlListGridContainer: string;
    intervalControlListGridGenericName: string;
    intervalControlDataFail: any;
    intervalControlDataGrid: GridComponent;

	previousState: string;
	isPivotGridUpdated: boolean;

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

        this.currentRecordIndex = -1;
        this.currentGridResults = [];
        this.gridSettings = {};
        this.headerDisable = false;
        this.intervalControlListGridData = [];

        this.modifiedItemMasterRecord = null;

        this.headerData = {};
        this.snSetupObj = null;   
        this.accessType = "";
        this.allAttachmentBarComponents = [];
        this.clearUpdateTcBomModalProperties();
        this.clear();
    }

    clearUpdateTcBomModalProperties() : void {
        this.updateTcBomLowerList = [];
        this.isTraceByRecordChanged = false;
        this.updateTcBomListGridDataResult = [];
        this.currentSelectedUpdateTcBomRecordList = [];
        this.currentSelectedUpdateTcBomRecordIndex = 0;
        this.currentSelectedUpdateTcBomRecord = {};
    }

    onBusinessUnitUpdated(queryData: any) : void {
        this.businessUnit = queryData.businessUnit
    }

    shouldClear(queryData: any): boolean {
        return !this.isBuIndependent() && (!queryData || !this.businessUnit || this.businessUnit !== queryData.businessUnit);
    }

    clear() : void {
        this.queryData = {
            activeDeactive: true,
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
        this.initGridStateInfo();
    }

    initGridStateInfo() {
		this.resetGridStateInfo("partNumber");
	}

    getUpdateTcBomLowerList(): SnLowerLevelByPnDTO[] {
        return this.updateTcBomLowerList;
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

    setUiConfig(type) : void {
        this.uiConfig = type;
    }

    recordChanged(): void {
        this.saveDataDisable = false;
        this.createNewDisable = true;
        this.deleteDisable = true;
    }

    getOriginalGridData(): GetItemMasterQueryResponseObject[] {
        return this.originalGridData;
    }

    getCurrentGridResults(): GetItemMasterQueryResponseObject[] {
        return this.currentGridResults;
    }

    getCurrentSelectedRecord(): GetItemMasterQueryResponseObject {
        return this.currentSelectedRecord;
    }

    getCurrentRecordIndex(): number {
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
        this.gridStateInfo.selectedHeaderRowIndex = this.currentRecordIndex;
    }

    setCurrentRecordIndex(currentRecordIndex: number) {
        this.currentRecordIndex = currentRecordIndex;
    }

    setGridSetting(gridSetting) {
        this.gridSettings = gridSetting;
    }

    isBuIndependent() : boolean {
        return this.buIndependent;
    }

    getMenuAccessKey() : string {
        return this.menuAccessKey;
    }

    getTabInfoList() {
        return this.tabInfoList;
    }

    clearFlags() : void {
        this.recordEdited = false;
        this.newRecord = false;
    }

    getNewRecord(queryData: any) {
        return {
            "whoModified": queryData.loginId
        };
    }

    setDataGrid(dataGrid: GridComponent) : void {
        this.dataGrid = dataGrid;
    }

    getDataGrid() {
        return this.dataGrid;
    }

    setViewOnly(viewOnly: boolean) : void {
        this.viewOnly = viewOnly;
    }

    isViewOnly() {
        return this.viewOnly;
    }

    setRecordEdited(recordEdited: boolean) : void {
        this.recordEdited = recordEdited;
    }

    isRecordEdited() {
        return this.recordEdited;
    }

    setNewRecord(newRecord: boolean) : void {
        this.newRecord = newRecord;
    }

    isNewRecord() {
        return this.newRecord;
    }

    clearQueryData() : void {
        this.queryData = {
            activeDeactive: true,
            usingChildren: false
        };
        this.userData = {
            activeDeactive: true,
            usingChildren: false
        };
    }
}
