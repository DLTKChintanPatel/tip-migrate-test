// LINT_TAG 54EFF8D19897522518F481C1FE3DA6808E711C1E98B2483BE8228AD4E670B416
'use strict';
import CheckInTransactionController from '../checkInTransaction.controller';
import { getTreeListInstance } from "../../../../../treeList/treeList.controller";
import { openFactoryFindForm } from '../../../../../common/factoryFindForm/factoryFindForm.controller';
import { openStockRoomLocFindForm } from '../../../../../common/stockRoomLocFindForm/stockRoomLocFindForm.controller';
class ByEmployeeController extends CheckInTransactionController {
    constructor(
        checkInTransactionService, dataService, $state, checkInTransactionDomain,
        $stateParams, $q, $scope, $timeout, messageDialogBoxService,
        gtInByEmployeeService) {

        super("ByEmployee", checkInTransactionService, dataService, $state, checkInTransactionDomain,
            $stateParams, $q, $scope, $timeout, messageDialogBoxService)

        this.fromState = $stateParams.fromState;
        this.gtInByEmployeeService = gtInByEmployeeService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.treeListContainer = this.enums.GT_IN_BY_EMPLOYEE_TREE_LIST_CONTAINER;
        this.originalTreeListData = [];
        this.parentIdExpr = 'testStationNum';
        this.selectedRows = [];
        this.treeNodesByToolNum = {};
        this.childList = {};
        this.visited = {};
        this.domain.header = {};
        this.domain.requestingEmployee = {};
        this.currentSelectedRecord = {};
        this.currentCustomerFindFormField = '';
        this.loadTreeList();
        this.loadAssetStatus();
        this.currentSelectedRecord.priorityList = [0,1,2,3,4,5,6,7,8,9];
    }

    loadAssetStatus(){
        //TODO
        this.currentSelectedRecord.assetStatusList = [
            'OE',
            'AC'
        ]
    }

    loadTreeList() {
        this.originalTreeListData = this.gtInByEmployeeService.getMockData();
        // TODO: convert date string to date type
        this.generateTree();
        this.treeListConfig = this.getTreeListConfig(this.gtInByEmployeeService.getTreeListColumns(this.vari[0]));
    }

    saveChanges() {
        let treeList = getTreeListInstance(this.treeListContainer);
        let gridRow = treeList.getNodeByKey(this.currentSelectedKey).data;

        gridRow.calDueDate = this.currentSelectedRecord.calDueDate;
        gridRow.location = this.currentSelectedRecord.location;

        gridRow.assetStatus = this.currentSelectedRecord.assetStatus;
        gridRow.assetCriticalityCode = this.currentSelectedRecord.assetCriticalityCode;
        gridRow.priority = this.currentSelectedRecord.priority;
        super.cancelChanges();
    }

    openFactoryFindForm() {
        openFactoryFindForm(this);
    }

    factoryFindFormGridClickOK(data) {
        this.currentSelectedRecord.assetCriticalityCode = data[0].factoryCode;
        this.currentSelectedRecord.factoryDesc = data[0].factoryDesc;
        this.valueChanged();
        this.hideModal('factoryQuery');
    }
    factoryFindFormClickCancel() {
        this.hideModal('factoryQuery');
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

export default ByEmployeeController;
