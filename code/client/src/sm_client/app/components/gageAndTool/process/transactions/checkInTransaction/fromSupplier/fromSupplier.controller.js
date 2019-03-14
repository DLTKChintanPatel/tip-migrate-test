// LINT_TAG B4B0A53AFBABE042B69BA88541593C20F3B81C3BDD10D4A42D9E358B797C2A37
'use strict';
import CheckInTransactionController from '../checkInTransaction.controller';
import TreeListController from "../../../../../treeList/treeList.controller";
import {getTreeListInstance} from "../../../../../treeList/treeList.controller";
import {openStockRoomLocFindForm} from '../../../../../common/stockRoomLocFindForm/stockRoomLocFindForm.controller';
class FromSupplierController extends CheckInTransactionController {
    constructor(gtInFromSupplierService, dataService, $state, checkInTransactionDomain, $stateParams, $q, $scope, $timeout, checkInTransactionService, messageDialogBoxService) {
        super("FromSupplier", checkInTransactionService, dataService, $state, checkInTransactionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.fromState = $stateParams.fromState;
        this.gtInFromSupplierService = gtInFromSupplierService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.treeListContainer = this.enums.GT_IN_FROM_SUPPLIER_TREE_LIST_CONTAINER;
        this.domain.originalTreeListData = [];
        this.parentIdExpr = 'testStationNum';
        this.domain.selectedRows = [];
        this.treeNodesByToolNum = {};
        this.childList = {};
        this.visited = {};
        this.domain.statusList = ['OS'];
        this.domain.header = {
            ...this.domain.currentUserData
        };
        this.domain.requestingEmployee = {...this.domain.currentUserData};
        this.currentSelectedRecord = {};
        this.currentCustomerFindFormField = '';
        this.domain.screenName = "FromSupplier";
        this.loadTreeList();
    }

    loadTreeList() {
        this.convertStringToDateForListData(["shipperDate", "lastCalDate", "dueDate", "outDate", "supplierAuthDate", "calDueDate", "inDateCompleted"]);
        this.generateTree();
        this.treeListConfig = this.getTreeListConfig(this.gtInFromSupplierService.getTreeListColumns(this.vari[0]));
    }

    saveChanges() {
        let treeList = getTreeListInstance(this.treeListContainer);
        let gridRow = treeList.getNodeByKey(this.currentSelectedKey).data;
        gridRow.certificateNum = this.currentSelectedRecord.certificateNum;
        gridRow.calibrationCost = this.currentSelectedRecord.calibrationCost;
        gridRow.supplierAuthDoc = this.currentSelectedRecord.supplierAuthDoc;
        gridRow.contractAuthDate = this.currentSelectedRecord.contractAuthDate;
        gridRow.calDueDate = this.currentSelectedRecord.calDueDate;
        gridRow.inDateCompleted = this.currentSelectedRecord.inDateCompleted;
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

export default FromSupplierController;
