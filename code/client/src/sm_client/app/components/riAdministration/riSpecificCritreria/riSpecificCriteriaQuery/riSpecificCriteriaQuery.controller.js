// LINT_TAG 72E60CEE31DE55D30E9BBA475C1F0A2252D4D7AAAC86887950EF2C40C345AC61
'use strict';
import $log from 'hlog';
import SpecificCriteriaController from '../riSpecificCriteria.controller';
import GridController from '../../../grid/grid.controller';
import { openOperationFindForm } from '../../../common/operationFindForm/operationFindForm.controller';
import { openProcessCodeFindForm } from '../../../common/processCodeFindForm/processCodeFindForm.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';
import { openManufacturerFindForm } from '../../../common/manufacturerFindForm/manufacturerFindForm.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class RiSpecificCriteriaQueryController extends SpecificCriteriaController {
    constructor(riSpecificCriteriaQueryService, dataService, $state, rispecificcriteriadomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('riSpecificCriteriaQuery', dataService, rispecificcriteriadomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService,  $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain = rispecificcriteriadomain;
        this.riSpecificCriteriaQueryService = riSpecificCriteriaQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }
        this.userData = this.dataService.getUser().getUserData();
        this.partNumberMRUValues = this.dataService.getMRUList("partNumberMRU");
        this.customerNumberMRUValues = this.dataService.getMRUList("customerNumberMRU");
        this.supplierMRUValues = this.dataService.getMRUList("supplierMRU");
        var self = this;
        // this.critStatusArray =['','A','W','N'];
        this.accountabilityArray = [ "", "C", "P", "F", "A" ];
        $scope.$on( 'tip:logout', () => {
            $log.info("riSpecificCriteriaQuery tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on('LANGUAGE_READY', function (event, arg) {
            this.vari = this.dataService.returnLanguage();
        }, this);

        this.setReadOnlyFlags();

        this.initializeVariables();
        this.domain.setCurrentGridResults(this.domain.criteriaGridData);
    }

    initializeVariables() {
        this.siteCodeList = [];

        this.domain.queryObject.active = true;
        this.domain.queryObject.revisionRequired = undefined;
        this.domain.queryObject.supplierNumber = "";
        this.domain.queryObject.siteCode = "";
        this.domain.queryObject.manufacturer = "";
        this.domain.queryObject.poNumber = "";
        this.domain.queryObject.poLine = null;
        this.domain.queryObject.accountability = "";
        this.domain.queryObject.critCode = "";
        this.domain.queryObject.operationCode = "";
        this.domain.queryObject.stepOrderSub = undefined;
        this.domain.queryObject.partNumber = "";
        this.domain.queryObject.defectLocation = "";
        this.domain.queryObject.customer = "";
        this.domain.queryObject.revisedBy = "";
        this.domain.queryObject.skillLevel = "";
        this.domain.queryObject.stepOrder = undefined;
        this.domain.queryObject.processCode = "";
        this.domain.queryObject.partRevision = "";
        this.domain.queryObject.refrenceLocation = "";
        this.domain.queryObject.approvedBy = "";
        this.domain.queryObject.completedBy = "";
        this.domain.queryObject.critStatus = '';
        this.domain.queryObject.dateRevisedFrom = null;
        this.domain.queryObject.dateRevisedTo = null;
        this.domain.queryObject.dateApproved = null;
        this.domain.queryObject.dateCompleted = null;
        this.domain.queryObject.machineDataDeviceId = null;
        this.domain.usingChildren = false;

        // this.domain.deleteDisable = true;
        // this.domain.createNewDisable = true;
        this.domain.saveDataDisable = true;
    }

    performQuery() {
        if (this.domain.queryObject.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.queryObject.partNumber);
        }
        if (this.domain.queryObject.customer) {
            this.dataService.addMRUEntry('customerNumberMRU', this.domain.queryObject.customer);
        }
        if (this.domain.queryObject.supplierNumber) {
            this.dataService.addMRUEntry('supplierMRU', this.domain.queryObject.supplierNumber);
        }
        let params = {
            "rStatus":             this.domain.queryObject.active ? 'A' : 'I',
            "critCode":            this.domain.queryObject.critCode,
            "supplier":            this.domain.queryObject.supplierNumber,
            "siteCode":            this.domain.queryObject.siteCode,
            "manufacturer":        this.domain.queryObject.manufacturer,
            "poNumber":            this.domain.queryObject.poNumber,
            "poLine":              this.domain.queryObject.poLine,
            "accountability":      this.domain.queryObject.accountability,
            "operationCode":       this.domain.queryObject.operationCode,
            "stepOrderSub":        this.domain.queryObject.stepOrderSub,
            "partNumber":          this.domain.queryObject.partNumber,
            "defectLocation":      this.domain.queryObject.defectLocation,
            "customer":            this.domain.queryObject.customer,
            "revisedBy":           this.domain.queryObject.revisedBy,
            "skillLevel":          this.domain.queryObject.skillLevel,
            "stepOrder":           this.domain.queryObject.stepOrder,
            "processCode":         this.domain.queryObject.processCode,
            "partRevision":        this.domain.queryObject.partRevision,
            "refrenceLocation":    this.domain.queryObject.refrenceLocation,
            "revisionRequired":    (this.domain.queryObject.revisionRequired == true || this.domain.queryObject.revisionRequired == false) ? ((this.domain.queryObject.revisionRequired == true) ? "T" : "F") : undefined,
            "criteriaStatus":      this.domain.queryObject.criteriaStatus,
            "approvedBy":          this.domain.queryObject.approvedBy,
            "completedBy":         this.domain.queryObject.completedBy,
            "businessUnit":        this.userData.businessUnit,
            "critStatus":          this.domain.queryObject.critStatus,
            "dateRevisedFrom":     this.domain.queryObject.dateRevisedFrom ? this.dateToFrmtDate(this.domain.queryObject.dateRevisedFrom) : this.domain.queryObject.dateRevisedFrom,
            "dateRevisedTo":       this.domain.queryObject.dateRevisedTo ? this.dateToFrmtDate(this.domain.queryObject.dateRevisedTo) : this.domain.queryObject.dateRevisedTo,
            "dateApproved":        this.domain.queryObject.dateApproved ? this.dateToFrmtDate(this.domain.queryObject.dateApproved) : this.domain.queryObject.dateApproved,
            "dateCompleted":       this.domain.queryObject.dateCompleted ? this.dateToFrmtDate(this.domain.queryObject.dateCompleted) : this.domain.queryObject.dateCompleted,
            "machineDataDeviceId": this.domain.queryObject.machineDataDeviceId,
            "queryLbu":            this.domain.usingChildren
        };
        this.riSpecificCriteriaQueryService.getRiSpecificCriteriaList(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#specCriteriaQueryWarningModal").modal("show");
            } else {
                this.domain.clear();
                this.domain.criteriaGridData = data.riSpecCritList;
                this.domain.newQueryExecuted = true;
                this.domain.modifiedCritRecord = null;
                // this.domain.clear();
                this.$state.go( 'app.rispecificcriteria.rispecificcriterialist' );
            }
        });
    }

    clear() {
        this.initializeVariables();
    }

    openOperationFind () {
        let findFormParams = {};
        findFormParams.appliesTo = [];
        findFormParams.appliesTo.push( "APPLIES_TO_IP" );
        openOperationFindForm( this, findFormParams );
        angular.element( '#OperationFind' ).modal( 'show' );
    }

    selectOperationFind ( rowData ) {
        angular.element( '#OperationFind' ).modal( 'hide' );
        this.domain.queryObject.operationCode = rowData[0].operationCode;
    }

    openProcessCodeFindForm () {
        angular.element( '#processCodeQuery' ).modal( 'show' );
        openProcessCodeFindForm( this );
    }

    processCodeFindFormGridClickOK ( selectedRow ) {
        angular.element( '#processCodeQuery' ).modal( 'hide' );
        this.domain.queryObject.processCode = selectedRow[0].processCode;
    }

    openPartFind () {
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        this.domain.queryObject.partNumber = rowData[0].partNumber;
    }

    openCustomerFindForm () {
        angular.element( '#customerQuery' ).modal( 'show' );
        openCustomerFindForm( this );
    }

    customerFindFormGridClickOK ( selectedRow ) {
        angular.element( '#customerQuery' ).modal( 'hide' );
        this.domain.queryObject.customer = selectedRow[0].customer;
    }

    openSupplierFindModal() {
        angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
    }

    supplierFindFormGridClickOK(supplierRowData) {
        if (supplierRowData && supplierRowData.supplierNumber) {
            this.domain.queryObject.supplierNumber = supplierRowData.supplierNumber;
            this.updateSiteCode();
        }
    }

    openManufacturerFindForm () {
        angular.element('#manufacturerQuery').modal('show');
        openManufacturerFindForm(this);
    }

    manufacturerFindFormGridClickOK (selectedRow) {
        angular.element('#manufacturerQuery').modal('hide');
        if (selectedRow && selectedRow.length > 0 && selectedRow[0] && selectedRow[0].manufacturer) {
            this.domain.queryObject.manufacturer = selectedRow[0].manufacturer;
        }
    }

    openLoginIdFindForm () {
        angular.element("#loginIdQuery").modal("show");
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK (selectedRowData) {
        angular.element("#loginIdQuery").modal("hide");
        if (selectedRowData && selectedRowData[0].loginId) {
            this.domain.queryObject.revisedBy = selectedRowData[0].loginId;
        }
    }

    updateSiteCode () {
        if (this.domain.queryObject.supplierNumber) {
            this.siteCodeList = [];
            if (this.userData.activateSupplierBySiteCode) {
                this.validateSupplierAndGetSiteCodes();
            }
        }
    }

    validateSupplierAndGetSiteCodes () {
        if (this.domain.queryObject.supplierNumber) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.queryObject.supplierNumber
            };
            this.dataService.getSupplierName(params).then(data => {
                this.siteCodeList = data.data.siteCodeList ? data.data.siteCodeList : [];
                if (this.siteCodeList && this.domain.queryObject.siteCode && this.siteCodeList.indexOf(this.domain.queryObject.siteCode) < 0) {
                    this.domain.queryObject.siteCode = "";
                }
                this.siteCodeList.sort();
            });
        }
    }
}

export default RiSpecificCriteriaQueryController;
