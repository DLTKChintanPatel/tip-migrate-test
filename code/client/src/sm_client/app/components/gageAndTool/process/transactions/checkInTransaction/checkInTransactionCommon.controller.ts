import { Injectable, ViewChild } from "@angular/core";
import angular from "angular";
import { DxHtmlEditorComponent } from "devextreme-angular";
import dxTreeList from "devextreme/ui/tree_list";
import lodash from "lodash";
import { GtType } from "src/sm_client/app/common/dataservice/domain/gtType.model";
import { GtPreventMaintenanceRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtPreventMaintenanceRequestDTO.model";
import { MemoRequestDTO } from "src/sm_client/app/common/dataservice/dto/memoRequestDTO.model";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller"
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import { MessageDialogBoxAngularService } from "src/sm_client/app/components/messageDialogBoxAngular/messageDialogBoxAngular.service";
import { TipAttachmentBarComponent, TipAttachmentSettings } from "src/sm_client/app/components/tipBasicComponents/tip-attachment-bar/tip-attachment-bar.component";
import { TipTreeListComponent } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component";
import { TipTreeListColumn, TipTreeListConfig } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service"
import { getDefaultHtmlEditorConfig, setHtmlConfigToComponent } from "src/sm_client/app/utils/dxUtils/dxHtmlUtils";
import { showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { objectIsEmpty } from "src/sm_client/app/utils/objectUtils";
import { openMaintenanceDetails } from "../../../common/maintenanceDetails/maintenanceDetails.controller";
import { CheckInTransactionDomain } from "./checkInTransaction.domain"
import { CheckInTransactionService } from "./checkInTransaction.service";

@Injectable({
    providedIn: 'root',
})
export class CheckInTransactionCommonController extends BaseComponentController {
    messageDialogBoxAngularService: MessageDialogBoxAngularService;
    toolNumbers: string[];
    @ViewChild(TipTreeListComponent) treeListComponent: TipTreeListComponent;
    constructor(name: string, public checkInTransactionService: CheckInTransactionService, public domain: CheckInTransactionDomain, public tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.messageDialogBoxAngularService = this.tipSharedService.messageDialogBoxAngularService;
    }
    onInit(): void {
        this.domain.onBusinessUnitUpdated(this.userData);
        this.domain.selectAll = false;
        // this.domain.treeListComponent = this.treeListComponent;
        super.onInit();

        this.subscribeToEventQueueService(this.domain, 'GT_TRANSACTION_DATA_FETCHED', () =>{
            if (this.name != 'checkInTransaction') {
                this.domain.selectAll = true;
                this.domain.transactionTreeData = this.domain.transactionTreeData.map(item => {
                    item.maintenanceDetailsNeeded = item.usesCount && item.usesCount > 0 && this.domain.gtSetup.calculateToolUsage != 'I';
                    item.maintenanceDetailsUpdated = false;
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
        return this.messageDialogBoxAngularService.show(this.getVariMessage(message), MESSAGE_DIALOG_BOX.OK);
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
        this.domain.treeNodesByToolNum = new Map<string, GtType>();
        this.domain.childList = new Map<string, any[]>();
        this.domain.originalTreeListData.forEach(row => {
            row.parentIdExpr = this.toolNumbers.includes(row[this.domain.parentIdExpr]) ? row[this.domain.parentIdExpr] : null;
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
        return !this.objectIsEmpty(this.domain.gtPwAdmin) && this.domain.gtPwAdmin.allowSubToolDeletion == 'T';
    }

    checkSameSelectedRows(gridSelectedRows) {
        return lodash.isEqual(gridSelectedRows.sort(), this.domain.selectedRows.map(row => row.toolNum).sort());
    }

    selectTreeListRows(list: GtType[]) {
        let treeList: dxTreeList<string, boolean> = this.domain.treeListComponent.getTreeListInstance();
        treeList.selectRows(list.map(row => row.toolNum), false);
    }

    clearVisitedList() {
        this.domain.visited = new Map<string, boolean>();
    }

    selectRowsRecursively(node: any, list: GtType[]) {
        if (!this.domain.visited[node]) {
            this.domain.visited[node] = true;
            list.push(this.domain.treeNodesByToolNum[node]);
            this.domain.childList[node].forEach(child => {
                this.selectRowsRecursively(child.toolNum, list);
            });
        }
    }

    sanitizeSelectedList(nodeList: GtType[]): GtType[] {
        let visited: Map<string, boolean> = new Map<string, boolean>(); // TODO: check if this variable needs to be declared or not. update: no need, already declared in domain.
        let selectedList: GtType[] = [];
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

    getTreeListConfig(columns: Array<TipTreeListColumn>): TipTreeListConfig<any>/* TODO: type check */ {
        let treeListConfig: TipTreeListConfig<any>/* TODO: type check */ = TipTreeListComponent.getTreeListDefaultConfig();
        treeListConfig.keyExpr = 'toolNum';
        treeListConfig.columns = columns;
        treeListConfig.parentIdExpr = 'parentIdExpr';
        treeListConfig.selection = {
            "mode":               'multiple',
            // "allowSelectAll":     false,
            // "selectAllMode":      'allPages',
            // "showCheckBoxesMode": 'none'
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
            let selectedRows: GtType[] = [];
            if (this.canCheckInPartialTransaction() && (lodash.size(event.currentSelectedRowKeys) == 0)) {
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
            selectedRowKeys.forEach((node) => {
                this.selectRowsRecursively(node, selectedRows);
            });
            this.domain.selectedRows = this.sanitizeSelectedList(selectedRows);
            this.clearVisitedList();
            if (selectedRowKeys.length != this.domain.selectedRows.length) {
                this.selectTreeListRows(this.domain.selectedRows);
            }
            if (lodash.size(selectedRowKeys) > 0) {
                this.domain.currentSelectedKey = selectedRowKeys[0];
                this.domain.currentSelectedRecord = lodash.cloneDeep(this.domain.treeNodesByToolNum[selectedRowKeys[0]]); // TODO: object inside of cloneDeep function has changed because it was not working properly before (becomes undefined)
            }
            if (event.currentDeselectedRowKeys.length == 0 && event.selectedRowsData.length > 0) {
                this.loadCheckOutComment(event.selectedRowsData[0]);
            }
        };
        treeListConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && !this.domain.recordEdited) {
                this.domain.currentSelectedKey = e.data.toolNum;
                this.domain.currentSelectedRecord = lodash.cloneDeep(e.data);
                this.selectTreeListRows([e.data]);
                // this.parentScope.scope.vm.domain.commentsOutMemoText = "";
                this.domain.commentsOutMemoText = "";
                if (this.domain.currentSelectedRecord && this.domain.currentSelectedRecord.outMtsn) {
                    this.loadCheckOutComment(this.domain.currentSelectedRecord);
                }
            }
        };
        return treeListConfig;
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
                    this.messageDialogBoxAngularService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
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
            } else if (/* treeList.columnCount() */ lodash.size(this.domain.originalTreeListData) == (index + 1)) { // TODO: check if columnCount() is alternative of totalCount()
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
        let index: number = /* treeList.columnCount() */ lodash.size(this.domain.originalTreeListData) - 1; // TODO: check if columnCount() is alternative of totalCount()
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
        this.messageDialogBoxAngularService.show(this.getVariMessage('DELETE_SELECTED_ASSET_NUMBERS_FROM_LIST'), MESSAGE_DIALOG_BOX.YESNO).then(res => {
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
        // this.$scope.$broadcast('CLEAR_IN_FROM_SUPPLIER_ITEM_SPECIFIC_DATA');
        this.domain.dispatchEvent('CLEAR_IN_FROM_SUPPLIER_ITEM_SPECIFIC_DATA');
        // this.domain.header = {};
    }

    allowMaintenanceDetails(): boolean {
        return !lodash.isNull(this.domain.currentSelectedRecord) && !lodash.isUndefined(this.domain.currentSelectedRecord) && !lodash.isNull(this.domain.currentSelectedRecord.toolNum) && !lodash.isUndefined(this.domain.currentSelectedRecord.toolNum) && !lodash.isUndefined(this.domain.currentSelectedRecord.intervalCount) && !lodash.isNull(this.domain.currentSelectedRecord.intervalCount);
    }

    maintenanceDetails(): void {
        let params: GtPreventMaintenanceRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "toolNum":      this.domain.currentSelectedRecord.toolNum
        };
        this.checkInTransactionService.getgtMasterPreventiveMaintenance(params).subscribe(data => {
            if (data.message) {
                this.messageDialogBoxAngularService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.preventDefaultGridData = data.gtPreventMaintenanceList.filter(item => item.pmType == 'Interval');
                if (this.domain.preventDefaultGridData.length == 1) {
                    openMaintenanceDetails(this, this.domain.preventDefaultGridData[0]); // TODO: this function is from a js controller. not migrated yet.
                } else {
                    showModal('preventDefaultModal');
                }
            }
        });
    }

    openSaveCancelWarningModal(): void {
        if (this.name != 'checkInTransaction') {
            this.showWarningMessage('SAVE_DATA_WARNING');
        }
    }

    fieldReadOnly(): boolean {
        return /* this.domain.currentSelectedKey == null ||  */objectIsEmpty(this.domain.currentSelectedKey);
    }
}