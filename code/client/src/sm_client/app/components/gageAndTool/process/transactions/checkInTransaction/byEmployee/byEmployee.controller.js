// LINT_TAG 2275D050067B5F63E4788FB51C4950B706DE1C065A880F31373FC9442628E920
'use strict';
import CheckInTransactionController from '../checkInTransaction.controller';
import { getTreeListInstance } from "../../../../../treeList/treeList.controller";
//import { openFactoryFindForm } from '../../../../../common/factoryFindForm/factoryFindForm.controller';
import { openAssetCriticalityFindForm } from '../../../../../common/assetCriticalityFindForm/assetCriticalityFindForm.controller';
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
        this.domain.header = {
            ...this.domain.currentUserData
        };
        this.domain.requestingEmployee = { ...this.domain.currentUserData };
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
        gridRow.toolCriticalityCode = this.currentSelectedRecord.toolCriticalityCode;
        gridRow.priority = this.currentSelectedRecord.priority;
        gridRow.maintenanceDetailsUpdated = true;

        treeList.refresh();
        super.cancelChanges();
    }

    // openFactoryFindForm() {
    //     openFactoryFindForm(this);
    // }

    openAssetCriticalityFind() {
        this.showModal('assetCriticalityFindFormQuery');
        openAssetCriticalityFindForm(this);
    }

    assetCriticalityFindFormGridClickOK(data) {
        if (data.length > 0) {
            this.currentSelectedRecord.toolCriticalityCode = data[0].toolCriticalityCode;
            this.currentSelectedRecord.assetCriticalityCode = data[0].toolCriticalityCode;
            this.valueChanged();
            this.hideModal('assetCriticalityFindFormQuery');
        }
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
