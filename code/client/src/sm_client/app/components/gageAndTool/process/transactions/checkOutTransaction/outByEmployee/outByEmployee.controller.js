// LINT_TAG 6388FB9BD476469CEAB283610FB98B2730D83F9123AA59BB615D945E10C83F2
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
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick, gridSelectAll } from './../../../../../grid/grid.controller';
import GridController from './../../../../../grid/grid.controller';

class OutByEmployeeController extends CheckOutTransactionController {
    constructor(checkOutTransactionService, dataService, $state, checkOutTransactionDomain,
        $stateParams, $q, $scope, $timeout, messageDialogBoxService,
        gtOutByEmployeeService, restService, $http) {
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
        this.$http = $http;
        this.$scope = $scope;
        this.restService = restService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain.header = {};
        this.domain.header.loginId = this.userData.loginId;
        this.domain.requestingEmployee = {};
        this.currentSelectedRecord = {};
        this.currentCustomerFindFormField = '';
        this.domain.screenName = "OutByEmployee";
        this.domain.outByEmployeeInfo = {};
        this.domain.employeeCheckedOutTempList = [];
        this.domain.outByEmployeeInfo.dateTakenForUI = this.domain.transactionDate;
        this.domain.outByEmployeeInfo.dateOfExpectedReturnForUI = this.domain.dateOfExpectedReturn ? this.domain.dateOfExpectedReturn : null;
        this.loadTreeList();
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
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
        let gridRow = treeList.getNodeByKey(this.currentSelectedRecord).data;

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
            this.domain.outByEmployeeInfo.priority = selectedRows[0].priorityRating;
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
        this.domain.outByEmployeeInfo.project = rowData.project;
        this.domain.outByEmployeeInfo.contract = rowData.contract;
        // this.recordIsEdited();
    }

