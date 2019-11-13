// LINT_TAG E704679356350DAFFF0DCAB4930E510C9FD8CA152A021FEB3ABCCFF8FC8348A9
'use strict';
import CheckInTransactionController from '../checkInTransaction.controller';
import { getTreeListInstance } from "../../../../../treeList/treeList.controller";
//import { openFactoryFindForm } from '../../../../../common/factoryFindForm/factoryFindForm.controller';
import { openPartCriticalityFindForm } from '../../../../../common/partCriticalityFindForm/partCriticalityFindForm.controller';
import { openStockRoomLocFindForm } from '../../../../../common/stockRoomLocFindForm/stockRoomLocFindForm.controller';
class ByEmployeeController extends CheckInTransactionController {
    constructor(checkInTransactionService, dataService, $state, checkInTransactionDomain,
        $stateParams, $q, $scope, $timeout, messageDialogBoxService,
        gtInByEmployeeService) {
        super("ByEmployee", checkInTransactionService, dataService, $state, checkInTransactionDomain,
            $stateParams, $q, $scope, $timeout, messageDialogBoxService);

        this.fromState = $stateParams.fromState;
        this.gtInByEmployeeService = gtInByEmployeeService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain.treeListContainer = this.enums.GT_IN_BY_EMPLOYEE_TREE_LIST_CONTAINER;
        this.domain.originalTreeListData = [];
        this.parentIdExpr = 'testStationNum';
        this.domain.selectedRows = [];
        this.treeNodesByToolNum = {};
        this.domain.statusList = [ 'OE' ];
        this.childList = {};
        this.visited = {};
        this.domain.header = {};
        this.domain.requestingEmployee = {};
        this.currentSelectedRecord = {};
        this.currentCustomerFindFormField = '';
        this.domain.screenName = "ByEmployee";
        this.loadTreeList();
        this.loadAssetStatus();
        this.priorityList = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 ];
    }

    loadAssetStatus() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getAssetStatusList(params).then(data => {
            if (data.data.message) {
                this.showWarningMessage(data.data.message);
            } else {
                this.assetStatusList = data.data.statusList ? data.data.statusList : [];
                this.assetStatusList = this.assetStatusList.map(row => row.gtStatusCode).sort();
            }
        });
    }

    loadTreeList() {
        this.convertStringToDateForListData([ "outDate", "dueDate", "calDueDate" ]);
        this.generateTree();
        this.treeListConfig = this.getTreeListConfig(this.gtInByEmployeeService.getTreeListColumns(this.vari[0]));
    }

    saveChanges() {
        let treeList = getTreeListInstance(this.domain.treeListContainer);
        let gridRow = treeList.getNodeByKey(this.currentSelectedKey).data;

        gridRow.calDueDate = this.currentSelectedRecord.calDueDate;
        gridRow.location = this.currentSelectedRecord.location;

        gridRow.gtStatusCode = this.currentSelectedRecord.gtStatusCode;
        gridRow.assetCriticalityCode = this.currentSelectedRecord.assetCriticalityCode;
        gridRow.priority = this.currentSelectedRecord.priority;
        gridRow.maintenanceDetailsUpdated = true;
        super.cancelChanges();
    }

    // openFactoryFindForm() {
    //     openFactoryFindForm(this);
    // }

    openAssetCriticalityFind() {
        openPartCriticalityFindForm(this);
    }

    partCriticalityFindFormGridClickOK(data) {
        this.currentSelectedRecord.toolCriticalityCode = data.partCriticalityCode;
        this.currentSelectedRecord.assetCriticalityCode = data.partCriticalityCode;
        this.valueChanged();
        this.hideModal('partCriticalityQuery');
    }

    factoryFindFormGridClickOK(data) {
        this.currentSelectedRecord.assetCriticalityCode = data[0].factoryCode;
        this.currentSelectedRecord.factoryDesc = data[0].factoryDesc;
        this.valueChanged();
        this.hideModal('factoryQuery');
    }

    // factoryFindFormClickCancel() {
    //     this.hideModal('factoryQuery');
    // }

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
