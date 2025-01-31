'use strict';

import {Injectable} from '@angular/core';
import {GridComponent} from '../../tipBasicComponents/grid/grid.component';
import {EventQueueService} from '../../../appEvent/event.queue.service';
import {DomainEventTypes, TabInfo} from '../genericCodeMaintenance/genericCodeMaintenance.types';
import {CodeMaintenanceDomainInterface} from '../../../interfaces/codeMaintenanceDomain.interface';
import {BusinessUnitDTO} from "../../../common/dataservice/dto/businessUnitDTO.model";
import {GetItemMasterQueryResponseObject} from "../../../common/dataservice/dto/getItemMasterQueryResponseObject.model";
import {GItemMasterIntControl} from "../../../common/dataservice/domain/gItemMasterIntControl.model";
import {AcItemMasterUiConfig} from "../../../common/dataservice/domain/acItemMasterUiConfig.model";
import {TipAttachmentBarComponent} from "../../tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import {SnSetupDTO} from "../../../common/dataservice/dto/snSetupDTO.model";
import {SnLowerLevelByPnDTO} from "../../../common/dataservice/dto/snLowerLevelByPnDTO.model";
import CustomStore from 'devextreme/data/custom_store';
import { TipPaginatedGridStateInfo } from '../../tipBasicComponents/grid/grid.types';
import { isObjectNullOrEmpty } from '../../../utils/objectUtils';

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
    activeRecordsGrid?: boolean;
    buObject: BusinessUnitDTO;
    parentBuObject: BusinessUnitDTO;

    firstLoad: boolean;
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

    itemMasterGridData = [];
    currentItemMasterRecordIndex = -1;
    itemMasterList = [];

    intervalControlListGridData: GItemMasterIntControl[];
    intervalControlRecord: GItemMasterIntControl;
    intervalControlRecordIndex: number;
    intervalControlListGridContainer: string;
    intervalControlListGridGenericName: string;
    intervalControlDataFail: any;
    intervalControlDataGrid: GridComponent;
    currentPageIndex: number;
    pageSize: number;
    pageCount: number;
    totalCount: number;
    selectedRowKeys: any[] = [];
    allSelectedListRows: (GetItemMasterQueryResponseObject) [];
    loadOptions:  Map<string, string> | { [key: string]: string };
    gridStateInfo?: TipPaginatedGridStateInfo;
    previousState: string;
    allSelectedRecordIndex: number;
    navigationList: any[];
    navigationIndex: number | undefined;
    navigationAcrossPagesFlag: boolean = false;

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
        this.allAttachmentBarComponents = [];
        this.clearUpdateTcBomModalProperties();
        this.clear();
        this.navigationList = [];
        this.navigationIndex = -1;
    }

    clearUpdateTcBomModalProperties() : void {
        this.firstLoad = true;
        this.updateTcBomLowerList = [];
        this.isTraceByRecordChanged = false;
        this.updateTcBomListGridDataResult = [];
        this.currentSelectedUpdateTcBomRecordList = [];
        this.currentSelectedUpdateTcBomRecordIndex = 0;
        this.currentSelectedUpdateTcBomRecord = {};
    }

    onBusinessUnitUpdated(userData: any) : void {
        this.businessUnit = userData.businessUnit
    }

    shouldClear(userData: any): boolean {
        return !this.isBuIndependent() && (!userData || !this.businessUnit || this.businessUnit !== userData.businessUnit);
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
        this.allSelectedListRows = [];
        this.loadOptions = {};
    }

    initGridStateInfo() {
        const listQueryInitiated = this.gridStateInfo?.listQueryInitiated ?? false;
		if (!this.gridStateInfo || !this.gridStateInfo.shouldUpdateSelectionOnNextLoad 
				|| !this.previousState.includes('app.itemmaster') || isObjectNullOrEmpty(this.queryData)) {
			this.gridStateInfo = {};
			this.gridStateInfo.selectedRowIndexesInPage = new Map<number, number[]>();
			this.gridStateInfo.pageData = new Map<number, any[]>();
            this.gridStateInfo.selectedRowDataAcrossPages = new Map<number, object>();
            this.gridStateInfo.selectedRowDataAcrossPagesList = [];
			this.gridStateInfo.allSelectedRows = [];
            this.gridStateInfo.listQueryInitiated = listQueryInitiated;
		}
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
       // this.gridStateInfo.selectedHeaderRowPageIndex = this.currentPageIndex;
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

    getNewRecord(userData: any) {
        return {
            "whoModified": userData.loginId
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
    }

    getListGridCurrentPageResults(): GetItemMasterQueryResponseObject[] {
		if (this.gridStateInfo.pageData.has(this.gridStateInfo.currentPageIndex)) {
			return this.gridStateInfo.pageData.get(this.gridStateInfo.currentPageIndex);
		} else {
			return [];
		}
	}

    getListGridHeaderPageResults() : GetItemMasterQueryResponseObject[] {
		if (this.gridStateInfo.pageData.has(this.gridStateInfo.selectedHeaderRowPageIndex)) {
			return this.gridStateInfo.pageData.get(this.gridStateInfo.selectedHeaderRowPageIndex);
		} else {
			return [];
		}
	}

    getAllSelectedDataAcrossPages() : GetItemMasterQueryResponseObject[] {
        return [];
    }

    getCurrentPageSelectedRowsData(): GetItemMasterQueryResponseObject[] {
		const currentPageIndex = this.gridStateInfo.currentPageIndex;
		const currentPageData = this.gridStateInfo.pageData.has(currentPageIndex) ? this.gridStateInfo.pageData.get(currentPageIndex) : [];
		const selectedRowIndexes = this.gridStateInfo.selectedRowIndexesInPage.has(currentPageIndex) ? this.gridStateInfo.selectedRowIndexesInPage.get(currentPageIndex) : [];

		const selectedRowsData = [];
		currentPageData.forEach((data, index) => {
			if(selectedRowIndexes.includes(index)) {
				selectedRowsData.push(data);
			}
		});

		return selectedRowsData;
	}
    updateHeaderRowSelectedIndex(): void {
		if (this.gridStateInfo.selectedHeaderRowIndex != null || !this.gridStateInfo.pageData.has(this.gridStateInfo.selectedHeaderRowPageIndex)) {
			return;
		}

		const pageData = this.getListGridHeaderPageResults(); 
		const selectedRow = pageData[this.gridStateInfo.selectedHeaderRowIndex];

    if (this.currentSelectedRecord.partNumber !== selectedRow.partNumber) {
			const selectedIndex = pageData.findIndex(data => data.partNumber === this.currentSelectedRecord.partNumber);
			if(selectedIndex != -1) {
				this.gridStateInfo.selectedHeaderRowIndex = selectedIndex;
			}
		}
	}

    getSelectedRowDataAcrossPages() : GetItemMasterQueryResponseObject[] {
        if(this.gridStateInfo?.selectedRowDataAcrossPagesList){
            const allRowData: GetItemMasterQueryResponseObject[] = this.gridStateInfo.selectedRowDataAcrossPagesList
                                .map(entry => entry.rowData);
            return allRowData;
        }else{
            return [];
        }
    }

    // setNcList(itemMasterList: NcSQMListDTO[]): void {
    //     this.itemMasterResult = itemMasterList;
    // }
    
    // getNcList(): NcSQMListDTO[] {
    //     return this.itemMasterResult;
    // }

}
