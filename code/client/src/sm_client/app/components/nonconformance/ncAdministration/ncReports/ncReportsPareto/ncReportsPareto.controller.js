// LINT_TAG C303A0F33E9498683C986131F2DF581189E290A1E7FC458CE1AD08D7BCBA225E
'use strict';
import $log from 'hlog';
import ncReportsController from '../ncReports.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProgramFindForm } from '../../../../common/programFindForm/programFindForm.controller';
import { openFactoryFindForm } from '../../../../common/factoryFindForm/factoryFindForm.controller';
import { openProjectFindForm } from '../../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../../common/contractFindForm/contractFindForm.controller';
import { openCommodityFindForm } from '../../../../common/commodityFindForm/commodityFindForm.controller';
import { openReceiverFindForm } from '../../../../common/receiverFindForm/receiverFindForm.controller';
import { openDepartmentFindForm } from '../../../../common/departmentFindForm/departmentFindForm.controller';
import { openPoNumberFindForm } from '../../../../common/poNumberFindForm/poNumberFindForm.controller';
import { openSupplierFindForm } from '../../../../common/supplierFindForm/supplierFindForm.controller';
import { openCustomerFindForm } from '../../../../common/customerFindForm/customerFindForm.controller';
import { openOperationFindForm } from '../../../../common/operationFindForm/operationFindForm.controller';
import { openWorkOrderFindForm } from '../../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openWorkCenterFindForm } from '../../../../common/workCenterFind/workCenterFind.controller';
import { openProcessCodeFindForm } from '../../../../common/processCodeFindForm/processCodeFindForm.controller';
import { openDefectCodeFindForm } from '../../../../common/defectCodeFindForm/defectCodeFindForm.controller';
import { openDefectLocationFindForm } from '../../../../common/defectLocationFindForm/defectLocationFindForm.controller';
import { openDispositionCodeFindForm } from '../../../../common/dispositionCodeFindForm/dispositionCodeFindForm.controller';
import { openCauseCodeFindForm } from '../../../../common/causeCodeFindForm/causeCodeFindForm.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { openComplaintCodeFindForm } from '../../../../common/complaintCodeFindForm/complaintCodeFindForm.controller';
import { downloadFileFromServer } from '../../../../common/downloadFile/downloadFile.controller';
import moment from 'moment';
class ncReportsParetoController extends ncReportsController {
    constructor(ncReportsParetoService, dataService, $state, ncprocessreporttypedomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('ncReportsPareto', dataService, ncprocessreporttypedomain, ncReportsParetoService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = ncprocessreporttypedomain;
        this.ncReportsParetoService = ncReportsParetoService;
        this.record = {};
        this.messageDialogBoxService = messageDialogBoxService;
        this.setupReport();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.commodityCodeMRUValues = this.dataService.getMRUList("commodityCodeMRU");
        this.receiverNumberMRUValues = this.dataService.getMRUList("receiverNumberMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        this.ncNumberMRUValues = this.dataService.getMRUList("ncNumberMRU");
        this.activate();
    }

    activate() {
        this.allOpenStatusSelected = true;
        this.toggleBtn = this.vari[0].CLEAR;
        this.ncTypes = [];
        this.ncReportsParetoService.getNcTypeList( "", "" )
            .then( data => {
                $log.info( 'Received: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.ncTypes = data.ncTypeList;
                    this.record.ncType = data.ncTypeList;
                }
            } );
    }

    isValid(record) {
        if (moment(record.dateCreatedFrom).isAfter(record.dateCreatedTo)) {
            return false;
        }
        return true;
    }

    triggerReport() {
        if (this.record.dateCreatedFrom && this.record.dateCreatedTo && !this.isValid(this.record)) {
            this.messageDialogBoxService.show(this.vari[0].FROMDATE_MUST_BE_LESS_THAN_OR_EQUAL_TO_TODATE, this.enums.MESSAGE_DIALOG_BOX.OK);
            return ;
        }
        this.downloadReport();
    }

    downloadReport () {
        downloadFileFromServer('POST', 'nc/pareto', this.prepParamsForReport());
    }

    // constructDownloadForm () {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + 'nc/pareto';
    //     var form = document.createElement( "form" );
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     this.addFieldsToDownloadForm( form );

    //     document.body.appendChild( form );

    //     return form;
    // }

    // addFieldsToDownloadForm ( form ) {
    //     let params = this.prepParamsForReport();

    //     Object.keys( params ).forEach( function ( key ) {
    //         var value = params[key];

    //         var hiddenField = document.createElement( "input" );
    //         hiddenField.setAttribute( "type", "hidden" );
    //         hiddenField.setAttribute( "name", key );
    //         hiddenField.setAttribute( "value", value );

    //         form.appendChild( hiddenField );
    //     } );
    // }

    prepParamsForReport () {
        let status = [];
        for (let i = 0; i < this.record.ncStatus.length; i++) {
            status.push(this.record.ncStatus[i].value);
        }

        let type = [];
        for (let i = 0; i < this.record.ncType.length; i++) {
            type.push(this.record.ncType[i].typeCode);
        }

        if (this.record.workOrder) {
            this.dataService.addMRUEntry('workOrderMRU', this.record.workOrder);
        }
        if (this.record.ncPn) {
            this.dataService.addMRUEntry('partNumberMRU', this.record.ncPn);
        }
        if (this.record.ncCommodity) {
            this.dataService.addMRUEntry('commodityCodeMRU', this.record.ncCommodity);
        }
        if (this.record.ncRecNum) {
            this.dataService.addMRUEntry('receiverNumberMRU', this.record.ncRecNum);
        }
        if (this.record.ncSupplier) {
            this.dataService.addMRUEntry('supplierMRU', this.record.ncSupplier);
        }
        if (this.record.workCenter) {
            this.dataService.addMRUEntry('workCenterMRU', this.record.workCenter);
        }
        if (this.record.customerNumber) {
            this.dataService.addMRUEntry('customerNumberMRU', this.record.customerNumber);
        }
        if (this.record.ncNumber) {
            this.dataService.addMRUEntry('ncNumberMRU', this.record.ncNumber);
        }

        let params = {
            "ncType":              type,
            "dateCreatedFrom":     this.record.dateCreatedFrom,
            "dateCreatedTo":       this.record.dateCreatedTo,
            // dateCreatedFrom: this.record.dateCreatedFrom ? this.dateToFrmtDate(this.record.dateCreatedFrom) : null,
            // dateCreatedTo: this.record.dateCreatedTo ? this.dateToFrmtDate(this.record.dateCreatedTo) : null,
            "ncNumber":            this.record.ncNumber != undefined ? this.record.ncNumber : "",
            "ncPn":                this.record.ncPn != undefined ? this.record.ncPn : "",
            "ncCommodity":         this.record.ncCommodity != undefined ? this.record.ncCommodity : "",
            "ncLocation":          this.record.ncLocation != undefined ? this.record.ncLocation : "",
            "whoModified":         this.record.whoModified != undefined ? this.record.whoModified : "",
            "ncDeptResp":          this.record.ncDeptResp != undefined ? this.record.ncDeptResp : "",
            "ncRecNum":            this.record.ncRecNum != undefined ? this.record.ncRecNum : "",
            "ncPo":                this.record.ncPo != undefined ? this.record.ncPo : "",
            //ncLn: this.record.ncLn != undefined ? this.record.ncLn : null,
            "ncSupplier":          this.record.ncSupplier != undefined ? this.record.ncSupplier : "",
            "ncFactoryCode":       this.record.ncFactoryCode != undefined ? this.record.ncFactoryCode : "",
            "customerNumber":      this.record.customerNumber != undefined ? this.record.customerNumber : "",
            "operationCode":       this.record.operationCode != undefined ? this.record.operationCode : "",
            "minPareto":           this.record.minPareto,
            "ncContract":          this.record.ncContract != undefined ? this.record.ncContract : "",
            "ncProject":           this.record.ncProject != undefined ? this.record.ncProject : "",
            "ncPriority":          this.record.ncPriority != undefined ? this.record.ncPriority : "",
            "ncProgramcode":       this.record.ncProgramcode != undefined ? this.record.ncProgramcode : "",
            "workOrder":           this.record.workOrder != undefined ? this.record.workOrder : "",
            "workCenter":          this.record.workCenter != undefined ? this.record.workCenter : "",
            "processCode":         this.record.processCode != undefined ? this.record.processCode : "",
            "ncStatus":            status,
            "lineDefectCode":      this.record.lineDefectCode != undefined ? this.record.lineDefectCode : "",
            "lineDefectLocation":  this.record.lineDefectLocation != undefined ? this.record.lineDefectLocation : "",
            "lineDispositionCode": this.record.lineDispositionCode != undefined ? this.record.lineDispositionCode : "",
            "lineCauseCode":       this.record.lineCauseCode != undefined ? this.record.lineCauseCode : "",
            "lineComplaintCode":   this.record.lineComplaintCode != undefined ? this.record.lineComplaintCode : "",
            "lineProcessCode":     this.record.lineProcessCode != undefined ? this.record.lineProcessCode : "",
            "lineSubassy":         this.record.lineSubassy != undefined ? this.record.lineSubassy : "",
            "reportOption":        this.record.reportOption,
            "reportStyle":         this.record.reportStyle,
            "paretoOption":        this.record.paretoOption,
            "groupBy":             this.record.groupBy,
            "showBlank":           this.record.showBlank,
            "businessUnit":        this.userData.businessUnit,
            "supplierSiteCodeMap": this.userData.supplierSiteCodeMap
        };

        return params;
    }

    resetFields() {
        this.record.ncNumber = null;
        this.record.ncPn = null;
        this.record.ncCommodity = null;
        this.record.ncLocation = null;
        this.record.whoModified = null;
        this.record.ncDeptResp = null;
        this.record.ncRecNum = null;
        this.record.ncPo = null;
        this.record.ncLn = null;
        this.record.ncSupplier = null;
        this.record.ncFactoryCode = null;
        this.record.customerNumber = null;
        this.record.operationCode = null;
        this.record.ncContract = null;
        this.record.ncProject = null;
        this.record.ncPriority = null;
        this.record.ncProgramcode = null;
        this.record.workOrder = null;
        this.record.workCenter = null;
        this.record.processCode = null;
        this.record.lineDefectCode = null;
        this.record.lineDefectLocation = null;
        this.record.lineDispositionCode = null;
        this.record.lineCauseCode = null;
        this.record.lineComplaintCode = null;
        this.record.lineProcessCode = null;
        this.record.lineSubassy = null;

        this.record.ncStatus = null;
        this.record.lineSubassy = null;
        this.record.reportStyle = null;
        this.record.paretoOption = null;
        this.record.groupBy = null;
        this.record.minPareto = null;
        this.record.reportOption = null;
        this.record.showBlank = null;
        this.setupReport();
    }

    setupReport() {
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180);
        this.record.dateCreatedFrom = fromDate;
        this.record.reportStyle = "R";
        this.record.paretoOption = "N";
        this.record.groupBy = "partNumber";
        this.record.minPareto = 0;
        this.record.reportOption = "D";
        this.record.showBlank = true;
        this.record.ncStatus = [
            { "value": 'NEW', "text": '{{vm.vari[0].NEW_MULTI_SELECT}}' },
            { "value": 'SPR', "text": '{{vm.vari[0].SPR_STATUS_MULTI_SELECT}}' },
            { "value": 'WCA', "text": '{{vm.vari[0].WCA_MULTI_SELECT}}' },
            { "value": 'WPD', "text": '{{vm.vari[0].WPD_MULTI_SELECT}}' },
            { "value": 'WD', "text": '{{vm.vari[0].WD_MULTI_SELECT}}' },
            { "value": 'WA', "text": '{{vm.vari[0].WA_MULTI_SELECT}}' },
            { "value": 'WCL', "text": '{{vm.vari[0].WCL_MULTI_SELECT}}' },
        ];
        if (this.userData.restrictCustomer) {
            this.record.customerNumber = this.userData.restrictCustomer;
        }
    }

    minQuantity() {
        if (!this.record.minPareto) {
            this.record.minPareto = 0;
        }
    }

    openLocationFindForm() {
        angular.element('#locationQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "NC";
        openLocationFindForm(this, findFormParams, false);
    }

    locationFindFormGridClickOK(data) {
        angular.element('#locationQuery').modal('hide');
        this.record.ncLocation = data[0].locateCode;
    }

    openPartFind () {
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (rowData && rowData[0].partNumber) {
            this.record.ncPn = rowData[0].partNumber;
        }
    }

    openProgramFindForm () {
        angular.element( '#programQuery' ).modal( 'show' );
        openProgramFindForm( this );
    }

    programFindFormGridClickOK ( selectedRow ) {
        angular.element( '#programQuery' ).modal( 'hide' );
        this.record.ncProgramcode = selectedRow[0].programCode;
    }

    openFactoryFindForm () {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this );
    }

    factoryFindFormGridClickOK ( selectedRow ) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        this.record.ncFactoryCode = selectedRow[0].factoryCode;
    }

