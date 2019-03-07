// LINT_TAG 4019B36739B176A8B91DCF1531F14C0490B81E307475BF969B2F81914880CD57
'use strict';
import CheckInTransactionController from '../checkInTransaction.controller';
import TreeListController from "../../../../../treeList/treeList.controller";
import {getTreeListInstance} from "../../../../../treeList/treeList.controller";
import {openCustomerFindForm} from '../../../../../common/customerFindForm/customerFindForm.controller';
import {openContractFindForm} from '../../../../../common/contractFindForm/contractFindForm.controller';
import {openStockRoomLocFindForm} from '../../../../../common/stockRoomLocFindForm/stockRoomLocFindForm.controller';
class FromCustomerController extends CheckInTransactionController {
    constructor(gtInFromCustomerService, dataService, $state, checkInTransactionDomain, $stateParams, $q, $scope, $timeout, checkInTransactionService, messageDialogBoxService) {
        super("FromCustomer", checkInTransactionService, dataService, $state, checkInTransactionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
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
        this.domain.header = {
            ...this.domain.currentUserData
        };
        this.domain.requestingEmployee = {...this.domain.currentUserData};
        this.currentSelectedRecord = {};
        this.currentCustomerFindFormField = '';
        this.loadTreeList();
    }

    loadTreeList() {
        this.originalTreeListData = this.gtInFromCustomerService.getMockData();
        // TODO: convert date string to date type
        this.generateTree();
        this.treeListConfig = this.getTreeListConfig(this.gtInFromCustomerService.getTreeListColumns(this.vari[0]));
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


    openCustomerFindForm() {
        this.showModal('customerQuery');
        openCustomerFindForm(this);
    }
    
    customerFindFormGridClickOK(data) {
        this.currentSelectedRecord.owningOrganization = data[0].customer;
        this.currentSelectedRecord.customerName = data[0].customerName;
        this.valueChanged();
        this.hideModal('customerQuery');
    }

    openContractFindForm() {
        this.showModal('contractQuery');
        openContractFindForm(this);
    }
    
    contractFindFormGridClickOK(data) {
        this.currentSelectedRecord.owningContract = data[0].contract;
        this.valueChanged();
        this.hideModal('contractQuery');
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

export default FromCustomerController;
