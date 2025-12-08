import { Injectable, ViewChild } from "@angular/core";
import dxTreeList from "devextreme/ui/tree_list";
import * as lodash from 'lodash';
import { GtTransUseInfoObj } from "src/sm_client/app/common/dataservice/domain/gtTransUseInfoObj.model";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { MESSAGE_DIALOG_BOX } from "src/sm_client/app/components/common/enums-angular";
import MessageDialogBoxService from "src/sm_client/app/components/messageDialogBox/messageDialogBox.service";
import { TipTreeListComponent } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.component";
import { TipTreeListColumn, TipTreeListConfig } from "src/sm_client/app/components/tipBasicComponents/tip-tree-list/tip-tree-list.types";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { Router } from '@angular/router';import { dateToFrmtDate, dateToFrmtDateDetailed, dateToFrmtDateDetailedWithoutAmPm } from "src/sm_client/app/utils/dateUtils";
import { PartNumberInfoRequestDTO } from "src/sm_client/app/common/dataservice/dto/partNumberInfoRequestDTO.model";
import { CheckOutTransactionDomain } from "./checkOutTransaction.domain";
import { CheckOutTransactionService } from "./checkOutTransaction.service";
import { DateOfExpectedReturnForGtCheckOutRequestDTO } from "src/sm_client/app/common/dataservice/dto/dateOfExpectedReturnForGtCheckOutRequestDTO.model";
import { firstValueFrom } from "src/sm_client/app/utils/observableUtils";

@Injectable({
    providedIn: 'root',
})
export class CheckOutTransactionCommonController extends BaseComponentController {
    currentSelectedRecord: GtTransUseInfoObj;
    messageDialogBoxService: MessageDialogBoxService;
    toolNumbers: string[];
    treeNodesByToolNum: Map<string, GtTransUseInfoObj>;
    childList: Map<string, GtTransUseInfoObj[]>;
    parentIdExpr: string;
    currentSelectedKey: string;
    treeListConfig: TipTreeListConfig<GtTransUseInfoObj>;
    currentCustomerFindFormField: string;
    partNumberList: string[];
    partNumberInfoList: any[];

    constructor(public name: string, public checkOutTransactionService: CheckOutTransactionService, public domain: CheckOutTransactionDomain, public tipSharedService: TipSharedService, router: Router) {
        super(name, tipSharedService.angularDataService, tipSharedService.navigationService, domain, tipSharedService, router);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxService;
    }

    onInit() {
        super.onInit();
        this.domain.selectAll = false;
        this.toolNumbers = [];
        this.partNumberList = [];
        this.partNumberInfoList = [];
        this.treeNodesByToolNum = new Map<string, GtTransUseInfoObj>();
        this.childList = new Map<string, GtTransUseInfoObj[]>();
        this.subscribeToEventQueueService(this.domain, 'GT_TRANSACTION_DATA_FETCHED', () => {
            if (this.name != 'checkOutTransaction') {
                this.domain.selectAll = true;
                this.domain.originalTreeListData = this.domain.originalTreeListData.concat(this.domain.transactionTreeData);
                let size: number = lodash.size(this.domain.originalTreeListData);
                this.domain.originalTreeListData = this.sanitizeSelectedList(this.domain.originalTreeListData);
                if (size > this.domain.originalTreeListData.length) {
                    this.showWarningMessage('A_DUPLICATE_ASSET_NUMBER_ALREADY_EXISTS_IN_THE_TRANSACTION_LISTING');
                }
                this.generateTree();
                this.populatePartDescription();
            }
        });

        this.subscribeToEventQueueService(this.domain, 'GT_CANCEL_TRANSACTION_CHECK_OUT', () => {
            if (this.name != 'checkOutTransaction') {
                this.domain.originalTreeListData = [];
                this.currentSelectedRecord = {};
                this.currentSelectedKey = null;
                this.generateTree();
            }
        });
    }

    sanitizeSelectedList(nodeList: GtTransUseInfoObj[]): GtTransUseInfoObj[] {
        let visited: Map<string, boolean> = new Map<string, boolean>();
        let selectedList: GtTransUseInfoObj[] = [];
        nodeList.forEach(node => {
            if (!visited[node.toolNum]) {
                selectedList.push(node);
                visited[node.toolNum] = true;
            }
        });
        return selectedList;
    }

    // common tree list functions