    openProjectFindForm () {
        angular.element( '#projectQuery' ).modal( 'show' );
        openProjectFindForm( this );
    }

    projectFindFormGridClickOK ( selectedRow ) {
        angular.element( '#projectQuery' ).modal( 'hide' );
        this.record.ncProject = selectedRow[0].project;
        this.record.ncContract = selectedRow[0].contract;
        this.record.ncPriority = selectedRow[0].priorityRating;
    }

    openContractFindForm () {
        angular.element( '#contractQuery' ).modal( 'show' );
        openContractFindForm( this );
    }

    contractFindFormGridClickOK ( selectedRow ) {
        angular.element( '#contractQuery' ).modal( 'hide' );
        this.record.ncContract = selectedRow[0].contract;
    }

    openCommodityFindForm () {
        angular.element( '#commodityQuery' ).modal( 'show' );
        openCommodityFindForm( this );
    }

    commodityFindFormGridClickOK ( selectedRow ) {
        angular.element( '#commodityQuery' ).modal( 'hide' );
        this.record.ncCommodity = selectedRow[0].commRefNum;
    }

    openReceiverFindForm () {
        angular.element( '#receiverQuery' ).modal( 'show' );
        openReceiverFindForm( this );
    }

    receiverFindFormGridClickOK ( selectedRow ) {
        angular.element( '#receiverQuery' ).modal( 'hide' );
        this.record.ncRecNum = selectedRow ? selectedRow.receiverNum : "";
    }

