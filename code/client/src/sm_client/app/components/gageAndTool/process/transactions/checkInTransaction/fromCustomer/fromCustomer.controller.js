// LINT_TAG C4B6C73817C019E759EA17B1D139EF8751AC8C2213DA6D440CF5E25101974400
'use strict';
import CheckInTransactionController from '../checkInTransaction.controller'
import TreeListController from "../../../../../treeList/treeList.controller";
import {getTreeListInstance} from "../../../../../treeList/treeList.controller";
class FromCustomerController extends CheckInTransactionController {
    constructor(gtInFromCustomerService, dataService, $state, checkInTransactionDomain, $stateParams, $q, $scope, $timeout, checkInTransactionService, messageDialogBoxService) {
        super("fromCustomer", checkInTransactionService, dataService, $state, checkInTransactionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.fromState = $stateParams.fromState;
        this.gtInFromCustomerService = gtInFromCustomerService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.treeListContainer = this.enums.GT_IN_FROM_CUSTOMER_TREE_LIST_CONTAINER;
        this.originalTreeListData = [];
        this.parentIdExpr = 'testStationNum';
        this.selectedRows = [];
        this.treeNodesByToolNum = {};
        this.childList = {};
        this.visited = {};
        this.loadTreeList();
    }

    generateTree() {
        this.toolNumbers = this.originalTreeListData.map(row => row.toolNum);
        this.treeNodesByToolNum = {};
        this.childList = {};
        this.originalTreeListData.forEach(row => {
            row.parentIdExpr = this.toolNumbers.includes(row.testStationNum) ? row.testStationNum : null;
            this.treeNodesByToolNum[row.toolNum] = row;
            this.childList[row.toolNum] = [];
        });
        
        this.originalTreeListData.forEach(row => {
            if (!!row.parentIdExpr) {
                this.childList[row.parentIdExpr].push(row);
            }
        });
    }
    
    loadTreeList() {
        this.originalTreeListData = this.gtInFromCustomerService.getMockData();
        this.generateTree();
        this.treeListConfig = this.getTreeListConfig();
    }

    getTreeListConfig() {
        let treeListConfig = new TreeListController().getGridDefaultConfig();
        treeListConfig.keyExpr = 'toolNum';
        treeListConfig.columns = this.gtInFromCustomerService.getTreeListColumns(this.vari[0]);
        treeListConfig.parentIdExpr = 'parentIdExpr';
        treeListConfig.selection = {
            mode: 'multiple',
            allowSelectAll: false,
            selectAllMode: 'allPages',
            showCheckBoxesMode: 'none'
        };
        treeListConfig.onSelectionChanged = (event) => {
            let selectedRowKeys = event.selectedRowKeys;
            let selectedRows = [];
            this.clearVisitedList();
            selectedRowKeys.forEach(node => {
                this.selectRowsRecursively(node, selectedRows);
            });
            this.selectedRows = this.sanitizeSelectedList(selectedRows);
            this.clearVisitedList();
            if(selectedRowKeys.length != this.selectedRows.length) {
                this.selectTreeListRows(this.selectedRows);
            }
        };
        treeListConfig.onRowPrepared = (e) => {
            e.rowElement.css({
                height: 5
            });
        };
        treeListConfig.onRowClick = (row) => {
            this.currentSelectedKey = row.data.toolNum;
        };
        return treeListConfig;
    }

    selectTreeListRows(list) {
        let treeList = getTreeListInstance(this.treeListContainer);
        treeList.selectRows(list.map(row => row.toolNum), false);
    }

    clearVisitedList() {
        this.visited = {};
    }

    selectRowsRecursively(node, list) {
        if(!this.visited[node]) {
            this.visited[node]= true;
            list.push(this.treeNodesByToolNum[node]);
            this.childList[node].forEach(child => {
                this.selectRowsRecursively(child.toolNum, list);
            });
        }
    }

    sanitizeSelectedList(nodeList) {
        let visited = {};
        let selectedList = [];
        nodeList.forEach(node => {
            if(!visited[node.toolNum]) {
                selectedList.push(node);
                visited[node.toolNum] = true;
            }
        });
        return selectedList;
    }

    navigateGrid(index) {
        let treeList = getTreeListInstance(this.treeListContainer);
        treeList.selectRowsByIndexes(index);
        this.currentSelectedKey = treeList.getKeyByRowIndex(index);
    }

    firstRecord() {
        this.navigateGrid(0);
    }

    lastRecord() {
        let treeList = getTreeListInstance(this.treeListContainer);
        let index = treeList.totalCount() - 1;
        this.navigateGrid(index);
    }

    nextRecord() {
        let treeList = getTreeListInstance(this.treeListContainer);
        let index = treeList.getRowIndexByKey(this.currentSelectedKey) + 1;
        this.navigateGrid(index);
    }

    prevRecord() {
        let treeList = getTreeListInstance(this.treeListContainer);
        let index = treeList.getRowIndexByKey(this.currentSelectedKey) - 1;
        this.navigateGrid(index);
    }

    allowNext() {
        if (this.currentSelectedKey) {
            let treeList = getTreeListInstance(this.treeListContainer);
            let index = treeList.getRowIndexByKey(this.currentSelectedKey);
            if (index == -1) {
                return false;
            } else if (treeList.totalCount() == (index + 1)) {
                return false;
            } else {
                return true;
            }
        } else {
            return false;
        }
    }

    allowPrev() {
        if (this.currentSelectedKey) {
            let treeList = getTreeListInstance(this.treeListContainer);
            let index = treeList.getRowIndexByKey(this.currentSelectedKey);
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

    canDeleteTransaction(){
        if (this.selectedRows.length == 0){
            return false;
        } else if (this.canCheckInPartialTransaction()) {
            return true;
        } else {
            let toolList = this.selectedRows.map(row => row.toolNum);
            let flag = true;
            this.selectedRows.forEach(row => {
                if(!!row.parentIdExpr) {
                    flag = flag & toolList.includes(row.parentIdExpr);
                }
            });
            return flag;
        }
    }

    canCheckInPartialTransaction() {
        return false;
    }

    removeTransaction() {
        let toolList = this.selectedRows.map(row => row.toolNum);
        this.originalTreeListData = this.originalTreeListData.filter(row => !toolList.includes(row.toolNum));
        this.selectedRows = [];
        this.currentSelectedKey = null;
        this.generateTree();
    }

}

export default FromCustomerController;
