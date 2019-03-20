// LINT_TAG 28FCD99B3BC169695667963FCA456FF38F0BB6405BFEFCD92886B271B86DE787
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
        this.domain.treeListContainer = this.enums.GT_IN_TRANSFER_IN_TREE_LIST_CONTAINER;
        this.domain.originalTreeListData = [];
        this.parentIdExpr = 'testStationNum';
        this.domain.selectedRows = [];
        this.treeNodesByToolNum = {};
        this.childList = {};
        this.visited = {};
        this.domain.header = {
            ...this.domain.currentUserData
        };
        this.domain.statusList = ['TO'];
        this.domain.requestingEmployee = {...this.domain.currentUserData};
        this.currentSelectedRecord = {};
        this.currentCustomerFindFormField = '';
        this.domain.screenName = "TransferIn";
        this.loadTreeList();
    }

    loadTreeList() {
        this.convertStringToDateForListData(["calDueDate", "statusCodeDate", "recalcCalStatusDate", "outDate"]);
        this.generateTree();
        this.treeListConfig = this.getTreeListConfig(this.gtInTransferInService.getTreeListColumns(this.vari[0]));
    }

    saveChanges() {
        let treeList = getTreeListInstance(this.domain.treeListContainer);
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