    openDepartmentFindForm () {
        angular.element( '#departmentQuery' ).modal( 'show' );
        openDepartmentFindForm( this );
    }

    departmentFindFormGridClickOK ( selectedRow ) {
        angular.element( '#departmentQuery' ).modal( 'hide' );
        this.record.ncDeptResp = selectedRow[0].deptNumber;
    }

    openPoNumberFindForm () {
        angular.element( '#poNumberQuery' ).modal( 'show' );
        openPoNumberFindForm( this );
    }

    poNumberFindFormGridClickOK ( selectedRow ) {
        angular.element( '#poNumberQuery' ).modal( 'hide' );
        this.record.ncPo = selectedRow[0].poNumber;
    }

    openSupplierFindForm () {
        angular.element( '#supplierQuery' ).modal( 'show' );
        openSupplierFindForm( this );
    }

    supplierFindFormGridClickOK ( selectedRow ) {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        this.record.ncSupplier = selectedRow.supplierNumber;
    }

    openCustomerFindForm () {
        angular.element( '#customerQuery' ).modal( 'show' );
        openCustomerFindForm( this );
    }

    customerFindFormGridClickOK ( selectedRow ) {
        angular.element( '#customerQuery' ).modal( 'hide' );
        this.record.customerNumber = selectedRow[0].customer;
    }

