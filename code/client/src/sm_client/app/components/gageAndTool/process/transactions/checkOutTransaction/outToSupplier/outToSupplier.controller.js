// LINT_TAG 35420CE3B51F03207155B54D64CA35803074398E44E33D9BCE2CDAF3603ED3A9
'use strict';
import CheckOutTransactionController from '../checkOutTransaction.controller';
import { getTreeListInstance } from "../../../../../treeList/treeList.controller";
import { openSupplierFindForm } from '../../../../../common/supplierFindForm/supplierFindForm.controller';
import { openPoNumberFindForm } from '../../../../../common/poNumberFindForm/poNumberFindForm.controller';

class OutToSupplierController extends CheckOutTransactionController {
    constructor(checkOutTransactionService, dataService, $state, checkOutTransactionDomain,
        $stateParams, $q, $scope, $timeout, messageDialogBoxService,
        gtOutToSupplierService) {
        super("OutToSupplier", checkOutTransactionService, dataService, $state, checkOutTransactionDomain,
            $stateParams, $q, $scope, $timeout, messageDialogBoxService);

        this.fromState = $stateParams.fromState;
        this.gtOutToSupplierService = gtOutToSupplierService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain.treeListContainer = this.enums.GT_OUT_TO_SUPPLIER_TREE_LIST_CONTAINER;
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
        this.domain.screenName = "OutToSupplier";
        this.domain.outToSupplierInfo = {};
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
        this.treeListConfig = this.getTreeListConfig(this.gtOutToSupplierService.getTreeListColumns(this.vari[0]));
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

    openSupplierFindFormModal() {
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
    }

    supplierFindFormGridClickOK(selectedRow) {
        if (selectedRow != null) {
            this.domain.outToSupplierInfo.supplier = selectedRow.supplierNumber;
        }
        angular.element('#supplierQuery').modal('hide');
    }

    updateSiteCode() {
        this.siteCodeList = [];
        if (this.domain.outToSupplierInfo && this.domain.outToSupplierInfo.supplier) {
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.domain.outToSupplierInfo.supplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.outToSupplierInfo.supplier
            };
            this.dataService.getSupplierName(params).then(data => {
                this.siteCodeList = data.data.siteCodeList ? data.data.siteCodeList : [];
                if (this.siteCodeList && this.domain.outToSupplierInfo.siteCode && this.siteCodeList.indexOf(this.domain.outToSupplierInfo.siteCode) < 0) {
                    this.domain.outToSupplierInfo.siteCode = "";
                }
            });
        } else {
            this.siteCodeList = [];
        }
    }

    openPoNumberFindFormModal () {
        angular.element( '#poNumberQuery' ).modal( 'show' );
        openPoNumberFindForm( this );
    }

    poNumberFindFormGridClickOK ( selectedRow ) {
        angular.element( '#poNumberQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0] && selectedRow[0].poNumber) {
            this.domain.outToSupplierInfo.poNumber = selectedRow[0].poNumber;
            this.domain.outToSupplierInfo.poLineNumber = selectedRow[0].poLine;
        }
    }
}

export default OutToSupplierController;
