import { Injectable, ViewChild } from "@angular/core";
import dxTreeList from "devextreme/ui/tree_list";
import lodash from "lodash";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { MessageDialogBoxAngularService } from "src/sm_client/app/components/messageDialogBoxAngular/messageDialogBoxAngular.service";
import { TipTreeListComponent } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component";
import { TipTreeListColumn, TipTreeListConfig } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { dateToFrmtDateDetailedWithoutAmPm } from "src/sm_client/app/utils/dateUtils";
import { objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { CheckOutTransactionDomain, OriginalTreeListDataInterface } from "./checkOutTransaction.domain";
import { CheckOutTransactionService } from "./checkOutTransaction.service";

@Injectable({
    providedIn: 'root',
})
export class CheckOutTransactionCommonController extends BaseComponentController {
    currentSelectedRecord: OriginalTreeListDataInterface;
    messageDialogBoxService: MessageDialogBoxAngularService;
    toolNumbers: string[];
    treeNodesByToolNum: Map<string, OriginalTreeListDataInterface>;
    childList: Map<string, OriginalTreeListDataInterface[]>;
    parentIdExpr: string;
    currentSelectedKey: string;
    @ViewChild(TipTreeListComponent) treeListComponent: TipTreeListComponent;
    treeListConfig: TipTreeListConfig<OriginalTreeListDataInterface>;
    currentCustomerFindFormField: string;
    constructor(public name: string, public checkOutTransactionService: CheckOutTransactionService, public domain: CheckOutTransactionDomain, public tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxAngularService;
    }

    onInit() {
        super.onInit();
        this.domain.selectAll = false;
        this.toolNumbers = [];
        this.treeNodesByToolNum = new Map<string, OriginalTreeListDataInterface>();
        this.childList = new Map<string, OriginalTreeListDataInterface[]>();
        // this.parentIdExpr = '';
        this.subscribeToEventQueueService(this.domain, 'GT_TRANSACTION_DATA_FETCHED', () => {
            if (this.name != 'checkOutTransaction') {
                this.domain.selectAll = true;
                // this.domain.transactionTreeData = this.domain.transactionTreeData.map(item => {
                //     item.maintenanceDetailsNeeded = item.usesCount && item.usesCount > 0 && self.domain.gtSetup.calculateToolUsage != 'I';
                //     item.maintenanceDetailsUpdated = false;
                //     return item;
                // });
                this.domain.originalTreeListData = this.domain.originalTreeListData.concat(this.domain.transactionTreeData);
                let size = this.domain.originalTreeListData.length;
                this.domain.originalTreeListData = this.sanitizeSelectedList(this.domain.originalTreeListData);
                if (size > this.domain.originalTreeListData.length) {
                    this.showWarningMessage('A_DUPLICATE_ASSET_NUMBER_ALREADY_EXISTS_IN_THE_TRANSACTION_LISTING');
                }
                this.loadTreeList();
                this.generateTree();
            }
        });

        this.subscribeToEventQueueService(this.domain, 'GT_CANCEL_TRANSACTION_CHECK_OUT', () => {
            if (this.name != 'checkOutTransaction') {
                this.domain.originalTreeListData = [];
                this.currentSelectedRecord = {};
                this.currentSelectedKey = null;
                this.loadTreeList();
                this.generateTree();
            }
        });
    }

    sanitizeSelectedList(nodeList: OriginalTreeListDataInterface[]): OriginalTreeListDataInterface[] {
        let visited: Map<string, boolean> = new Map<string, boolean>();
        let selectedList: OriginalTreeListDataInterface[] = [];
        nodeList.forEach(node => {
            if (!visited[node.toolNum]) {
                selectedList.push(node);
                visited[node.toolNum] = true;
            }
        });
        return selectedList;
    }

    // // common tree list functions

    generateTree(): void {
        this.toolNumbers = this.domain.originalTreeListData.map(row => row.toolNum);
        this.domain.treeNodesByToolNum = new Map<string, OriginalTreeListDataInterface>();
        this.domain.childList = new Map<string, OriginalTreeListDataInterface[]>();
        this.domain.originalTreeListData.forEach(row => {
            row.parentIdExpr = this.toolNumbers.includes(row[this.parentIdExpr]) ? row[this.parentIdExpr] : null;
            this.domain.treeNodesByToolNum[row.toolNum] = row;
            this.domain.childList[row.toolNum] = [];
        });

        this.domain.originalTreeListData.forEach(row => {
            if (row.parentIdExpr) {
                this.domain.childList[row.parentIdExpr].push(row);
            }
        });
    }

    valueChanged(): void {
        this.domain.recordEdited = true;
    }

    cancelChanges(): void {
        this.domain.recordEdited = false;
        let treeList =  this.domain.treeListComponent.getTreeListInstance();
        this.currentSelectedRecord = lodash.cloneDeep(treeList.getNodeByKey(this.currentSelectedKey).data);
    }

    loadTreeList(): void {
        /* TODO: place holder function */
    }

    canCheckInPartialTransaction(): boolean {
        return !objectIsEmpty(this.domain.gtPwAdmin) && this.domain.gtPwAdmin.allowSubToolDeletion == 'T';
    }

    checkSameSelectedRows(gridSelectedRows: string[]): boolean {
        return lodash.isEqual(gridSelectedRows.sort(), this.domain.selectedRows.map(row => row.toolNum).sort());
    }

    selectTreeListRows(list: OriginalTreeListDataInterface[]) {
        let treeList = this.domain.treeListComponent.getTreeListInstance();
        treeList.selectRows(list.map(row => row.toolNum), false);
    }

    clearVisitedList(): void {
        this.domain.visited = new Map<string, boolean>();
    }

    selectRowsRecursively(node: string, list: OriginalTreeListDataInterface[]): void {
        if (!this.domain.visited[node]) {
            this.domain.visited[node] = true;
            list.push(this.domain.treeNodesByToolNum[node]);
            this.domain.childList[node].forEach(child => {
                this.selectRowsRecursively(child.toolNum, list);
            });
        }
    }

    getTreeListConfig(columns: Array<TipTreeListColumn>): TipTreeListConfig<OriginalTreeListDataInterface> {
        let treeListConfig: TipTreeListConfig<OriginalTreeListDataInterface> = TipTreeListComponent.getTreeListDefaultConfig();
        treeListConfig.keyExpr = 'toolNum';
        treeListConfig.columns = columns;
        treeListConfig.parentIdExpr = 'parentIdExpr';
        treeListConfig.selection = {
            "mode":               'multiple',
            "allowSelectAll":     false,
            "selectAllMode":      'allPages',
            "showCheckBoxesMode": 'none'
        };
        let superContentReady = treeListConfig.onContentReady;
        treeListConfig.onContentReady = (e) => {
            superContentReady(e);
            if (this.domain.selectAll) {
                this.domain.selectAll = false;
                let treeList: dxTreeList<OriginalTreeListDataInterface, string> = this.domain.treeListComponent.getTreeListInstance();
                treeList.selectAll();
            }
            if(this.domain.checkOutCanceled) {
                this.domain.checkOutCanceled = false;
                this.removeTransactionFromCheckOut();
            }
        };
        treeListConfig.onSelectionChanged = (event) => {
            let selectedRowKeys: string[] = event.selectedRowKeys;
            console.log("event=", event);
            let selectedRows: OriginalTreeListDataInterface[] = [];
            if (this.canCheckInPartialTransaction() && event.currentDeselectedRowKeys.length && lodash.size(event.currentDeselectedRowKeys) == 0) {
                this.domain.selectedRows = event.selectedRowsData;
                return;
            }
            if (this.checkSameSelectedRows(selectedRowKeys)) {
                return;
            }
            if (this.domain.recordEdited) {
                this.selectTreeListRows(this.domain.selectedRows);
                return;
            }
            this.clearVisitedList();
            selectedRowKeys.forEach(node => {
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
                this.currentSelectedKey = e.data.toolNum;
                this.currentSelectedRecord = lodash.cloneDeep(e.data);
                this.selectTreeListRows([e.data]);
            }
        };
        return treeListConfig;
    }

    navigateGrid(index: number): void {
        let treeList = this.domain.treeListComponent.getTreeListInstance();
        treeList.selectRowsByIndexes([index]);
        this.currentSelectedKey = treeList.getKeyByRowIndex(index);
        this.currentSelectedRecord = lodash.cloneDeep(treeList.getNodeByKey(this.currentSelectedKey).data);
    }

    firstRecord(): void {
        this.navigateGrid(0);
    }

    lastRecord(): void {
        let treeList: dxTreeList<OriginalTreeListDataInterface, string> = this.domain.treeListComponent.getTreeListInstance();
        let index = lodash.size(this.domain.originalTreeListData) - 1;
        this.navigateGrid(index);
    }

    nextRecord(): void {
        let treeList: dxTreeList<OriginalTreeListDataInterface, string> = this.domain.treeListComponent.getTreeListInstance();
        let index = treeList.getRowIndexByKey(this.currentSelectedKey) + 1;
        this.navigateGrid(index);
    }

    prevRecord(): void {
        let treeList: dxTreeList<OriginalTreeListDataInterface, string> = this.domain.treeListComponent.getTreeListInstance();
        let index = treeList.getRowIndexByKey(this.currentSelectedKey) - 1;
        this.navigateGrid(index);
    }

    allowSaveOrCancel(): boolean {
        return this.domain.recordEdited;
    }

    allowNext(): boolean {
        if (this.domain.recordEdited) {
            return false;
        } else if (this.currentSelectedKey) {
            let treeList: dxTreeList<OriginalTreeListDataInterface, string> = this.domain.treeListComponent.getTreeListInstance();
            let index: number = treeList.getRowIndexByKey(this.currentSelectedKey);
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
        } else if (this.currentSelectedKey) {
            let treeList: dxTreeList<OriginalTreeListDataInterface, string> = this.domain.treeListComponent.getTreeListInstance();
            let index: number = treeList.getRowIndexByKey(this.currentSelectedKey);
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

    canDeleteTransaction() {
        if (this.domain.recordEdited) {
            return false;
        } else if (this.domain.selectedRows.length == 0) {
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

    removeTransaction() {
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_SELECTED_ASSET_NUMBERS_FROM_LIST'), MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == MESSAGE_DIALOG_BOX.YES) {
                this.removeTransactionFromCheckOut();
            }
        });
    }

    removeTransactionFromCheckOut() {
        if (this.domain.screenName == 'OutByEmployee') {
            this.domain.employeeCheckedOutList = this.domain.employeeCheckedOutList.concat(this.domain.selectedRows);
            for (var i = 0; i < this.domain.employeeCheckedOutList.length; i++) {
                this.domain.employeeCheckedOutList[i].locationCode = this.domain.outByEmployeeInfo.locationCode;
            }
        }
        let toolList: string[] = this.domain.selectedRows.map(row => row.toolNum);
        this.domain.originalTreeListData = this.domain.originalTreeListData.filter(row => !toolList.includes(row.toolNum));
        this.domain.employeeCheckedOutList = this.domain.employeeCheckedOutList.filter(row => !toolList.includes(row.toolNum));
        this.domain.selectedRows = [];
        this.currentSelectedKey = null;
        this.generateTree();
    }

    openSaveCancelWarningModal(): void {
        if (this.name != 'checkOutTransaction') {
            this.showWarningMessage('SAVE_DATA_WARNING');
        }
    }

    showWarningMessage(message: string): Promise<string> {
        return this.messageDialogBoxService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
    }

    fieldReadOnly(): boolean {
        return objectIsEmpty(this.currentSelectedRecord);
    }

    convertStringToDateForListData(dateFields: string[]): void { /* TODO: use it for all the date fields */
        this.domain.originalTreeListData.forEach(row => {
            dateFields.forEach(field => {
                row[field] = row[field] ? dateToFrmtDateDetailedWithoutAmPm(new Date(row[field]), true) : null;
            });
        });
    }
}