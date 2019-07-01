// LINT_TAG 7CDBFAD96382BC1EA8DE5A4690669F8C38A7285295E089E97276C90BC20DBF45
'use strict';
import CheckOutTransactionController from '../checkOutTransaction.controller';
import { getTreeListInstance } from "../../../../../treeList/treeList.controller";
import { openFactoryFindForm } from '../../../../../common/factoryFindForm/factoryFindForm.controller';
import { openLocationFindForm } from '../../../../../common/locationFindForm/locationFindForm.controller';
import { openProjectFindForm } from '../../../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../../../common/contractFindForm/contractFindForm.controller';
import { openWorkOrderFindForm } from '../../../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openProgramFindForm } from '../../../../../common/programFindForm/programFindForm.controller';
import { openWorkCenterFindForm } from '../../../../../common/workCenterFind/workCenterFind.controller';

class OutByEmployeeController extends CheckOutTransactionController {
    constructor(checkOutTransactionService, dataService, $state, checkOutTransactionDomain,
        $stateParams, $q, $scope, $timeout, messageDialogBoxService,
        gtOutByEmployeeService) {
        super("OutByEmployee", checkOutTransactionService, dataService, $state, checkOutTransactionDomain,
            $stateParams, $q, $scope, $timeout, messageDialogBoxService);

        this.fromState = $stateParams.fromState;
        this.gtOutByEmployeeService = gtOutByEmployeeService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain.treeListContainer = this.enums.GT_OUT_BY_EMPLOYEE_TREE_LIST_CONTAINER;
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
        this.domain.screenName = "OutByEmployee";
        this.domain.outByEmployeeInfo = {};
        this.domain.outByEmployeeInfo.dateTakenForUI = this.domain.transactionDate;
        this.domain.outByEmployeeInfo.dateOfExpectedReturnForUI = this.domain.dateOfExpectedReturn ? this.domain.dateOfExpectedReturn : null;
        this.loadTreeList();

        let self = this;

        $scope.$on('DATE_OF_EXPECTED_RETURN', () => {
            self.domain.outByEmployeeInfo.dateOfExpectedReturnForUI = self.domain.dateOfExpectedReturn ? self.domain.dateOfExpectedReturn : null;
        });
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
        this.treeListConfig = this.getTreeListConfig(this.gtOutByEmployeeService.getTreeListColumns(this.vari[0]));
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

    openFactoryFindFormModal() {
        openFactoryFindForm(this);
    }

    factoryFindFormGridClickOK(data) {
        if (data && data[0].factoryCode) {
            this.domain.outByEmployeeInfo.factoryCode = data[0].factoryCode;
            // this.recordIsEdited();
        }
        this.hideModal('factoryQuery');
    }
    factoryFindFormClickCancel() {
        this.hideModal('factoryQuery');
    }

    openLocationFindFormModal() {
        angular.element( '#locationQuery' ).modal( 'show' );
        let lookupParams = {
            "moduleType": "GT"
        };
        openLocationFindForm(this, lookupParams, false);
    }

    locationFindFormGridClickOK ( row ) {
        angular.element( '#locationQuery' ).modal( 'hide' );
        if (row && row[0].locateCode) {
            this.domain.outByEmployeeInfo.locationCode = row[0].locateCode;
            // this.recordIsEdited();
        }
    }

    openProjectFindFormModal() {
        angular.element('#projectQuery').modal('show');
        openProjectFindForm(this);
    }

    projectFindFormGridClickOK(selectedRows) {
        angular.element('#projectQuery').modal('hide');
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.outByEmployeeInfo.project = selectedRows[0].project;
            this.domain.outByEmployeeInfo.contract = selectedRows[0].contract;
            // this.recordIsEdited();
        }
    }

    openContractFindFormModal() {
        openContractFindForm( this, false );
        angular.element( '#contractQuery' ).modal( 'show' );
    }

    contractFindFormGridClickOK ( rowData ) {
        angular.element( '#contractQuery' ).modal( 'hide' );
        this.domain.outByEmployeeInfo.contract = rowData[0].contract;
        // this.recordIsEdited();
    }

    openWorkOrderFindFormModal() {
        angular.element('#WorkOrderFind').modal('show');
        openWorkOrderFindForm(this);
    }
    selectWorkOrderFind(rowData) {
        angular.element('#WorkOrderFind').modal('hide');
        this.domain.outByEmployeeInfo.workOrder = rowData.workOrder;
        // this.recordIsEdited();
    }

    openProgramFindFormModal() {
        angular.element( '#programQuery' ).modal( 'show' );
        openProgramFindForm( this );
    }

    programFindFormGridClickOK ( selectedRow ) {
        angular.element( '#programQuery' ).modal( 'hide' );
        this.domain.outByEmployeeInfo.programCode = selectedRow[0].programCode;
        // this.recordIsEdited();
    }

    openWorkCenterFindFormModal() {
        openWorkCenterFindForm(this);
    }

    workCenterFindFormGridClickOK(selectedListRow) {
        angular.element('#workCenterQuery').modal('hide');
        if (selectedListRow) {
            this.domain.outByEmployeeInfo.workCenter = selectedListRow.workCenter;
            // this.recordIsEdited();
        }
    }

    // Check out click process start
    // performCheckOutTool(){
    //     let params ={

    //     }
    // }
}

export default OutByEmployeeController;
