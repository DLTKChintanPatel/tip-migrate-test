// LINT_TAG 86CCFBAAFF8C20B80F937748DF03BC4E52E9A3C72660FCECF559A58ACC28069B
'use strict';
import CheckOutTransactionController from '../checkOutTransaction.controller';
import { getTreeListInstance } from "../../../../../treeList/treeList.controller";
import { openSupplierFindForm } from '../../../../../common/supplierFindForm/supplierFindForm.controller';
import { openPoNumberFindForm } from '../../../../../common/poNumberFindForm/poNumberFindForm.controller';
import { showInfoDrilldown } from '../../../../../common/infoDrilldownForm/infoDrilldownForm.controller';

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
        this.timeout = $timeout;
        this.domain.header = {};
        this.domain.header.loginId = this.userData.loginId;
        this.domain.requestingEmployee = {};
        this.currentSelectedRecord = {};
        this.findFormLoaded = {};
        this.currentCustomerFindFormField = '';
        this.domain.screenName = "OutToSupplier";
        this.messageDialogBoxService = messageDialogBoxService;
        this.setDefaultOutToSupplierInfo();
        this.loadTreeList();
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");

        let self = this;

        $scope.$on('DATE_OF_EXPECTED_RETURN', () => {
            self.domain.outToSupplierInfo.dateOfExpectedReturnForUI = self.domain.dateOfExpectedReturn ? self.domain.dateOfExpectedReturn : null;
        });
        // this.loadAssetStatus();
        // this.domain.header.loginId = this.userData.loginId;
        // this.priorityList = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 ];
    }

    setDefaultOutToSupplierInfo() {
        this.domain.supplierName = null;
        this.domain.outToSupplierInfo = {};
        this.domain.outToSupplierInfo.dateSentForUI = this.domain.transactionDate;
        this.domain.outToSupplierInfo.dateOfExpectedReturnForUI = this.domain.dateOfExpectedReturn ? this.domain.dateOfExpectedReturn : null;
        this.domain.outToSupplierInfo.poReleaseNum = 0;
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
        let gridRow = treeList.getNodeByKey(this.currentSelectedRecord).data;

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
        let params = {
            "mfgOnly": (this.domain.gtSetup && this.domain.gtSetup.toolMfgOnly == 'T') ? true : false
        };
        openSupplierFindForm(this, params);
    }

    supplierFindFormGridClickOK(selectedRow) {
        if (selectedRow != null) {
            this.domain.outToSupplierInfo.supplier = selectedRow.supplierNumber;
            this.domain.supplierName = selectedRow.vName;
        }
        angular.element('#supplierQuery').modal('hide');
    }

    updateSiteCode() {
        this.siteCodeList = [];
        this.domain.supplierName = null;
        if (this.domain.outToSupplierInfo && this.domain.outToSupplierInfo.supplier) {
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes() {
        // Somehow siteCode was getting cleared on this server request
        let siteCode = this.domain.outToSupplierInfo.siteCode;
        if (this.domain.outToSupplierInfo.supplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.outToSupplierInfo.supplier
            };
            this.dataService.getSupplierName(params).then(data => {
                this.siteCodeList = data.data.siteCodeList ? data.data.siteCodeList : [];
                this.domain.supplierName = data.data.supplierName;
                // Assign back previous siteCode
                this.domain.outToSupplierInfo.siteCode = siteCode;
                if (this.siteCodeList && this.domain.outToSupplierInfo.siteCode && this.siteCodeList.indexOf(this.domain.outToSupplierInfo.siteCode) < 0) {
                    this.domain.outToSupplierInfo.siteCode = "";
                }
                if (this.isNullOrUndefined(this.domain.outToSupplierInfo.siteCode)) {
                    this.domain.outToSupplierInfo.siteCode = "";
                }
            });
        } else {
            this.siteCodeList = [];
            this.domain.supplierName = null;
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
            this.domain.outToSupplierInfo.poReleaseNum = selectedRow[0].releaseNum;
            this.domain.outToSupplierInfo.supplier = selectedRow[0].supplier;
            this.updateSiteCode();
        }
    }

    populatePoNumberFields() {
        let params = {
            "poNumber":     this.domain.outToSupplierInfo.poNumber,
            "businessUnit": this.userData.businessUnit
        };
        this.dataService.getPoNumberList( params ).then( data =>{
            if ( data.data.message ) {
                this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                let poNumberListGridData = data.data.poLineItemList;
                if ( poNumberListGridData &&  poNumberListGridData.length > 0 ) {
                    this.domain.outToSupplierInfo.poLineNumber = poNumberListGridData[0].poLine;
                    this.domain.outToSupplierInfo.poReleaseNum = poNumberListGridData[0].releaseNum;
                    this.domain.outToSupplierInfo.supplier = poNumberListGridData[0].supplier;
                    this.updateSiteCode();
                }
            }
        } );
    }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.readOnly = '!vm.domain.bySuppCommentEditable';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.outToSupplierInfo.commentsText',
            "readOnly": '!vm.domain.bySuppCommentEditable',
            "disabled": 'false'
        };
        return editorConfig;
    }

    showInfoDrilldownFrom(fieldData, caption, type, fieldData2) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue":  fieldData,
                "drilldownValue2": fieldData2,
                "businessUnit":    this.userData.businessUnit,
                "drilldownType":   type
            };
            this.findFormLoaded.infoDrillDown = true;
            this.timeout(() => {
                showInfoDrilldown(this, caption, params);
            }, 0);
        }
    }
}

export default OutToSupplierController;