    openOperationFindForm () {
        angular.element( '#OperationFind' ).modal( 'show' );
        let params = {
            "appliesTo": "NC"
        };
        openOperationFindForm( this, params );
    }

    operationFindFormGridClickOK ( selectedRow ) {
        angular.element( '#OperationFind' ).modal( 'hide' );
        this.record.operationCode = selectedRow[0].operationCode;
    }

    openWorkOrderFindForm () {
        angular.element( '#WorkOrderFind' ).modal( 'show' );
        openWorkOrderFindForm( this );
    }

    selectWorkOrderFind ( selectedRow ) {
        angular.element( '#WorkOrderFind' ).modal( 'hide' );
        this.record.workOrder = selectedRow.workOrder;
    }

    openWorkCenterFindForm () {
        angular.element( '#workCenterQuery' ).modal( 'show' );
        openWorkCenterFindForm( this );
    }

    workCenterFindFormGridClickOK ( selectedRow ) {
        angular.element( '#workCenterQuery' ).modal( 'hide' );
        this.record.workCenter = selectedRow.workCenter;
    }

    openProcessCodeFindForm () {
        angular.element( '#processCodeQuery' ).modal( 'show' );
        openProcessCodeFindForm( this );
    }

    processCodeFindFormGridClickOK ( selectedRow ) {
        angular.element( '#processCodeQuery' ).modal( 'hide' );
        this.record.processCode = selectedRow[0].processCode;
    }

