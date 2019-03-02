// LINT_TAG 2C872886221A0BB3962DB1F88C82766A7F1A6805F0004F5200F10948C46A9E1B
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
        gridRow.owningOrganization = this.currentSelectedRecord.owningOrganization;
        gridRow.owningContract = this.currentSelectedRecord.owningContract;
        gridRow.programCode = this.currentSelectedRecord.programCode;
        gridRow.receivingDocument = this.currentSelectedRecord.receivingDocument;
        gridRow.contractAuthDoc = this.currentSelectedRecord.contractAuthDoc;
        gridRow.location = this.currentSelectedRecord.location;
        gridRow.contractAuthDate = this.currentSelectedRecord.contractAuthDate;
        gridRow.contractPostDate = this.currentSelectedRecord.contractPostDate;
        gridRow.calDueDate = this.currentSelectedRecord.calDueDate;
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
