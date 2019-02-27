// LINT_TAG C02F247364DFF62EF6E7C47128FFDF3D08924098C8FCBA750F0AA523B92DA035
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
        this.currentSelectedRecord = {};
        this.currentCustomerFindFormField = '';
        this.loadTreeList();
    }

    loadTreeList() {
        this.originalTreeListData = this.gtInFromCustomerService.getMockData();
        // TODO: convert date string to date type
        this.generateTree();
        this.treeListConfig = this.getTreeListConfig();
    }

    openCustomerFindForm() {
        this.showModal('customerQuery');
        openCustomerFindForm(this);
    }
    
    customerFindFormGridClickOK(data) {
        this.currentSelectedRecord.owningOrganization = data[0].customer;
        this.currentSelectedRecord.customerName = data[0].customerName;
        this.hideModal('customerQuery');
    }

    openContractFindForm() {
        this.showModal('contractQuery');
        openContractFindForm(this);
    }
    
    contractFindFormGridClickOK(data) {
        this.currentSelectedRecord.owningContract = data[0].contract;
        this.hideModal('contractQuery');
    }

    openStockRoomLocFindForm() {
        this.showModal('stockRoomFamilyQuery');
        openStockRoomLocFindForm(this);
    }
    
    stockRoomLocFindFormGridClickOK(data) {
        this.currentSelectedRecord.location = data[0].location;
        this.hideModal('stockRoomFamilyQuery');
    }

}

export default FromCustomerController;
