// LINT_TAG 6BAB86D1335861B7696D8C5521A46A528BAE9542AB22B0F0FD18D06E74D1D3DB
'use strict';
import CheckOutTransactionController from '../checkOutTransaction.controller';
import { getTreeListInstance } from "../../../../../treeList/treeList.controller";
import { openCustomerFindForm } from '../../../../../common/customerFindForm/customerFindForm.controller';
import { openContractFindForm } from '../../../../../common/contractFindForm/contractFindForm.controller';
import { openProgramFindForm } from '../../../../../common/programFindForm/programFindForm.controller';

class OutToCustomerController extends CheckOutTransactionController {
    constructor(checkOutTransactionService, dataService, $state, checkOutTransactionDomain,
        $stateParams, $q, $scope, $timeout, messageDialogBoxService,
        gtOutToCustomerService) {
        super("OutToCustomer", checkOutTransactionService, dataService, $state, checkOutTransactionDomain,
            $stateParams, $q, $scope, $timeout, messageDialogBoxService);

        this.fromState = $stateParams.fromState;
        this.gtOutToCustomerService = gtOutToCustomerService;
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
        this.domain.screenName = "OutToCustomer";
        this.domain.outToCustomerInfo = {};
        this.domain.outToCustomerInfo.sendNotifToProgram = (this.domain.gtSetup && this.domain.gtSetup.sendProgramNotification == 'T') ? true : false;
        this.domain.outToCustomerInfo.dateSentForUI = this.domain.transactionDate;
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
        this.treeListConfig = this.getTreeListConfig(this.gtOutToCustomerService.getTreeListColumns(this.vari[0]));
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

    openCustomerFindFormModal () {
        angular.element( '#customerQuery' ).modal( 'show' );
        openCustomerFindForm( this );
    }

    customerFindFormGridClickOK ( selectedRow ) {
        angular.element( '#customerQuery' ).modal( 'hide' );
        this.domain.outToCustomerInfo.customer = selectedRow[0].customer;
    }

    openContractFindFormModal() {
        openContractFindForm( this, false );
        angular.element( '#contractQuery' ).modal( 'show' );
    }

    contractFindFormGridClickOK ( rowData ) {
        angular.element( '#contractQuery' ).modal( 'hide' );
        this.domain.outToCustomerInfo.contract = rowData[0].contract;
        // this.recordIsEdited();
    }

    openProgramFindFormModal() {
        angular.element( '#programQuery' ).modal( 'show' );
        openProgramFindForm( this );
    }

    programFindFormGridClickOK ( selectedRow ) {
        angular.element( '#programQuery' ).modal( 'hide' );
        this.domain.outToCustomerInfo.programCode = selectedRow[0].programCode;
        // this.recordIsEdited();
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.readOnly = '!vm.domain.byCustCommentEditable';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.outToCustomerInfo.commentsText',
            "readOnly": '!vm.domain.byCustCommentEditable',
            "disabled": 'false'
        };
        return editorConfig;
    }
}

export default OutToCustomerController;