    openDefectCodeFindForm () {
        angular.element( '#defectCodeQuery' ).modal( 'show' );
        openDefectCodeFindForm( this );
    }

    defectCodeFindFormGridClickOK ( selectedRow ) {
        angular.element( '#defectCodeQuery' ).modal( 'hide' );
        this.record.lineDefectCode = selectedRow[0].defectCode;
    }

    openDefectLocationFindForm () {
        angular.element( '#defectLocationQuery' ).modal( 'show' );
        openDefectLocationFindForm( this );
    }

    defectLocationFindFormGridClickOK ( selectedRow ) {
        angular.element( '#defectLocationQuery' ).modal( 'hide' );
        this.record.lineDefectLocation = selectedRow.defectLocation;
    }

    openDispositionCodeFindForm () {
        angular.element( '#dispositionCodeQuery' ).modal( 'show' );
        openDispositionCodeFindForm( this );
    }

    dispositionCodeFindFormGridClickOK ( selectedRow ) {
        angular.element( '#dispositionCodeQuery' ).modal( 'hide' );
        this.record.lineDispositionCode = selectedRow.disCode;
    }

    openCauseCodeFindForm () {
        angular.element( '#causeCodeQuery' ).modal( 'show' );
        openCauseCodeFindForm( this );
    }

    causeCodeFindFormGridClickOK ( selectedRow ) {
        angular.element( '#causeCodeQuery' ).modal( 'hide' );
        this.record.lineCauseCode = selectedRow.causeCode;
    }

    openLoginIdForm() {
        angular.element("#loginIdQuery").modal("show");
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(selectedRowsData) {
        angular.element("#loginIdQuery").modal("hide");
        if (selectedRowsData && selectedRowsData.length > 0) {
            this.record.whoModified = selectedRowsData[0].loginId;
        }
    }

    openComplaintCodeForm() {
        angular.element('#complaintCodeQuery').modal('show');
        openComplaintCodeFindForm(this, false);
    }

    complaintFindFormGridClickOK(selectedRow) {
        if (selectedRow) {
            this.record.lineComplaintCode = selectedRow.complaintCode;
        }
    }

    selectAllOpenStatus() {
        if (!this.allOpenStatusSelected) {
            this.record.ncStatus = [ { 'value': 'NEW', 'text': this.vari[0].NEW_MULTI_SELECT },
                { 'value': 'SPR', 'text': this.vari[0].SPR_STATUS_MULTI_SELECT },
                { 'value': 'WCA', 'text': this.vari[0].WCA_MULTI_SELECT },
                { 'value': 'WPD', 'text': this.vari[0].WPD_MULTI_SELECT },
                { 'value': 'WD', 'text': this.vari[0].WD_MULTI_SELECT },
                { 'value': 'WA', 'text': this.vari[0].WA_MULTI_SELECT },
                { 'value': 'WCL', 'text': this.vari[0].WCL_MULTI_SELECT } ];
            this.allOpenStatusSelected = true;
            this.toggleBtn = this.vari[0].CLEAR;
        } else {
            this.record.ncStatus = [];
            this.toggleBtn = this.vari[0].ALL_OPEN;
            this.allOpenStatusSelected = false;
        }
    }
}

export default ncReportsParetoController;