// LINT_TAG 770A0DFEF3EA2B8BC02140D8AA44ECFC186D6CBAFF6FC2E82C0C3E04A8002312
'use strict';
import $log from 'hlog';
import caReportsController from '../caReports.controller';
import { openPoNumberFindForm } from '../../../../common/poNumberFindForm/poNumberFindForm.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProgramFindForm } from '../../../../common/programFindForm/programFindForm.controller';
import { openFactoryFindForm } from '../../../../common/factoryFindForm/factoryFindForm.controller';
import { openProjectFindForm } from '../../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../../common/contractFindForm/contractFindForm.controller';
import { openCommodityFindForm } from '../../../../common/commodityFindForm/commodityFindForm.controller';
import { openSupplierFindForm } from '../../../../common/supplierFindForm/supplierFindForm.controller';
import { openCustomerFindForm } from '../../../../common/customerFindForm/customerFindForm.controller';
import { openWorkCenterFindForm } from '../../../../common/workCenterFind/workCenterFind.controller';
import { openPersonApprovalGroupModal } from '../../../../common/reassigneeFindForm/reassigneeFindForm.controller';

class caReportsActionPendingController extends caReportsController {
    constructor(caReportsActionPendingService, dataService, $state, careportsdomain, $stateParams, $q, $scope, $timeout) {
        super('caReportsActionPending', dataService, careportsdomain, caReportsActionPendingService, $state, $stateParams, $q, $scope, $timeout);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = careportsdomain;
        this.caReportsActionPendingService = caReportsActionPendingService;
        this.setupReport();
        this.activate();
    }

    activate() {
        this.caNumberMRUValues = this.dataService.getMRUList('caNumberMRU');
        this.partNumberMRUValues = this.dataService.getMRUList('partNumberMRU');
        this.commodityCodeMRUValues = this.dataService.getMRUList('commodityCodeMRU');
        this.poNumberMRUValues = this.dataService.getMRUList('poNumberMRU');
        this.locationMRUValues = this.dataService.getMRUList('locationMRU');
        this.supplierMRUValues = this.dataService.getMRUList('supplierMRU');
        this.customerNumberMRUValues = this.dataService.getMRUList('customerNumberMRU');
        this.contractMRUValues = this.dataService.getMRUList('contractMRU');
        this.factoryCodeMRUValues = this.dataService.getMRUList('factoryCodevMRU');
        this.assignedToMRUValues = this.dataService.getMRUList('assignedToMRU');
        this.projectMRUValues = this.dataService.getMRUList('projectMRU');
        this.programCodeMRUValues = this.dataService.getMRUList('programCodeMRU');
        this.workCenterMRUValues = this.dataService.getMRUList('workCenterMRU');
        this.caTypes = [];
        this.getCaTypes().done(() => {
            this.caTypes = this.domain.activeCaTypes;
            this.record.caType = this.caTypes;
        });
    }

    includeInactiveChanged() {
        if (this.record.includeInactive == "T") {
            this.caTypes = this.domain.allCaTypes;
            this.record.caType = this.domain.allCaTypes;
        } else {
            this.caTypes = this.domain.activeCaTypes;
            this.record.caType = this.domain.activeCaTypes;
        }
    }

    validateDates(a, b) {
        const _MS_PER_DAY = 1000 * 60 * 60 * 24;
        const utc1 = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
        const utc2 = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());