    openProgramFindFormModal() {
        angular.element( '#programQuery' ).modal( 'show' );
        let lookupParams = undefined;
        if (this.domain.gtSetup
            && this.domain.gtSetup.useProjectToProgram == "T"
            && this.domain.outByEmployeeInfo.project) {
            lookupParams = {
                "useProjectToProgram": "T",
                "project":             this.domain.outByEmployeeInfo.project,
            };
        }
        openProgramFindForm( this, lookupParams);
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
        this.printSelection = "A";
        this.employeeCheckedOutGridContainer = 'employeeCheckedOutGridContainer';
        this.employeeCheckedOutGridConfig = this.employeeCheckedOutGridConfig1(this);
        if (this.domain.toolListForLabelPrinting && this.domain.toolListForLabelPrinting.length) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "toolNums":     this.domain.toolListForLabelPrinting,
            };
            this.dataService.getToolForLabelPrinting(params).then(data => {
                this.domain.employeeCheckedOutTempList = data.data.toolList ? data.data.toolList : [];
                for (var i = 0; i < this.domain.employeeCheckedOutTempList.length; i++) {
                    if (this.domain.employeeCheckedOutTempList[i].lastCalDate) {
                        this.domain.employeeCheckedOutTempList[i].lastCalDate = this.dateToFrmtDate(this.domain.employeeCheckedOutTempList[i].lastCalDate);
                    }
                    if (this.domain.employeeCheckedOutTempList[i].calDueDate) {
                        this.domain.employeeCheckedOutTempList[i].calDueDate = this.dateToFrmtDate(this.domain.employeeCheckedOutTempList[i].calDueDate);
                    }
                }
                if (this.domain.employeeCheckedOutTempList.length == 1) {
                    this.fetchLabels();
                } else {
                    angular.element('#employeeCheckedOutModal').modal('show');
                    this.printOptionChangedToAll();
                }
            });
        } else {
            this.domain.employeeCheckedOutTempList = [];
        }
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
            if (this.printSelection == 'A') {
                e.component.selectAll();
            }
        };
        return gridConfig;
    }

    printOptionChangedToAll() {
        gridSelectAll(this.employeeCheckedOutGridContainer);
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
        var self = this;
        let selectedRows = [];
        if (this.printSelection == "S") {
            let dataGrid = getGridInstance(this.employeeCheckedOutGridContainer);
            selectedRows = dataGrid.getSelectedRowsData();
        } else {
            selectedRows = this.domain.employeeCheckedOutTempList;
        }
        if (this.userData.businessUnitObj.printCsvLblFile == "P") {
            // for (var i = 0; i < selectedRows.length;i++) {
            // setTimeout(() => {
            if (selectedRows.length > 0) {
                let form = self.constructDownloadForm(selectedRows);
                form.submit();
                document.body.removeChild( form );
            }
            // }, 500);
            //}
        } else if (this.userData.businessUnitObj.printCsvLblFile == "C") {
            let form = this.constructDownloadCvsForm(selectedRows);
            form.submit();
            document.body.removeChild( form );
        } else {
            if (selectedRows.length > 0) {
                this.saveLabelData(selectedRows);
            } else {
                this.messageDialogBoxService.show(this.vari[0].NO_CHECKED_OUT_RECORD_SELECTED, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        }
    }

    saveLabelData(selectedRows) {
        let gtTransactionCSVData = this.prepParamsForReportCvs(selectedRows);
        let params = {
            "businessUnit":         this.userData.businessUnit,
            "gtTransactionCSVData": gtTransactionCSVData
        };

        this.gtOutByEmployeeService.saveLabelData(params).then(data => {
            if ( data.message ) {
                this.messageDialogBoxService.show(data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.messageDialogBoxService.show(this.vari[0].CHECKED_OUT_LABEL_RECORD_SAVED, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    constructDownloadCvsForm (rows) {
        this.API_BASE_URL = this.restService.getUrl();
        var url = this.API_BASE_URL + '/gt/downloadTransactionOutCSV';
        var form = document.createElement( "form" );
        form.target = '_blank';
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadCvsForm( form, rows );

        document.body.appendChild( form );
        this.$scope.$emit("SET_WARNING_MESS", this.vari[0].CSV_CREATED);
        angular.element('#warningMess').modal('show');
        // this.warningMessage = this.vari[0].CSV_CREATED;
        // angular.element( '#warningMess' ).modal( 'show' );

        return form;
    }

    addFieldsToDownloadCvsForm ( form, rows ) {
        let data = JSON.stringify( this.prepParamsForReportCvs(rows) );
        let hiddenField = document.createElement( "input" );
        hiddenField.setAttribute( "type", "hidden" );
        hiddenField.setAttribute( "name", "data" );
        hiddenField.setAttribute( "value", data );
        form.appendChild( hiddenField );
    }

    prepParamsForReportCvs (rows) {
        return {
            "toolNum": rows[0].toolNum,
            "cvsList": rows.map( entry => {
                return {
                    "toolNum":      entry.toolNum,
                    "calDueDate":   entry.calDueDate,
                    "locationCode": entry.locationCode
                };
            } )
        };
    }

    constructDownloadForm (rows) {
        //this.API_BASE_URL = this.dataService.API_BASE_URL;
        this.API_BASE_URL = this.restService.getUrl();
        var url = this.API_BASE_URL + '/gt/downloadTransactionOutPDF';
        var form = document.createElement( "form" );
        form.target = '_blank';
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        this.addFieldsToDownloadForm( form, rows );

        document.body.appendChild( form );

        return form;
    }

    addFieldsToDownloadForm ( form, rows ) {
        let params = JSON.stringify( this.prepParamsForReportCvs(rows) );

        let hiddenField = document.createElement( "input" );
        hiddenField.setAttribute( "type", "hidden" );
        hiddenField.setAttribute( "name", "data" );
        hiddenField.setAttribute( "value", params );
        form.appendChild( hiddenField );
        //let params = this.prepParamsForReportCvs(rows);

        // Object.keys( params ).forEach( function ( key ) {
        //     var value = params[key];

        //     var hiddenField = document.createElement( "input" );
        //     hiddenField.setAttribute( "type", "hidden" );
        //     hiddenField.setAttribute( "name", key );
        //     hiddenField.setAttribute( "value", value );

        //     form.appendChild( hiddenField );
        // } );
    }

    prepParamsForReport (row) {
        return {
            "toolNum":      row.toolNum,
            "locationCode": row.locationCode,
            "calDueDate":   row.calDueDate,
        };
    }

    // downloadFile(data) {
    //     let self = this;
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + '/gt/downloadTransactionOutPDF';
    //     let downloadFileParams = {};
    //     downloadFileParams.toolNum = data.toolNum;
    //     downloadFileParams.locationCode = data.locationCode;
    //     downloadFileParams.calDueDate = data.calDueDate;
    //     //downloadFileParams.businessUnit = data.businessUnit;
    //     downloadFileParams._csrf = this.xsrf;
    //     this.dataService.updateRequests(false); //Show load panel
    //     return this.$http({
    //         "method":  'POST',
    //         "url":     url,
    //         "data":    'toolNum=' + data.toolNum + '&locationCode=' + data.locationCode + '&calDueDate=' + data.calDueDate + '&_csrf=' + data._csrf,
    //         "headers": {
    //             'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
    //             'Accept':       'text/html, */*'
    //         },
    //         "responseType": 'arraybuffer'
    //     }).then(function (resp, status) {
    //         self.dataService.updateReponses(false); //Hide load panel
    //         let respData = resp.data;
    //         console.log('success');
    //         let headers = new Headers();

    //         var filename = headers['x-filename'];
    //         var contentType = headers['content-type'];

    //         var linkElement = document.createElement('a');
    //         try {
    //             var blob = new Blob([ respData ], { "type": contentType });
    //             var downloadUrl = window.URL.createObjectURL(blob);

    //             linkElement.setAttribute('href', downloadUrl);
    //             linkElement.setAttribute("download", data.filename);

    //             var clickEvent = new MouseEvent("click", {
    //                 "view":       window,
    //                 "bubbles":    true,
    //                 "cancelable": false
    //             });
    //             linkElement.dispatchEvent(clickEvent);
    //         } catch (ex) {
    //             console.log(ex);
    //         }
    //         return true;
    //     },
    //     function (response) {
    //         self.dataService.updateReponses(false);
    //         console.log('error');
    //         return false;
    //     });
    // }

    getEditorConfig() {
        let self = this;
        let editorConfig = this.getDefaultHtmlEditorConfig();
        editorConfig.height = 200;
        editorConfig.readOnly = '!vm.domain.byEmpCommentEditable';
        editorConfig.bindingOptions = {
            "value":    'vm.domain.outByEmployeeInfo.commentsText',
            "readOnly": '!vm.domain.byEmpCommentEditable',
            "disabled": 'false'
        };
        return editorConfig;
    }

    setProjectAndContractFromWorkOrder() {
        if (this.isNullOrEmpty(this.domain.outByEmployeeInfo.workOrder)) {
            return;
        }

        let params = {
            "workOrder":    this.domain.outByEmployeeInfo.workOrder,
            "businessUnit": this.userData.businessUnit
        };
        this.gtOutByEmployeeService.getWorkOrder(params).then(data => {
            if (data.workOrder) {
                this.domain.outByEmployeeInfo.project = data.workOrder.project;
                this.domain.outByEmployeeInfo.contract = data.workOrder.contract;
            }
        });
    }
}

export default OutByEmployeeController;
