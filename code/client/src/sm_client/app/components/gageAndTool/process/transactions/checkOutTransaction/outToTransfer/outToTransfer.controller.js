// LINT_TAG 2D660062117C51BB1D824303DEF6A6373FAE849108DD1D1D88FBDBE5E5A307E5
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
        this.domain.header.loginId = this.userData.loginId;
        this.domain.requestingEmployee = {};
        this.currentSelectedRecord = {};
        this.currentCustomerFindFormField = '';
        this.domain.screenName = "OutToTransfer";
        this.domain.outToTransferInfo = {};
        this.domain.outToTransferInfo.tranferOutDateForUI = this.domain.transactionDate ? this.domain.transactionDate : null;
        this.loadTreeList();
        this.loadToolTypeStockRoomCombination();
        // this.loadAssetStatus();
        // this.domain.header.loginId = this.userData.loginId;
        let self = this;
        $scope.$on('GT_CANCEL_TRANSACTION_CHECK_OUT', () => {
            self.loadToolTypeStockRoomCombination();
        });
        $scope.$on('GT_SCREEN_RESET', () => {
            self.selectUserAssetType();
        });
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
        let gridRow = treeList.getNodeByKey(this.currentSelectedRecord).data;

        // gridRow.calDueDate = this.currentSelectedRecord.calDueDate;
        // gridRow.location = this.currentSelectedRecord.location;

        // gridRow.gtStatusCode = this.currentSelectedRecord.gtStatusCode;
        // gridRow.assetCriticalityCode = this.currentSelectedRecord.assetCriticalityCode;
        // gridRow.priority = this.currentSelectedRecord.priority;
        // gridRow.maintenanceDetailsUpdated = true;
        super.cancelChanges();
    }

    loadToolTypeStockRoomCombination() {
        let params = {
            "businessUnit":      this.userData.businessUnit,
            "securityGroup":     this.userData.securityGroups[0],
            "securityGroupList": this.userData.securityGroups
        };
        this.dataService.getSecGrpToGtTypeRelList(params)
            .then(data => {
                if (data.data.message) {
                    let warningMessage = data.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.gtTypeStockRoomList = data.data.securityGrpToGtTypeRelListAllGroups || [];
                    if (this.domain.gtPwAdmin.allowToolTypeTransfer === 'F') {
                        this.gtTypeStockRoomList = this.gtTypeStockRoomList.filter(x=> {
                            return x.gtype == this.userData.gtData.gtype;
                        });
                    }
                    let item = this.gtTypeStockRoomList.find(current => current.gtype == this.userData.gtData.gtype && current.stockRoom == this.userData.gtData.stockRoom);
                    this.selectedAssetTypeAndStockRoom = item;
                    this.domain.outToTransferInfo.newToolType = this.userData.gtData.gtype;
                    this.domain.outToTransferInfo.newStockRoom = this.userData.gtData.stockRoom;
                }
            });
    }

    updateSockRoomList() {
        this.domain.outToTransferInfo.newToolType = this.selectedAssetTypeAndStockRoom.gtype;
        this.domain.outToTransferInfo.newStockRoom = this.selectedAssetTypeAndStockRoom.stockRoom;
    }

    selectUserAssetType() {
        let item = this.gtTypeStockRoomList.find(current => current.gtype == this.userData.gtData.gtype && current.stockRoom == this.userData.gtData.stockRoom);
        this.selectedAssetTypeAndStockRoom = item;
        this.domain.outToTransferInfo.newToolType = this.userData.gtData.gtype;
        this.domain.outToTransferInfo.newStockRoom = this.userData.gtData.stockRoom;
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.readOnly = '!vm.domain.byTransCommentEditable';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.outToTransferInfo.commentsText',
            "readOnly": '!vm.domain.byTransCommentEditable',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default OutToTransferController;
