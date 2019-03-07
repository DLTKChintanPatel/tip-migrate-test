// LINT_TAG 2DAA4B9628914358B777293E3DF565AA856EE55A1A6DD63D71995902DB8A0631
'use strict';
import CheckInTransactionController from '../checkInTransaction.controller';
import TreeListController from "../../../../../treeList/treeList.controller";
import {getTreeListInstance} from "../../../../../treeList/treeList.controller";
import {openStockRoomLocFindForm} from '../../../../../common/stockRoomLocFindForm/stockRoomLocFindForm.controller';
class TransferInController extends CheckInTransactionController {
    constructor(gtInTransferInService, dataService, $state, checkInTransactionDomain, $stateParams, $q, $scope, $timeout, checkInTransactionService, messageDialogBoxService) {
        super("TransferIn", checkInTransactionService, dataService, $state, checkInTransactionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.fromState = $stateParams.fromState;
        this.gtInTransferInService = gtInTransferInService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.treeListContainer = this.enums.GT_IN_TRANSFER_IN_TREE_LIST_CONTAINER;
        this.originalTreeListData = [];
        this.parentIdExpr = 'testStationNum';
        this.selectedRows = [];
        this.treeNodesByToolNum = {};
        this.childList = {};
        this.visited = {};
        this.domain.header = {
            ...this.domain.currentUserData
        };
        this.domain.requestingEmployee = {...this.domain.currentUserData};
        this.currentSelectedRecord = {};
        this.currentCustomerFindFormField = '';
        this.loadTreeList();
    }

    loadTreeList() {
        this.originalTreeListData = this.gtInTransferInService.getMockData();
        // TODO: convert date string to date type
        this.generateTree();
        this.treeListConfig = this.getTreeListConfig(this.gtInTransferInService.getTreeListColumns(this.vari[0]));
    }

    saveChanges() {
        let treeList = getTreeListInstance(this.treeListContainer);
        let gridRow = treeList.getNodeByKey(this.currentSelectedKey).data;
        gridRow.calDueDate = this.currentSelectedRecord.calDueDate;
        gridRow.location = this.currentSelectedRecord.location;
        super.cancelChanges();
    }

    openStockRoomLocFindForm() {
        this.showModal('stockRoomFamilyQuery');
        openStockRoomLocFindForm(this);
    }
    
    stockRoomLocFindFormGridClickOK(data) {
        this.currentSelectedRecord.location = data[0].location;
        this.valueChanged();
        this.hideModal('stockRoomFamilyQuery');
    }

}

export default TransferInController;