        return Math.floor((utc2 - utc1) / _MS_PER_DAY);
    }

    triggerReport() {
        this.domain.downloadReportScope = this;
        let dateDifference = this.validateDates(this.record.dateCreatedFrom, this.record.dateCreatedTo);
        console.log(dateDifference);
        if (!this.record.caType || this.record.caType.length == 0) {
            this.warningMessage = this.vari[0].PLEASE_SELECT_ATLEAST_ONE_CA_TYPE;
            angular.element("#warningMessCaActionPending").modal("show");
            return;
        } else if (dateDifference < 0) {
            this.scope.$emit("SET_WARNING_MESS", "Enter valid date range");
            angular.element('#warningMess').modal('show');
        } else {
            this.updateMRUs();
            angular.element('#downloadCommentsModel').modal('show');
        }
    }

    downloadReport () {
        var params = this.prepParamsForReport();
        if (params) {
            this.dataService.printCaReportsActionPending(params).then(result => {
                var contentDispositionHeader = result.headers('Content-Disposition');
                var fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
                var file = new Blob([ result.data ], { "type": 'octet/stream' });
                let dllink = document.createElement('a');
                dllink.href = window.URL.createObjectURL(file);
                dllink.setAttribute("download", fileName);
                document.body.appendChild(dllink);
                dllink.click();
                document.body.removeChild(dllink);
                this.domain.downloadReportScope = undefined;
                angular.element('#downloadCommentsModel').modal('hide');
            });
        }
    }

    constructDownloadForm () {
        this.API_BASE_URL = this.dataService.API_BASE_URL;
        var url = this.API_BASE_URL + 'ca/actionPending';
        var form = document.createElement( "form" );
        form.method = "POST";
        form.action = url;
        form.encoding = "application/x-www-form-urlencoded";

        if (this.addFieldsToDownloadForm( form )) {
            document.body.appendChild( form );

            return form;
        } else {
            return null;
        }
    }

    addFieldsToDownloadForm ( form ) {
        let params = this.prepParamsForReport();
        if (!params) {
            return false;
        }

        Object.keys( params ).forEach( function ( key ) {
            var value = params[key];

            var hiddenField = document.createElement( "input" );
            hiddenField.setAttribute( "type", "hidden" );
            hiddenField.setAttribute( "name", key );
            hiddenField.setAttribute( "value", value );

            form.appendChild( hiddenField );
        } );
        return true;
    }

    warningClickOk() {
        angular.element("#warningMessCaActionPending").modal("hide");
    }

    updateMRUs () {
        if (this.record.caPn) {
            this.dataService.addMRUEntry('partNumberMRU', this.record.caPn);
        }
        if (this.record.caSupplier) {
            this.dataService.addMRUEntry('supplierMRU', this.record.caSupplier);
        }
        if (this.record.caContract) {
            this.dataService.addMRUEntry('contractMRU', this.record.caContract);
        }
        if (this.record.caWhoResp) {
            this.dataService.addMRUEntry('assignedToMRU', this.record.caWhoResp);
        }
        if (this.record.caProject) {
            this.dataService.addMRUEntry('projectMRU', this.record.caProject);
        }
        if (this.record.caProgramcode) {
            this.dataService.addMRUEntry('programCodeMRU', this.record.caProgramcode);
        }
        if (this.record.canumber) {
            this.dataService.addMRUEntry('caNumberMRU', this.record.canumber);
        }
        if (this.record.caCommodity) {
            this.dataService.addMRUEntry('commodityCodeMRU', this.record.caCommodity);
        }
        if (this.record.caPo) {
            this.dataService.addMRUEntry('poNumberMRU', this.record.caPo);
        }
        if (this.record.caLocation) {
            this.dataService.addMRUEntry('locationMRU', this.record.caLocation);
        }
        if (this.record.customerNumber) {
            this.dataService.addMRUEntry('customerNumberMRU', this.record.customerNumber);
        }
        if (this.record.caFactoryCode) {
            this.dataService.addMRUEntry('factoryCodevMRU', this.record.caFactoryCode);
        }
        if (this.record.workCenter) {
            this.dataService.addMRUEntry('workCenterMRU', this.record.workCenter);
        }
    }

    prepParamsForReport () {
        let status = [];
        for (let i = 0; i < this.record.caStatus.length; i++) {
            status.push(this.record.caStatus[i].value);
        }
        let params = {
            "caTypes":            this.record.caType,
            "dateCreatedFrom":    this.record.dateCreatedFrom ? this.dateToFrmtDate(this.record.dateCreatedFrom) : this.record.dateCreatedFrom,
            "dateCreatedTo":      this.record.dateCreatedTo ? this.dateToFrmtDate(this.record.dateCreatedTo) : this.record.dateCreatedTo,
            //dateCreatedFrom: this.record.dateCreatedFrom ? this.dateToFrmtDate(this.record.dateCreatedFrom) : null,
            //dateCreatedTo: this.record.dateCreatedTo ? this.dateToFrmtDate(this.record.dateCreatedTo) : null,
            "caNumber":           this.record.caNumber != undefined ? this.record.caNumber : "",
            "caSupplierPn":       this.record.caSupplierPn != undefined ? this.record.caSupplierPn : "",
            "caPn":               this.record.caPn != undefined ? this.record.caPn : "",
            "caCommodity":        this.record.caCommodity != undefined ? this.record.caCommodity : "",
            "caPartStandardCost": this.record.caPartStandardCost != undefined ? this.record.caPartStandardCost : "",
            "caLocation":         this.record.caLocation != undefined ? this.record.caLocation : "",
            "caWhoResp":          this.record.caWhoResp != undefined ? this.record.caWhoResp : "",
            "caPo":               this.record.caPo != undefined ? this.record.caPo : "",
            "caSupplier":         this.record.caSupplier != undefined ? this.record.caSupplier : "",
            "caFactoryCode":      this.record.caFactoryCode != undefined ? this.record.caFactoryCode : "",
            "customerNumber":     this.record.customerNumber != undefined ? this.record.customerNumber : "",
            "caContract":         this.record.caContract != undefined ? this.record.caContract : "",
            "caProject":          this.record.caProject != undefined ? this.record.caProject : "",
            "caPriority":         this.record.caPriority != undefined ? this.record.caPriority : "",
            "caProgramcode":      this.record.caProgramcode != undefined ? this.record.caProgramcode : "",
            "workCenter":         this.record.workCenter != undefined ? this.record.workCenter : "",
            "caStatus":           status,
            "reportOption":       this.record.reportOption,
            "showSqlQuery":       this.record.showSqlQuery,
            "includeInactive":    this.record.includeInactive,
            "businessUnit":       this.userData.businessUnit,
            "isReportTypePDF":    this.domain.reportType.value == "EXCEL" ? false : true
        };

        if (this.record.caLn != undefined && this.record.caLn != null) {
            params.caLn = this.record.caLn;
        }

        return params;
    }

    resetFields() {
        this.record.caNumber = null;
        this.record.caPo = null;
        this.record.caLn = null;
        this.record.caSupplier = null;
        this.record.caSupplierPn = null;
        this.record.caPn = null;
        this.record.caCommodity = null;
        this.record.caPartStandardCost = null;
        this.record.caWhoResp = null;
        this.record.caFactoryCode = null;
        this.record.caLocation = null;
        this.record.customerNumber = null;

        this.record.caContract = null;
        this.record.caProject = null;
        this.record.caPriority = null;
        this.record.caProgramcode = null;
        this.record.workCenter = null;
        this.record.reportOption = null;
        this.record.includeInactive = null;
        this.record.showSqlQuery = null;
        this.setupReport();
    }

    setupReport() {
        this.record = [];
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180);
        this.record.dateCreatedFrom = fromDate;
        this.record.reportOption = "A";
        this.record.includeInactive = "F";
        this.record.showSqlQuery = "F";
        this.domain.reportType = { 'value': 'PDF', 'text': this.vari[0].PDF_FILE };
        this.record.caStatus = [
            { "value": 'WFL', "text": '{{vm.vari[0].WFL_MULTI_SELECT}}' }
        ];
        if (this.userData.restrictCustomer) {
            this.record.customerNumber = this.userData.restrictCustomer;
        }
        this.includeInactiveChanged();
    }

    openLocationFindForm() {
        angular.element('#locationQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "CA";
        openLocationFindForm(this, findFormParams, false);
    }

    locationFindFormGridClickOK(selectedRow) {
        angular.element('#locationQuery').modal('hide');
        if (selectedRow && selectedRow[0] && selectedRow[0].locateCode) {
            this.record.caLocation = selectedRow[0].locateCode;
        }
    }

    openPartFind () {
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (rowData && rowData[0] && rowData[0].partNumber) {
            this.record.caPn = rowData[0].partNumber;
        }
    }

    openProgramFindForm () {
        angular.element( '#programQuery' ).modal( 'show' );
        openProgramFindForm( this );
    }

    programFindFormGridClickOK ( selectedRow ) {
        angular.element( '#programQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0] && selectedRow[0].programCode) {
            this.record.caProgramcode = selectedRow[0].programCode;
        }
    }

    openFactoryFindForm () {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this );
    }

    factoryFindFormGridClickOK ( selectedRow ) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0] && selectedRow[0].factoryCode) {
            this.record.caFactoryCode = selectedRow[0].factoryCode;
        }
    }

    openProjectFindForm () {
        angular.element( '#projectQuery' ).modal( 'show' );
        openProjectFindForm( this );
    }

    projectFindFormGridClickOK ( selectedRow ) {
        angular.element( '#projectQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0] && selectedRow[0].project) {
            this.record.caProject = selectedRow[0].project;
            this.record.caContract = selectedRow[0].contract;
            this.record.caPriority = selectedRow[0].priorityRating;
        }
    }

    openContractFindForm () {
        angular.element( '#contractQuery' ).modal( 'show' );
        openContractFindForm( this );
    }

    contractFindFormGridClickOK ( selectedRow ) {
        angular.element( '#contractQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0] && selectedRow[0].contract) {
            this.record.caContract = selectedRow[0].contract;
        }
    }

    openCommodityFindForm () {
        angular.element( '#commodityQuery' ).modal( 'show' );
        openCommodityFindForm( this );
    }

    commodityFindFormGridClickOK ( selectedRow ) {
        angular.element( '#commodityQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0] && selectedRow[0].commRefNum) {
            this.record.caCommodity = selectedRow[0].commRefNum;
        }
    }

    openPoNumberFindForm () {
        angular.element( '#poNumberQuery' ).modal( 'show' );
        openPoNumberFindForm( this );
    }

    poNumberFindFormGridClickOK ( selectedRow ) {
        angular.element( '#poNumberQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0] && selectedRow[0].poNumber) {
            this.record.caPo = selectedRow[0].poNumber;
        }
    }

    openSupplierFindForm () {
        angular.element( '#supplierQuery' ).modal( 'show' );
        openSupplierFindForm( this );
    }

    supplierFindFormGridClickOK ( selectedRow ) {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow.supplierNumber) {
            this.record.caSupplier = selectedRow.supplierNumber;
        }
    }

    openCustomerFindForm () {
        angular.element( '#customerQuery' ).modal( 'show' );
        openCustomerFindForm( this );
    }

    customerFindFormGridClickOK ( selectedRow ) {
        angular.element( '#customerQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0] && selectedRow[0].customer) {
            this.record.customerNumber = selectedRow[0].customer;
        }
    }

    openWorkCenterFindForm () {
        angular.element( '#workCenterQuery' ).modal( 'show' );
        openWorkCenterFindForm( this );
    }

    workCenterFindFormGridClickOK ( selectedRow ) {
        angular.element( '#workCenterQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow.workCenter) {
            this.record.workCenter = selectedRow.workCenter;
        }
    }

    openPersonApprovalGroupFindForm() {
        openPersonApprovalGroupModal(this, 'LOGIN_OR_APPROVAL_GROUP', false, false);
    }

    approvalGroupFindFormGridClickOK(selectedRow) {
        angular.element('#findAssigneeModel').modal('hide');
        if (selectedRow && selectedRow[0]) {
            if (selectedRow[0].apprGrp || selectedRow[0].description) {
                this.record.caWhoResp = selectedRow[0].apprGrp;
            } else if (selectedRow[0].loginId) {
                this.record.caWhoResp = selectedRow[0].loginId;
            }
        }
    }
}

export default caReportsActionPendingController;
