// LINT_TAG 35420CE3B51F03207155B54D64CA35803074398E44E33D9BCE2CDAF3603ED3A9
'use strict';
import CheckOutTransactionController from '../checkOutTransaction.controller';
import { getTreeListInstance } from "../../../../../treeList/treeList.controller";
import { openCustomerFindForm } from '../../../../../common/customerFindForm/customerFindForm.controller';
import { openContractFindForm } from '../../../../../common/contractFindForm/contractFindForm.controller';
import { openProgramFindForm } from '../../../../../common/programFindForm/programFindForm.controller';

class OutToTransferController extends CheckOutTransactionController {
    constructor(checkOutTransactionService, dataService, $state, checkOutTransactionDomain,
        $stateParams, $q, $scope, $timeout, messageDialogBoxService,
        gtOutToTransferService) {
        super("OutToTransfer", checkOutTransactionService, dataService, $state, checkOutTransactionDomain,
            $stateParams, $q, $scope, $timeout, messageDialogBoxService);

        this.fromState = $stateParams.fromState;
        this.gtOutToTransferService = gtOutToTransferService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain.treeListContainer = this.enums.GT_OUT_TO_CUSTOMER_TREE_LIST_CONTAINER;
        this.domain.originalTreeListData = [];
        this.parentIdExpr = 'testStationNum';
        this.domain.selectedRows = [];
        this.treeNodesByToolNum = {};
        this.childList = {};
        this.visited = {};
        this.domain.header = {};
        this.domain.requestingEmployee = {};
        this.currentSelectedRecord = {};
        this.currentCustomerFindFormField = '';
        this.domain.screenName = "OutToTransfer";
        this.domain.outToTransferInfo = {};
        this.loadTreeList();
        // this.loadAssetStatus();
        // this.domain.header.loginId = this.userData.loginId;
        // this.priorityList = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 ];
    }

    // loadAssetStatus() {
    //     let params = {
    //         "businessUnit": this.userData.businessUnit
    //     };
    //     this.dataService.getAssetStatusList(params).then(data => {
    //         if (data.data.message) {
    //             this.showWarningMessage(data.data.message);
    //         } else {
    //             this.assetStatusList = data.data.statusList ? data.data.statusList : [];
    //             this.assetStatusList = this.assetStatusList.map(row => row.gtStatusCode).sort();
    //         }
    //     });
    // }

    loadTreeList() {
        this.convertStringToDateForListData([ "outDate", "dueDate", "calDueDate" ]);
        this.generateTree();
        this.treeListConfig = this.getTreeListConfig(this.gtOutToTransferService.getTreeListColumns(this.vari[0]));
    }

    saveChanges() {
        let treeList = getTreeListInstance(this.domain.treeListContainer);
        let gridRow = treeList.getNodeByKey(this.currentSelectedKey).data;

        // gridRow.calDueDate = this.currentSelectedRecord.calDueDate;
        // gridRow.location = this.currentSelectedRecord.location;

        // gridRow.gtStatusCode = this.currentSelectedRecord.gtStatusCode;
        // gridRow.assetCriticalityCode = this.currentSelectedRecord.assetCriticalityCode;
        // gridRow.priority = this.currentSelectedRecord.priority;
        // gridRow.maintenanceDetailsUpdated = true;
        super.cancelChanges();
    }
}

export default OutToTransferController;
