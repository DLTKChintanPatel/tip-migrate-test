// LINT_TAG B9694474204573D2D44ECCF8138C0846FF8C4D8F2C1AF0B6D5BC0DCCDA403393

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
import { openWorkOrderFindForm } from '../../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openWorkCenterFindForm } from '../../../../common/workCenterFind/workCenterFind.controller';
import { openDefectLocationFindForm } from '../../../../common/defectLocationFindForm/defectLocationFindForm.controller';
import { openLoginIdFindForm } from '../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { downloadFileFromServer } from '../../../../common/downloadFile/downloadFile.controller';

class ncReportsAgingController extends ncReportsController {
    constructor(ncReportsAgingService, dataService, $state, ncreportsdomain, $stateParams, $q, $scope, $timeout) {
        super('ncReportsAging', dataService, ncreportsdomain, ncReportsAgingService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = ncreportsdomain;
        this.ncReportsAgingService = ncReportsAgingService;
        this.record = {};
        this.setupReport();
        this.activate();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.workOrderMRUValues = this.dataService.getMRUList("workOrderMRU");
        this.commodityCodeMRUValues = this.dataService.getMRUList("commodityCodeMRU");
        this.receiverNumberMRUValues = this.dataService.getMRUList("receiverNumberMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        this.workCenterMRUValues = this.dataService.getMRUList("workCenterMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        this.ncNumberMRUValues = this.dataService.getMRUList("ncNumberMRU");

        let self = this;
        $scope.$on('tip:logout', () => {
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    activate() {
        this.ncTypes = [];
        this.setNcStatus();
        this.getNcTypes().done(() => {
            this.ncTypes = this.domain.activeNcTypes;
            this.record.ncType = this.domain.activeNcTypes;
        });
    }

    includeInactiveChanged() {
        if (this.record.includeInactive) {
            this.ncTypes = this.domain.allNcTypes;
            this.record.ncType = this.domain.allNcTypes;
        } else {
            this.ncTypes = this.domain.activeNcTypes;
            this.record.ncType = this.domain.activeNcTypes;
        }
    }

    validateDates(a, b) {
        const _MS_PER_DAY = 1000 * 60 * 60 * 24;
        const utc1 = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
        const utc2 = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());

        return Math.floor((utc2 - utc1) / _MS_PER_DAY);
    }

    triggerReport() {
        let dateDifference = this.validateDates(this.record.dateCreatedFrom, this.record.dateCreatedTo);
        console.log(dateDifference);
        if (dateDifference >= 0) {
            this.chooseDownloadReportType();
        } else {
            this.scope.$emit("SET_WARNING_MESS", "Enter valid date range");
            angular.element('#warningMess').modal('show');
        }
    }

    chooseDownloadReportType() {
        if (this.record.ncStatus && this.record.ncStatus.length > 0 && this.record.ncType && this.record.ncType.length > 0) {
            this.domain.downloadReportScope = this;
            angular.element('#downloadCommentsModel').modal('show');
        } else {
            this.scope.$emit("SET_WARNING_MESS", this.vari[0].PLEASE_ENTER_A_RECORD_STATUS_AND_NC_STATUS_BEFORE_CONTINUING);
            angular.element('#warningMess').modal('show');
            return;
        }
    }

    downloadReport () {
        angular.element('#downloadCommentsModel').modal('hide');
        downloadFileFromServer('PUT', 'nc/aging', this.prepParamsForReport());
    }

    // constructDownloadForm () {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + 'nc/aging';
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

        let ncStatusLength = this.record.ncStatus != undefined ? this.record.ncStatus.length : 0;
        for (let i = 0; i < ncStatusLength; i++) {
            status.push(this.record.ncStatus[i].value);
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
            "ncType":              this.record.ncType,
            "dateCreatedFrom":     this.record.dateCreatedFrom,
            "dateCreatedTo":       this.record.dateCreatedTo,
            "ncNumber":            this.record.ncNumber != undefined ? this.record.ncNumber : "",
            "ncPn":                this.record.ncPn != undefined ? this.record.ncPn : "",
            "ncCommodity":         this.record.ncCommodity != undefined ? this.record.ncCommodity : "",
            "ncLocation":          this.record.ncLocation != undefined ? this.record.ncLocation : "",
            "whoModified":         this.record.whoModified != undefined ? this.record.whoModified : "",
            "ncDeptResp":          this.record.ncDeptResp != undefined ? this.record.ncDeptResp : "",
            "ncRecNum":            this.record.ncRecNum != undefined ? this.record.ncRecNum : "",
            "ncPo":                this.record.ncPo != undefined ? this.record.ncPo : "",
            "ncLn":                this.record.ncLn != undefined ? this.record.ncLn : null,
            "ncSupplier":          this.record.ncSupplier != undefined ? this.record.ncSupplier : "",
            "ncFactoryCode":       this.record.ncFactoryCode != undefined ? this.record.ncFactoryCode : "",
            "customerNumber":      this.record.customerNumber != undefined ? this.record.customerNumber : "",
            "ncContract":          this.record.ncContract != undefined ? this.record.ncContract : "",
            "ncProject":           this.record.ncProject != undefined ? this.record.ncProject : "",
            "ncPriority":          this.record.ncPriority != undefined ? this.record.ncPriority : "",
            "ncProgramcode":       this.record.ncProgramcode != undefined ? this.record.ncProgramcode : "",
            "workOrder":           this.record.workOrder != undefined ? this.record.workOrder : "",
            "workCenter":          this.record.workCenter != undefined ? this.record.workCenter : "",
            "ncStatus":            status,
            "reportOption":        this.record.reportOption,
            "groupBy":             this.record.groupBy,
            "includeInactive":     this.record.includeInactive,
            "showSqlQuery":        this.record.showSqlQuery,
            "businessUnit":        this.userData.businessUnit,
            "isReportTypePDF":     this.domain.reportType.value == "PDF" ? true : false,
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
        this.record.ncContract = null;
        this.record.ncProject = null;
        this.record.ncPriority = null;
        this.record.ncProgramcode = null;
        this.record.workOrder = null;
        this.record.workCenter = null;
        this.record.ncStatus = null;
        this.record.paretoOption = null;
        this.record.groupBy = null;
        this.record.reportOption = null;
        this.hasSetNcStatus = false;
        this.record.includeInactive = null;
        this.record.showSqlQuery = null;
        this.setupReport();
        this.setNcStatus();
    }

    setupReport() {
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180);
        this.record.dateCreatedFrom = fromDate;
        this.record.groupBy = "department";
        this.record.reportOption = "R";
        this.record.includeInactive = false;
        this.record.showSqlQuery = false;
        this.domain.reportType = { 'value': 'PDF', 'text': this.vari[0].PDF_FILE };
        if (this.userData.restrictCustomer) {
            this.record.customerNumber = this.userData.restrictCustomer;
        }
    }

    setNcStatus() {
        this.hasSetNcStatus = true;
        this.record.ncStatus = [
            { "value": 'NEW', "text": '{{vm.vari[0].NEW_MULTI_SELECT}}' },
            { "value": 'SPR', "text": '{{vm.vari[0].SPR_STATUS_MULTI_SELECT}}' },
            { "value": 'WCA', "text": '{{vm.vari[0].WCA_MULTI_SELECT}}' },
            { "value": 'WPD', "text": '{{vm.vari[0].WPD_MULTI_SELECT}}' },
            { "value": 'WD', "text": '{{vm.vari[0].WD_MULTI_SELECT}}' },
            { "value": 'WA', "text": '{{vm.vari[0].WA_MULTI_SELECT}}' },
            { "value": 'WCL', "text": '{{vm.vari[0].WCL_MULTI_SELECT}}' },
        ];
    }

    clearNcStatus() {
        this.hasSetNcStatus = false;
        this.record.ncStatus = null;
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
        this.record.ncRecNum = selectedRow.receiverNum;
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

    openDefectLocationFindForm () {
        angular.element( '#defectLocationQuery' ).modal( 'show' );
        openDefectLocationFindForm( this );
    }

    defectLocationFindFormGridClickOK ( selectedRow ) {
        angular.element( '#defectLocationQuery' ).modal( 'hide' );
        this.record.ncLocation = selectedRow.defectLocation;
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
}

export default ncReportsAgingController;
