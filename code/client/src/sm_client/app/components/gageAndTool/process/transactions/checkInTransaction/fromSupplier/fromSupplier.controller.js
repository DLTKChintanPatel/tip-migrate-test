// LINT_TAG 53FD9D346F6C3EB34C5193935EF642E0B7DB2483FD4728227C3F6925A94A682A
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
        this.originalTreeListData = this.gtInFromSupplierService.getMockData();
        // TODO: convert date string to date type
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
