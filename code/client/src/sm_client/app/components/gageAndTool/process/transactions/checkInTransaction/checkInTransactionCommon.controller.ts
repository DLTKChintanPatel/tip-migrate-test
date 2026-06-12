import { Injectable, ViewChild } from "@angular/core";
import dxTreeList from "devextreme/ui/tree_list";
import * as lodash from 'lodash';
import { GtPreventMaintenanceRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtPreventMaintenanceRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller"
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { AssetNumberFindFormComponent } from "src/sm_client/app/components/common/findFormAngular/assetNumberFindForm/assetNumberFindForm.component";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { TipTreeListComponent } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component";
import { TipTreeListColumn, TipTreeListConfig } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types";
import { LazyLoadedChildHelper } from "src/sm_client/app/sharedTools/LazyLoadedChildHelper";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service"
import { Router } from '@angular/router';import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { isNullOrUndefined, objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { CheckInTransactionDomain, GridRecordInterface } from "./checkInTransaction.domain"
import { CheckInTransactionService } from "./checkInTransaction.service";
import { GtLocationResponseDTO } from "src/sm_client/app/common/dataservice/dto/gtLocationResponseDTO.model";

@Injectable({
    providedIn: 'root',
})
export class CheckInTransactionCommonController extends BaseComponentController {
    messageDialogBoxService: MessageDialogBoxService;
    toolNumbers: string[];
    @ViewChild(TipTreeListComponent) treeListComponent: TipTreeListComponent;

    assetNumberFindFormComponent = new LazyLoadedChildHelper<AssetNumberFindFormComponent>();
    @ViewChild(AssetNumberFindFormComponent) set assetNumberFindFormInit(element: AssetNumberFindFormComponent) {
        this.assetNumberFindFormComponent.componentSetter(element);
    }

    constructor(name: string, public checkInTransactionService: CheckInTransactionService, public domain: CheckInTransactionDomain, public tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
        this.messageDialogBoxService = this.tipSharedService.messageDialogBoxService;
    }
    onInit(): void {
        this.domain.selectAll = false;
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'GT_TRANSACTION_DATA_FETCHED', () =>{
            if (this.name != 'checkInTransaction') {
                this.domain.selectAll = true;
                this.domain.transactionTreeData = this.domain.transactionTreeData.map(item => {
                    item.maintenanceDetailsNeeded = item.usesCount && item.usesCount > 0 && this.domain.gtSetup.calculateToolUsage != 'I';
                    item.maintenanceDetailsUpdated = false;
                    item.calDueDateManuallyEdited = false;
                    return item;
                });
                this.domain.originalTreeListData = this.domain.originalTreeListData.concat(this.domain.transactionTreeData);
                let size: number = this.domain.originalTreeListData.length;
                this.domain.originalTreeListData = this.sanitizeSelectedList(this.domain.originalTreeListData);
                if (size > this.domain.originalTreeListData.length) {
                    this.showWarningMessage('A_DUPLICATE_ASSET_NUMBER_ALREADY_EXISTS_IN_THE_TRANSACTION_LISTING');
                }
                this.generateTree();
            }
        });

        this.subscribeToEventQueueService(this.domain, 'GT_CANCEL_TRANSACTION_CHECK_IN', () => {
            if (this.name != 'checkInTransaction') {
                this.domain.originalTreeListData = [];
                this.domain.currentSelectedRecord = {};
                this.domain.currentSelectedKey = null;
                this.generateTree();
            }
        });
    }

    showWarningMessage(message: string): any {
        return this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
    }

    convertStringToDateForListData(dateFields: string[]): void {
        this.domain.originalTreeListData.forEach(row => {
            dateFields.forEach(field => {
                row[field] = row[field] ? new Date(row[field]) : null;
            });
        });
    }
    
    generateTree(): void {
        this.toolNumbers = this.domain.originalTreeListData.map(row => row.toolNum);
        this.domain.treeNodesByToolNum = new Map<string, GridRecordInterface>();
        this.domain.childList = new Map<string, GridRecordInterface[]>();
        this.domain.originalTreeListData.forEach(row => {
            row.parentIdExpr = this.toolNumbers.includes(row[this.domain.parentIdExpr]) ? row[this.domain.parentIdExpr] : null;
            if ((this.name = 'ByEmployee') && row.priority == null) {
                row.toolCriticalityCode = this.domain.defaultCriticalityCode ? this.domain.defaultCriticalityCode : null;
                row.priority = this.domain.defaultPriority;
            }
            this.domain.treeNodesByToolNum[row.toolNum] = row;
            this.domain.childList[row.toolNum] = [];
        });

        this.domain.originalTreeListData.forEach(row => {
            if (row.parentIdExpr) {
                this.domain.childList[row.parentIdExpr].push(row);
            }
        });
    }

    canDeleteTransaction(): boolean {
        if (this.domain.recordEdited) {
            return false;
        } else if (lodash.size(this.domain.selectedRows) == 0) {
            return false;
        } else if (this.canCheckInPartialTransaction()) {
            return true;
        } else {
            let toolList: string[] = this.domain.selectedRows.map(row => row.toolNum);
            let flag: boolean = true;
            this.domain.selectedRows.forEach(row => {
                if (row.parentIdExpr) {
                    flag = flag && toolList.includes(row.parentIdExpr);
                }
            });
            return flag;
        }
    }

    canCheckInPartialTransaction(): boolean {
        return !objectIsEmpty(this.domain.gtPwAdmin) && this.domain.gtPwAdmin.allowSubToolDeletion == 'T';
    }

    checkSameSelectedRows(gridSelectedRows) {
        return lodash.isEqual(gridSelectedRows.sort(), this.domain.selectedRows.map(row => row.toolNum).sort());
    }

    selectTreeListRows(list: GridRecordInterface[]) {
        let treeList: dxTreeList = this.domain.treeListComponent.getTreeListInstance();
        treeList.selectRows(list.map(row => row.toolNum), false);
    }

    clearVisitedList() {
        this.domain.visited = new Map<string, boolean>();
    }

    selectRowsRecursively(node: string, list: GridRecordInterface[]) {
        if (!this.domain.visited[node]) {
            this.domain.visited[node] = true;
            list.push(this.domain.treeNodesByToolNum[node]);
            this.domain.childList[node].forEach(child => {
                this.selectRowsRecursively(child.toolNum, list);
            });
        }
    }

    sanitizeSelectedList(nodeList: GridRecordInterface[]): GridRecordInterface[] {
        let visited: Map<string, boolean> = new Map<string, boolean>();
        let selectedList: GridRecordInterface[] = [];
        nodeList.forEach(node => {
            if (!visited[node.toolNum]) {
                selectedList.push(node);
                visited[node.toolNum] = true;
            }
        });
        return selectedList;
    }

    cancelChanges() {
        this.domain.recordEdited = false;
        let treeList: dxTreeList = this.domain.treeListComponent.getTreeListInstance();
        this.domain.currentSelectedRecord = lodash.cloneDeep(treeList.getNodeByKey(this.domain.currentSelectedKey).data);
    }

    valueChanged() {
        this.domain.recordEdited = true;
    }

    getTreeListConfig(columns: Array<TipTreeListColumn>): TipTreeListConfig<GridRecordInterface> {
        let treeListConfig: TipTreeListConfig<GridRecordInterface> = TipTreeListComponent.getTreeListDefaultConfig();
        treeListConfig.keyExpr = 'toolNum';
        treeListConfig.columns = columns;
        treeListConfig.parentIdExpr = 'parentIdExpr';
        treeListConfig.selection = {
            "mode": 'multiple',
        };
        treeListConfig.scrolling = {
            "mode": "virtual",
            "showScrollbar":   "always",
            "useNative":       false,
            "scrollByContent": true,
            "scrollByThumb":   true
        };
        let superContentReady = treeListConfig.onContentReady;
        treeListConfig.onContentReady = (e) => {
            superContentReady(e);
            if (this.domain.selectAll) {
                this.domain.selectAll = false;
                let treeList: dxTreeList = this.domain.treeListComponent.getTreeListInstance();
                treeList.selectAll();
            }
        };
        treeListConfig.onSelectionChanged = (event) => {
            let selectedRowKeys: string[] = event.selectedRowKeys;
            let selectedRows: GridRecordInterface[] = [];
            if (this.checkSameSelectedRows(selectedRowKeys)) {
                return;
            }
            if (this.domain.recordEdited) {
                this.selectTreeListRows(this.domain.selectedRows);
                return;
            }
            if (lodash.size(event.currentSelectedRowKeys)) {
                this.populateFields(event.currentSelectedRowKeys);
            } else if (lodash.size(event.currentDeselectedRowKeys) && lodash.size(selectedRowKeys)) {
                this.populateFields(selectedRowKeys);
            }
            if (this.canCheckInPartialTransaction() && (lodash.size(event.currentSelectedRowKeys) == 0)) {
                this.domain.selectedRows = event.selectedRowsData;
                return;
            }
            this.clearVisitedList();
            selectedRowKeys.forEach((node) => {
                this.selectRowsRecursively(node, selectedRows);
            });
            this.domain.selectedRows = this.sanitizeSelectedList(selectedRows);
            this.clearVisitedList();
            if (selectedRowKeys.length != this.domain.selectedRows.length) {
                this.selectTreeListRows(this.domain.selectedRows);
            }
        };
        treeListConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && !this.domain.recordEdited) {
                this.domain.currentSelectedKey = e.data.toolNum;
                this.domain.currentSelectedRecord = lodash.cloneDeep(e.data);
                this.selectTreeListRows([e.data]);
                this.domain.commentsOutMemoText = "";
                if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.outMtsn) {
                    this.loadCheckOutComment(this.domain.currentSelectedRecord);
                }
            }
        };
        treeListConfig.stateStoring = this.domain.treeHelper.initGridStateStoring();
        treeListConfig.toolbar = this.domain.treeHelper.getToolBarConfig(treeListConfig.columns);
        
        return treeListConfig;
    }

    populateFields(selectedRowKeys: string[]): void {
        let lastSelectedRowIndex = lodash.size(selectedRowKeys) - 1;
        this.domain.currentSelectedKey = selectedRowKeys[lastSelectedRowIndex];
        this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.treeNodesByToolNum[selectedRowKeys[lastSelectedRowIndex]]);
        this.loadCheckOutComment(this.domain.currentSelectedRecord);
    }

    loadCheckOutComment(record) {
        this.domain.commentsOutMemoText = "";
        if (record && record.outMtsn) {
            let getOutMtsnParams: MemoRequestDTO = {
                "moduleType":   "GT",
                "rStatus":      "A",
                "mtsn":         record.outMtsn,
                "businessUnit": record.businessUnit
            };

            this.checkInTransactionService.getMemoText(getOutMtsnParams).subscribe( data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.commentsOutMemoText = data.memoHtml;
                }
            });
        }
    }

    allowNext(): boolean {
        if (this.domain.recordEdited) {
            return false;
        } else if (this.domain.currentSelectedKey) {
            let treeList: dxTreeList = this.domain.treeListComponent.getTreeListInstance();
            let index: number = treeList.getRowIndexByKey(this.domain.currentSelectedKey);
            if (index == -1) {
                return false;
            } else if (lodash.size(this.domain.originalTreeListData) == (index + 1)) {
                return false;
            } else {
                return true;
            }
        } else {
            return false;
        }
    }

    allowPrev(): boolean {
        if (this.domain.recordEdited) {
            return false;
        } else if (this.domain.currentSelectedKey) {
            let treeList: dxTreeList = this.domain.treeListComponent.getTreeListInstance();
            let index: number = treeList.getRowIndexByKey(this.domain.currentSelectedKey);
            if (index == -1) {
                return false;
            } else if (index == 0) {
                return false;
            } else {
                return true;
            }
        } else {
            return false;
        }
    }

    navigateGrid(index: number): void {
        let treeList: dxTreeList = this.domain.treeListComponent.getTreeListInstance();
        treeList.selectRowsByIndexes([index]);
        this.domain.currentSelectedKey = treeList.getKeyByRowIndex(index);
        this.domain.currentSelectedRecord = lodash.cloneDeep(treeList.getNodeByKey(this.domain.currentSelectedKey).data);
    }

    firstRecord(): void {
        this.navigateGrid(0);
    }

    lastRecord(): void {
        let treeList: dxTreeList = this.domain.treeListComponent.getTreeListInstance();
        let index: number = lodash.size(this.domain.originalTreeListData) - 1;
        this.navigateGrid(index);
    }

    nextRecord(): void {
        let treeList: dxTreeList = this.domain.treeListComponent.getTreeListInstance();
        let index: number = treeList.getRowIndexByKey(this.domain.currentSelectedKey) + 1;
        this.navigateGrid(index);
    }

    prevRecord(): void {
        let treeList: dxTreeList = this.domain.treeListComponent.getTreeListInstance();
        let index: number = treeList.getRowIndexByKey(this.domain.currentSelectedKey) - 1;
        this.navigateGrid(index);
    }

    removeTransaction(): void {
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_SELECTED_ASSET_NUMBERS_FROM_LIST'), MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == MESSAGE_DIALOG_BOX.YES) {
                this.removeTransactionFromCheckIn();
            }
        });
    }

    allowSaveOrCancel(): boolean {
        return this.domain.recordEdited;
    }

    removeTransactionFromCheckIn(): void {
        let toolList: string[] = this.domain.selectedRows.map(row => row.toolNum);
        this.domain.originalTreeListData = this.domain.originalTreeListData.filter(row => !toolList.includes(row.toolNum));
        this.domain.selectedRows = [];
        this.domain.currentSelectedKey = null;
        this.generateTree();
        if (this.domain.originalTreeListData.length == 0) {
            this.resetScreenData();
        }
    }

    resetScreenData(): void {
        this.domain.commentsInMemoText = "";
        this.domain.commentsOutMemoText = "";
        this.domain.dispatchEvent('CLEAR_IN_FROM_SUPPLIER_ITEM_SPECIFIC_DATA');
    }

    allowMaintenanceDetails(): boolean {
        return !isNullOrUndefined(this.domain.currentSelectedRecord) && !isNullOrUndefined(this.domain.currentSelectedRecord.toolNum) && this.domain.currentSelectedRecord.intervalCount != 0;
    }

    maintenanceDetails(): void {
        this.domain.dispatchEvent('SHOW_MAINTENANCE_DETAIL');
    }

    openSaveCancelWarningModal(): void {
        if (this.name != 'checkInTransaction') {
            this.showWarningMessage('SAVE_DATA_WARNING');
        }
    }

    fieldReadOnly(): boolean {
        return objectIsEmpty(this.domain.currentSelectedKey);
    }

    loadStockRoomLocation(row: GridRecordInterface): void {
        if (row.useAssetStockLocRel == "T") {
            row.gtLocationList = row.assetToStockRoomLocationList.slice() as unknown as GtLocationResponseDTO[];
        } else {
            row.gtLocationList = this.domain.gtLocationList.filter(gtLocation => 
                gtLocation.gtype === this.userData.gtData.gtype && gtLocation.stockRoom ===this.userData.gtData.stockRoom);
        }
        row.gtLocationList.unshift({"location": ""});
        if (lodash.isEmpty(row.location)) {
            return;
        }
        let locationExistsInDataSource = row.gtLocationList.map(gtLocation => gtLocation.location).includes(row.location);
        if (!locationExistsInDataSource) {
            let curGtLocation = this.domain.gtLocationList.find(gtLocation => gtLocation.location == row.location);
            if (!curGtLocation) {
                curGtLocation = {"location": row.location};
            }
            row.gtLocationList.push(curGtLocation);
        }
        if (lodash.isEmpty(row.inLocation)) {
            row.inLocation = row.location;
        }
    }
}
