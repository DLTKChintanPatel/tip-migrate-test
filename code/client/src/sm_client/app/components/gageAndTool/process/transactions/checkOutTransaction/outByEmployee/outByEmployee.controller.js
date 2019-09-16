// LINT_TAG 2B95BEA65DC077429143631B5777A5228B160C364CDEC0DA444E40275DEB18A4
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
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../../../grid/grid.controller';
import GridController from './../../../../../grid/grid.controller';

class OutByEmployeeController extends CheckOutTransactionController {
    constructor(checkOutTransactionService, dataService, $state, checkOutTransactionDomain,
        $stateParams, $q, $scope, $timeout, messageDialogBoxService,
        gtOutByEmployeeService, restService) {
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
        this.restService = restService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain.header = {};
        this.domain.requestingEmployee = {};
        this.currentSelectedRecord = {};
        this.currentCustomerFindFormField = '';
        this.domain.screenName = "OutByEmployee";
        this.domain.outByEmployeeInfo = {};
        this.domain.employeeCheckedOutTempList = [];
        this.domain.outByEmployeeInfo.dateTakenForUI = this.domain.transactionDate;
        this.domain.outByEmployeeInfo.dateOfExpectedReturnForUI = this.domain.dateOfExpectedReturn ? this.domain.dateOfExpectedReturn : null;
        this.loadTreeList();

        let self = this;

        $scope.$on('DATE_OF_EXPECTED_RETURN', () => {
            self.domain.outByEmployeeInfo.dateOfExpectedReturnForUI = self.domain.dateOfExpectedReturn ? self.domain.dateOfExpectedReturn : null;
        });

        $scope.$on('GT_TRANSACTION_PRINT_LABELS', () => {
            self.togglePrintOutLabels();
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

    togglePrintOutLabels() {
        this.domain.employeeCheckedOutTempList = this.domain.originalTreeListData.concat(this.domain.employeeCheckedOutList);
        this.printSelection = "A";
        this.employeeCheckedOutGridContainer = 'employeeCheckedOutGridContainer';
        this.employeeCheckedOutGridConfig = this.employeeCheckedOutGridConfig1(this);
        angular.element('#employeeCheckedOutModal').modal('show');
    }

    employeeCheckedOutGridConfig1(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = this.getEmployeeCheckedOutColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.selection = {
            "mode": 'multiple'
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 300;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
        };
        return gridConfig;
    }

    getEmployeeCheckedOutColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'toolNum',
                "caption":   lang.TOOL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'lastCalDate',
                "caption":   lang.DATE_LAST_CALIBRATED
            },
            {
                "alignment": 'center',
                "dataField": 'calDueDate',
                "caption":   lang.DATE_NEXT_CALIBRATION_DUE
            }
        ];
        return columns;
    }

    fetchLabels() {
        let selectedRows = [];
        if (this.printSelection == "S") {
            let dataGrid = getGridInstance(this.employeeCheckedOutGridContainer);
            selectedRows = dataGrid.getSelectedRowsData();
        } else {
            selectedRows = this.domain.employeeCheckedOutList;
        }
        for (var i = 0; i < selectedRows.length;i++) {
            let form = this.constructDownloadForm(selectedRows[i]);
            form.submit();
            document.body.removeChild( form );
        }
    }

    constructDownloadForm (row) {
        this.API_BASE_URL = this.restService.getUrl();
        var url = this.API_BASE_URL + '/gt/downloadTransactionOutCSV';
        var form = document.createElement( "form" );
        form.target = '_blank';
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadForm( form, row );

        document.body.appendChild( form );
        // this.warningMessage = this.vari[0].CSV_CREATED;
        // angular.element( '#warningMess' ).modal( 'show' );

        return form;
    }

    addFieldsToDownloadForm ( form, row ) {
        let data = JSON.stringify( this.prepParamsForReport(row) );
        let hiddenField = document.createElement( "input" );
        hiddenField.setAttribute( "type", "hidden" );
        hiddenField.setAttribute( "name", "data" );
        hiddenField.setAttribute( "value", data );
        form.appendChild( hiddenField );
    }

    prepParamsForReport (row) {
        return {
            "toolNum":     row.toolNum,
            "lastCalDate": row.lastCalDate,
            "calDueDate":  row.calDueDate,
        };
    }
}

export default OutByEmployeeController;
