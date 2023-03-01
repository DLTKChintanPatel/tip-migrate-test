import lodash from "lodash";
import BaseComponentController from "src/sm_client/app/components/baseComponent.controller";
import { MessageDialogBoxAngularService } from "src/sm_client/app/components/messageDialogBoxAngular/messageDialogBoxAngular.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { CheckOutTransactionDomain, OriginalTreeListDataInterface } from "./checkOutTransaction.domain";
import { CheckOutTransactionService } from "./checkOutTransaction.service";

export class CheckOutTransactionCommonController extends BaseComponentController {
    currentSelectedRecord: any;
    messageDialogBoxService: MessageDialogBoxAngularService;
    toolNumbers: string[];
    treeNodesByToolNum: Map<string, OriginalTreeListDataInterface>;
    childList: Map<string, OriginalTreeListDataInterface[]>;
    parentIdExpr: string;
    currentSelectedKey: string;
    constructor(public name: string, public checkOutTransactionService: CheckOutTransactionService, public domain: CheckOutTransactionDomain, public tipSharedService: TipSharedService) {
        super(name, tipSharedService.dataService, tipSharedService.uiRouter, domain, tipSharedService);
        this.messageDialogBoxService = tipSharedService.messageDialogBoxAngularService;
    }

    onInit() {
        super.onInit();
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
            }
        });

        this.subscribeToEventQueueService(this.domain, 'GT_CANCEL_TRANSACTION_CHECK_OUT', () => {
            if (this.name != 'checkOutTransaction') {
                this.domain.originalTreeListData = [];
                this.currentSelectedRecord = {};
                this.loadTreeList();
            }
        });
    }

    showWarningMessage(message) {
        return this.messageDialogBoxService.show(this.getVariMessage(message), this.enums.MESSAGE_DIALOG_BOX.OK);
    }

    sanitizeSelectedList(nodeList) {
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
        this.treeNodesByToolNum = new Map<string, OriginalTreeListDataInterface>();
        this.childList = new Map<string, OriginalTreeListDataInterface[]>();
        this.domain.originalTreeListData.forEach(row => {
            row.parentIdExpr = this.toolNumbers.includes(row[this.parentIdExpr]) ? row[this.parentIdExpr] : null;
            this.treeNodesByToolNum[row.toolNum] = row;
            this.childList[row.toolNum] = [];
        });

        this.domain.originalTreeListData.forEach(row => {
            if (row.parentIdExpr) {
                this.childList[row.parentIdExpr].push(row);
            }
        });
    }

    valueChanged() {
        this.domain.recordEdited = true;
    }

    cancelChanges() {
        this.domain.recordEdited = false;
        let treeList =  this.domain.treeListComponent.getTreeListInstance();
        this.currentSelectedRecord = lodash.cloneDeep(treeList.getNodeByKey(this.currentSelectedKey).data);
    }

    loadTreeList() {
        /* TODO: place holder function */
    }
}