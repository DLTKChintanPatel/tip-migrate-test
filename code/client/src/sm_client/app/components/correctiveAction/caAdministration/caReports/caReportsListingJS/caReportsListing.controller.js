// LINT_TAG 70852C8A9887FF2966BC912FE6D21B7A15878BABA9C096FE2A0F17C6035F22C6
'use strict';
import $log from 'hlog';
import caReportsController from '../caReports.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProgramFindForm } from '../../../../common/programFindForm/programFindForm.controller';
import { openFactoryFindForm } from '../../../../common/factoryFindForm/factoryFindForm.controller';
import { openProjectFindForm } from '../../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../../common/contractFindForm/contractFindForm.controller';
import { openCommodityFindForm } from '../../../../common/commodityFindForm/commodityFindForm.controller';
import { openPoNumberFindForm } from '../../../../common/poNumberFindForm/poNumberFindForm.controller';
import { openSupplierFindForm } from '../../../../common/supplierFindForm/supplierFindForm.controller';
import { openCustomerFindForm } from '../../../../common/customerFindForm/customerFindForm.controller';
import { openWorkCenterFindForm } from '../../../../common/workCenterFind/workCenterFind.controller';
import { openPersonApprovalGroupModal } from '../../../../common/reassigneeFindForm/reassigneeFindForm.controller';
import { downloadFileFromServer } from '../../../../common/downloadFile/downloadFile.controller';