    generateTree(): void {
        this.toolNumbers = this.domain.originalTreeListData.map(row => row.toolNum);
        this.domain.treeNodesByToolNum = new Map<string, GtTransUseInfoObj>();
        this.domain.childList = new Map<string, GtTransUseInfoObj[]>();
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

    populatePartDescription() {
        this.partNumberList = [];
        this.domain.originalTreeListData.forEach(row => {
            if (row.partNumber && !row.partDesc){
                this.partNumberList.push(row.partNumber);
            }
        });

        if (this.partNumberList.length > 0) {
            let params : PartNumberInfoRequestDTO = {
                "partNumberList": this.partNumberList,
                "businessUnit":   this.userData.businessUnit
            };
            this.checkOutTransactionService.getPartNumberInfoList(params).subscribe(data => {
                if (data.message) {
                    this.tipSharedService.messageDialogBoxService.show(this.getVariMessage(data.message), MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.partNumberInfoList = lodash.clone(data.gItemMasterList);
                    this.domain.originalTreeListData.forEach(row => {
                        if (row.partNumber && !row.partDesc){
                            let itemMaster = this.partNumberInfoList.find(item => {
                                if (item.partNumber === row.partNumber) {
                                    return item;
                                }
                            });
                            if (itemMaster) {
                                row.partDesc = itemMaster.partDesc;
                            }
                        }
                        if (row.parentIdExpr) {
                            this.domain.childList[row.parentIdExpr].push(row);
                        }
                    });
                }
            });
        
        }
    }

    valueChanged(): void {
        this.domain.recordEdited = true;
    }

    canCheckInPartialTransaction(): boolean {
        return !lodash.isEmpty(this.domain.gtPwAdmin) && this.domain.gtPwAdmin.allowSubToolDeletion == 'T';
    }

    checkSameSelectedRows(gridSelectedRows: string[]): boolean {
        return lodash.isEqual(gridSelectedRows.sort(), this.domain.selectedRows.map(row => row.toolNum).sort());
    }

    selectTreeListRows(list: GtTransUseInfoObj[]): void {
        let treeList: dxTreeList = this.domain.treeListComponent.getTreeListInstance();
        treeList.selectRows(list.map(row => row.toolNum), false);
    }

    clearVisitedList(): void {
        this.domain.visited = new Map<string, boolean>();
    }

    selectRowsRecursively(node: string, list: GtTransUseInfoObj[]): void {
        if (!this.domain.visited[node]) {
            this.domain.visited[node] = true;
            list.push(this.domain.treeNodesByToolNum[node]);
            this.domain.childList[node].forEach(child => {
                this.selectRowsRecursively(child.toolNum, list);
            });
        }
    }

    getTreeListConfig(columns: Array<TipTreeListColumn>): TipTreeListConfig<GtTransUseInfoObj> {
        let treeListConfig: TipTreeListConfig<GtTransUseInfoObj> = TipTreeListComponent.getTreeListDefaultConfig();
        treeListConfig.keyExpr = 'toolNum';
        treeListConfig.columns = columns;
        treeListConfig.parentIdExpr = 'parentIdExpr';
        treeListConfig.scrolling = {
            "mode": "virtual",
            "showScrollbar":   "always",
            "useNative":       false,
            "scrollByContent": true,
            "scrollByThumb":   true
        };
        treeListConfig.selection = {
            "mode": 'multiple',
        };
        let superContentReady = treeListConfig.onContentReady;
        treeListConfig.onContentReady = (e) => {
            superContentReady(e);
            if (this.domain.selectAll) {
                this.domain.selectAll = false;
                let treeList: dxTreeList<GtTransUseInfoObj, string> = this.domain.treeListComponent.getTreeListInstance();
                treeList.selectAll();
            }
            if(this.domain.checkOutCanceled) {
                this.domain.checkOutCanceled = false;
                this.removeTransactionFromCheckOut();
            }
            if (this.domain.originalTreeListData && this.domain.originalTreeListData.length > 0 && !this.currentSelectedKey) {
                this.navigateGrid(0);
            }
        };
        treeListConfig.onSelectionChanged = (event) => {
            let selectedRowKeys: string[] = event.selectedRowKeys;
            console.log("event=", event);
            let selectedRows: GtTransUseInfoObj[] = [];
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
        treeListConfig.stateStoring = this.domain.treeHelper.initGridStateStoring();
        treeListConfig.toolbar = this.domain.treeHelper.getToolBarConfig(treeListConfig.columns);
        
        return treeListConfig;
    }

    navigateGrid(index: number): void {
        let treeList: dxTreeList = this.domain.treeListComponent.getTreeListInstance();
        treeList.selectRowsByIndexes([index]);
        this.currentSelectedKey = treeList.getKeyByRowIndex(index);
        this.currentSelectedRecord = lodash.cloneDeep(treeList.getNodeByKey(this.currentSelectedKey).data);
    }

    firstRecord(): void {
        this.navigateGrid(0);
    }

    lastRecord(): void {
        let treeList: dxTreeList<GtTransUseInfoObj, string> = this.domain.treeListComponent.getTreeListInstance();
        let index: number = lodash.size(this.domain.originalTreeListData) - 1;
        this.navigateGrid(index);
    }

    nextRecord(): void {
        let treeList: dxTreeList<GtTransUseInfoObj, string> = this.domain.treeListComponent.getTreeListInstance();
        let index: number = treeList.getRowIndexByKey(this.currentSelectedKey) + 1;
        this.navigateGrid(index);
    }

    prevRecord(): void {
        let treeList: dxTreeList<GtTransUseInfoObj, string> = this.domain.treeListComponent.getTreeListInstance();
        let index: number = treeList.getRowIndexByKey(this.currentSelectedKey) - 1;
        this.navigateGrid(index);
    }

    allowSaveOrCancel(): boolean {
        return this.domain.recordEdited;
    }

    allowNext(): boolean {
        if (this.domain.recordEdited) {
            return false;
        } else if (this.currentSelectedKey) {
            let treeList: dxTreeList<GtTransUseInfoObj, string> = this.domain.treeListComponent.getTreeListInstance();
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
            let treeList: dxTreeList<GtTransUseInfoObj, string> = this.domain.treeListComponent.getTreeListInstance();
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

    canDeleteTransaction(): boolean {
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
                    flag = flag && toolList.includes(row.parentIdExpr as string);
                }
            });
            return flag;
        }
    }

    removeTransaction(): void {
        this.messageDialogBoxService.show(this.getVariMessage('DELETE_SELECTED_ASSET_NUMBERS_FROM_LIST'), MESSAGE_DIALOG_BOX.YESNO).then(res => {
            if (res == MESSAGE_DIALOG_BOX.YES) {
                this.removeTransactionFromCheckOut();
            }
        });
    }

    removeTransactionFromCheckOut(): void {
        if (this.domain.screenName == 'OutByEmployee') {
            this.domain.employeeCheckedOutList = this.domain.employeeCheckedOutList.concat(this.domain.selectedRows);
            for (let i = 0; i < this.domain.employeeCheckedOutList.length; i++) {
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
        return lodash.isEmpty(this.currentSelectedRecord);
    }

    convertStringToDateForListData(dateFields: string[]): void {
        this.domain.originalTreeListData.forEach(row => {
            dateFields.forEach(field => {
                row[field] = row[field] ? dateToFrmtDateDetailedWithoutAmPm(new Date(row[field]), true) : null;
            });
        });
    }

    async resetDatesAndScreenData (commentEditable: boolean = false): Promise<void> {
        await Promise.all([
            this.getCurrentDBTime(),
            this.getDateOfExpectedReturn()
        ]);
        this.resetScreenData(commentEditable);
    }

    async getCurrentDBTime (): Promise<void> {
        const data = await firstValueFrom(this.checkOutTransactionService.getCurrentDBTime());
        if (data.message) {
            this.domain.transactionDate = new Date();
        } else {
            this.domain.transactionDate = new Date(data.currentDate);
        }
    }

    async getDateOfExpectedReturn(): Promise<void> {
        let params: DateOfExpectedReturnForGtCheckOutRequestDTO = {
            "businessUnit": this.userData.businessUnit,
            "gtType":       this.userData.gtData.gtype
        };
        const data = await firstValueFrom(this.checkOutTransactionService.getDateOfExpectedReturnForCheckOut(params));
        this.domain.dateOfExpectedReturn = data.dateOfExpectedReturn ? new Date(data.dateOfExpectedReturn) : null;
    }

    resetScreenData(commentEditable: boolean = false): void {
        this.domain.byEmpCommentEditable = commentEditable;
        this.domain.bySuppCommentEditable = commentEditable;
        this.domain.byCustCommentEditable = commentEditable;
        this.domain.byTransCommentEditable = commentEditable;

        this.domain.outByEmployeeInfo = {};
        this.domain.outByEmployeeInfo.dateTaken = dateToFrmtDateDetailed(this.domain.transactionDate);
        this.domain.outByEmployeeInfo.commentsText = "";
        this.domain.outByEmployeeInfo.dateOfExpectedReturn = this.domain.dateOfExpectedReturn ? dateToFrmtDateDetailed(this.domain.dateOfExpectedReturn) : null;

        this.domain.outToSupplierInfo = {};
        this.domain.outToSupplierInfo.dateSent = dateToFrmtDateDetailed(this.domain.transactionDate);
        this.domain.outToSupplierInfo.commentsText = "";
        this.domain.outToSupplierInfo.dateOfExpectedReturn = this.domain.dateOfExpectedReturn ? dateToFrmtDateDetailed(this.domain.dateOfExpectedReturn) : null;
        this.domain.outToSupplierInfo.poReleaseNum = 0;
        this.domain.supplierName = null;

        this.domain.outToCustomerInfo = {};
        this.domain.outToCustomerInfo.dateSent = dateToFrmtDateDetailed(this.domain.transactionDate);
        this.domain.outToCustomerInfo.dateOfShipperDocument = dateToFrmtDate(this.domain.transactionDate);
        this.domain.outToCustomerInfo.commentsText = "";
        this.domain.outToCustomerInfo.dateOfExpectedReturn = this.domain.dateOfExpectedReturn ? dateToFrmtDateDetailed(this.domain.dateOfExpectedReturn) : null;
        this.domain.outToCustomerInfo.sendNotifToProgram = (this.domain.gtSetup && this.domain.gtSetup.sendProgramNotification == 'T') ? true : false;

        this.domain.outToTransferInfo = {};
        this.domain.outToTransferInfo.commentsText = "";
        this.domain.outToTransferInfo.dateTransferOut = dateToFrmtDate(this.domain.transactionDate);
        this.domain.dispatchEvent("GT_SCREEN_RESET");
    }
}