class caReportsListingController extends caReportsController {
    constructor(caReportsListingService, dataService, $state, careportsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('caReportsListing', dataService, careportsdomain, caReportsListingService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = careportsdomain;
        this.caReportsListingService = caReportsListingService;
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
        // TODO: Need to check whether MRU exist
        // this.supplierPartNumberMRUValues = this.dataService.getMRUList('supplierPartNumberMRU');
        this.customerNumberMRUValues = this.dataService.getMRUList('customerNumberMRU');
        this.contractMRUValues = this.dataService.getMRUList('contractMRU');
        this.factoryCodeMRUValues = this.dataService.getMRUList('factoryCodeMRU');
        this.assignedToMRUValues = this.dataService.getMRUList('assignedToMRU');
        this.projectMRUValues = this.dataService.getMRUList('projectMRU');
        this.programCodeMRUValues = this.dataService.getMRUList('programCodeMRU');
        this.workCenterMRUValues = this.dataService.getMRUList('workCenterMRU');
        this.caTypes = [];
        this.getCaTypes().done(() => {
            this.caTypes = this.domain.activeCaTypes;
            this.record.caType = this.domain.activeCaTypes;
        });
    }

    includeInactiveChanged() {
        if (this.record.includeInactive) {
            this.caTypes = this.domain.allCaTypes;
            this.record.caType = this.domain.allCaTypes;
        } else {
            this.caTypes = this.domain.activeCaTypes;
            this.record.caType = this.domain.activeCaTypes;
        }
    }

    chooseDownloadReportType() {
        this.fillUpFromToDatesIfNull(this.record, "dateCreatedFrom", "dateCreatedTo");
        if (this.validateDates(this.record.dateCreatedFrom, this.record.dateCreatedTo, '#dateFrom')) {
            this.domain.downloadReportScope = this;
            angular.element('#downloadCommentsModel').modal('show');
        }
    }

    downloadReport() {
        this.updateMRUs();
        this.performDownloadReport();
    }

    performDownloadReport () {
        angular.element('#downloadCommentsModel').modal('hide');
        downloadFileFromServer('PUT', 'ca/listingReport', this.prepParamsForReport());
        this.domain.downloadReportScope = undefined;
    }

    // constructDownloadForm () {
    //     this.API_BASE_URL = this.dataService.API_BASE_URL;
    //     var url = this.API_BASE_URL + 'ca/listingReport';
    //     var form = document.createElement( "form" );
    //     form.method = "POST";
    //     form.action = url;
    //     form.encoding = "application/x-www-form-urlencoded";

    //     if (this.addFieldsToDownloadForm( form )) {
    //         document.body.appendChild( form );

    //         return form;
    //     } else {
    //         return null;
    //     }
    // }

    // addFieldsToDownloadForm ( form ) {
    //     let params = this.prepParamsForReport();
    //     if (!params) {
    //         return false;
    //     }

    //     Object.keys( params ).forEach( function ( key ) {
    //         var value = params[key];

    //         var hiddenField = document.createElement( "input" );
    //         hiddenField.setAttribute( "type", "hidden" );
    //         hiddenField.setAttribute( "name", key );
    //         hiddenField.setAttribute( "value", value );

    //         form.appendChild( hiddenField );
    //     } );
    //     return true;
    // }

    warningClickOk() {
        angular.element("#warningMessCaListing").modal("hide");
    }

    updateMRUs () {
        if (this.record.caPn) {
            this.dataService.addMRUEntry('partNumberMRU', this.record.caPn);
        }
        if (this.record.caSupplier) {
            this.dataService.addMRUEntry('supplierMRU', this.record.caSupplier);
        }
        // TODO: Need to check whether MRU exists
        // if (this.record.caSupplierPartNumber) {
        //     this.dataService.addMRUEntry('supplierPartNumberMRU', this.record.caSupplierPartNumber);
        // }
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
        if (this.record.caNumber) {
            this.dataService.addMRUEntry('caNumberMRU', this.record.caNumber);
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
            this.dataService.addMRUEntry('factoryCodeMRU', this.record.caFactoryCode);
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

        if (!this.record.caType || this.record.caType.length == 0) {
            this.warningMessage = this.vari[0].PLEASE_SELECT_ATLEAST_ONE_CA_TYPE;
            angular.element("#warningMessCaListing").modal("show");
            return;
        }
        if (status.length == 0) {
            this.warningMessage = this.vari[0].SELECT_AT_LEAST_ONE_STATUS;
            angular.element("#warningMessCaListing").modal("show");
            return;
        }
        let params = {
            "caTypes":              this.record.caType,
            "canumber":             this.record.caNumber != undefined ? this.record.caNumber : "",
            "caPn":                 this.record.caPn != undefined ? this.record.caPn : "",
            "caCommodity":          this.record.caCommodity != undefined ? this.record.caCommodity : "",
            "caLocation":           this.record.caLocation != undefined ? this.record.caLocation : "",
            "caWhoResp":            this.record.caWhoResp != undefined ? this.record.caWhoResp : "",
            "caPo":                 this.record.caPo != undefined ? this.record.caPo : "",
            "caSupplier":           this.record.caSupplier != undefined ? this.record.caSupplier : "",
            "caSupPn":              this.record.caSupplierPartNumber != undefined ? this.record.caSupplierPartNumber : "",
            "factoryCode":          this.record.caFactoryCode != undefined ? this.record.caFactoryCode : "",
            "customerNumber":       this.record.customerNumber != undefined ? this.record.customerNumber : "",
            "caContract":           this.record.caContract != undefined ? this.record.caContract : "",
            "caProject":            this.record.caProject != undefined ? this.record.caProject : "",
            "caPriority":           this.record.caPriority != undefined ? this.record.caPriority : "",
            "caProgramcode":        this.record.caProgramcode != undefined ? this.record.caProgramcode : "",
            "workCenter":           this.record.workCenter != undefined ? this.record.workCenter : "",
            "caStatuses":           status,
            "includeInactive":      this.record.includeInactive,
            "showSqlQueryOnReport": this.record.showSqlQueryOnReport,
            "businessUnit":         this.userData.businessUnit,
            "exportType":           this.domain.reportType.value,
            "supplierSiteCodeMap":  this.userData.supplierSiteCodeMap
        };

        if (this.record.caLn != undefined && this.record.caLn != null) {
            params.caLn = this.record.caLn;
        }

        if (this.record.caPartStandardCost != undefined && this.record.caPartStandardCost != null) {
            params.partStdCost = this.record.caPartStandardCost;
        }

        if (this.record.dateCreatedFrom != undefined && this.record.dateCreatedFrom != null) {
            params.caDateCreatFrom = this.dateToFrmtDate(this.record.dateCreatedFrom);
        }
        if (this.record.dateCreatedTo != undefined && this.record.dateCreatedTo != null) {
            params.caDateCreatTo = this.dateToFrmtDate(this.record.dateCreatedTo);
        }

        return params;
    }

    setupReport() {
        this.record = [];
        this.record.dateCreatedTo = new Date();
        let fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - 180);
        this.record.dateCreatedFrom = fromDate;
        this.record.showSqlQueryOnReport = false;
        this.record.includeInactive = false;
        this.record.caStatus = [
            { "value": 'NEW', "text": '{{vm.vari[0].NEW_CA_MULTI_SELECT}}' },
            { "value": 'WCA', "text": '{{vm.vari[0].WCA_MULTI_SELECT}}' },
            { "value": 'WA', "text": '{{vm.vari[0].WA_MULTI_SELECT}}' },
            { "value": 'WFL', "text": '{{vm.vari[0].WFL_MULTI_SELECT}}' },
            { "value": 'WCL', "text": '{{vm.vari[0].WCL_MULTI_SELECT}}' },
            { "value": 'CLS', "text": '{{vm.vari[0].CLS_MULTI_SELECT}}' },
            { "value": 'VD', "text": '{{vm.vari[0].VD_MULTI_SELECT}}' }
        ];
        this.domain.reportType = { "value": 'PDF', "text": '{{vm.vari[0].PDF_FILE}}' };
        if (this.userData.restrictCustomer) {
            this.record.customerNumber = this.userData.restrictCustomer;
        }
        this.includeInactiveChanged();
    }

    allOpenCaStatus() {
        this.record.caStatus = [
            { "value": 'NEW', "text": '{{vm.vari[0].NEW_CA_MULTI_SELECT}}' },
            { "value": 'WCA', "text": '{{vm.vari[0].WCA_MULTI_SELECT}}' },
            { "value": 'WA', "text": '{{vm.vari[0].WA_MULTI_SELECT}}' },
            { "value": 'WFL', "text": '{{vm.vari[0].WFL_MULTI_SELECT}}' },
            { "value": 'WCL', "text": '{{vm.vari[0].WCL_MULTI_SELECT}}' }
        ];
    }

    clearCaStatus() {
        this.record.caStatus = [];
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

export default caReportsListingController;
