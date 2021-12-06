// LINT_TAG DB25DF24265131950B56D0F7B6D56E8320F1D49C972ED4AD297E2531BB00857D
'use strict';
import $log from 'hlog';
import RiPriorityByInspectionController from './../riPriorityByInspection.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openSupplierFindForm } from '../../../../common/supplierFindForm/supplierFindForm.controller';
import { openReceiverFindForm } from '../../../../common/receiverFindForm/receiverFindForm.controller';
import { openPoNumberFindForm } from '../../../../common/poNumberFindForm/poNumberFindForm.controller';

class RiPriorityByInspectionQueryController extends RiPriorityByInspectionController {
    constructor(riPriorityByInspectionQueryService, dataService, $state, riprioritybyinspectiondomain, $stateParams, $q, $scope, $location, $timeout, riprioritybyinspectionservice) {
        super('riPriorityByInspectionQuery', dataService, riprioritybyinspectiondomain, riPriorityByInspectionQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.riPriorityByInspectionQueryService = riPriorityByInspectionQueryService;
        this.riPriorityByInspectionService = riprioritybyinspectionservice;
        this.parentScope = $scope.$parent.$parent.vm;
        this.siteCodes = [ '' ];
        this.inspStatuses = [ '', 'W', 'S', 'C' ];
        this.inspPriorities = [ '', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9' ];
        this.updateSiteCode();
        super.activate();
        this.domain = riprioritybyinspectiondomain;
        if (this.fromState && !this.fromState.includes('app.riprioritybyinspection')) {
            this.domain.clear();
        }
        this.warningMessage = "";
        this.partNumberMRUValues = this.dataService.getMRUList('partNumberMRU');
        this.supplierMRUValues = this.dataService.getMRUList('supplierMRU');
        this.poNumberMRUValues = this.dataService.getMRUList('poNumberMRU');
        this.receiverNumberMRUValues = this.dataService.getMRUList('receiverNumberMRU');
        $scope.$on('LANGUAGE_READY', (event, arg) => {
            this.vari = this.dataService.returnLanguage();
        });
    }

    performQuery() {
        this.updateMRUs();
        let params = {
            "businessUnit": this.userData.businessUnit,
            "receiverNum":  this.domain.query.receiverNum,
            "poNumber":     this.domain.query.poNumber,
            "lineNumber":   this.domain.query.lineNumber,
            "partNumber":   this.domain.query.partNumber,
            "supplier":     this.domain.query.supplier,
            "siteCode":     this.domain.query.siteCode,
            "inspPriority": this.domain.query.inspPriority,
            "inspStatus":   this.domain.query.inspStatus
        };
        this.riPriorityByInspectionQueryService.getRiPriorityByInspList(params).then(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#warningModal").modal("show");
            } else {
                if (data.riPriorityByInspList) {
                    this.domain.riPriorityByInspectionGridData = data.riPriorityByInspList;
                } else {
                    this.domain.riPriorityByInspectionGridData = [];
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedRecord = {};
                this.$state.go("app.riprioritybyinspection.riprioritybyinspectionlist");
            }
        });
    }

    clear() {
        this.domain.query = {};
    }

    updateMRUs () {
        if (this.domain.query.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.query.partNumber);
        }
        if (this.domain.query.supplier) {
            this.dataService.addMRUEntry('supplierMRU', this.domain.query.supplier);
        }
        if (this.domain.query.poNumber) {
            this.dataService.addMRUEntry('poNumberMRU', this.domain.query.poNumber);
        }
        if (this.domain.query.receiverNum) {
            this.dataService.addMRUEntry('receiverNumberMRU', this.domain.query.receiverNum);
        }
    }

    updateSiteCode () {
        this.siteCodes = [ '' ];
        if (this.userData.restrictSupplier) {
            let supplier = this.domain.query.supplier;
            for (var i in this.userData.supplierSiteCodeMap[supplier]) {
                this.siteCodes.push(this.userData.supplierSiteCodeMap[supplier][i]);
            }
            if (this.siteCodes && this.domain.query.siteCode && this.siteCodes.indexOf(this.domain.query.siteCode) < 0) {
                this.domain.query.siteCode = "";
            }
        } else {
            this.validateSupplierAndGetSiteCodes();
        }
    }

    validateSupplierAndGetSiteCodes() {
        if (this.domain.query && this.domain.query.supplier) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "supplier":     this.domain.query.supplier
            };
            this.dataService.getSupplierName(params).then(data => {
                this.siteCodes = data.data.siteCodeList ? data.data.siteCodeList : [];
                if (this.siteCodes && this.domain.query.siteCode && this.siteCodes.indexOf(this.domain.query.siteCode) < 0) {
                    this.domain.query.siteCode = "";
                }
                this.siteCodes.sort();
            });
        }
    }

    openPartFind () {
        this.findFormLoaded.partNumber = true;
        setTimeout(() => {
            openPartNumberFindForm( this, true );
        }, 0);
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if (rowData && rowData[0] && rowData[0].partNumber) {
            this.domain.query.partNumber = rowData[0].partNumber;
        }
    }

    openReceiverFindForm () {
        this.findFormLoaded.receiver = true;
        setTimeout(() => {
            angular.element( '#receiverQuery' ).modal( 'show' );
            openReceiverFindForm( this );
        }, 0);
    }

    receiverFindFormGridClickOK ( selectedRow ) {
        angular.element( '#receiverQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow.receiverNum) {
            this.domain.query.receiverNum = selectedRow.receiverNum;
        }
    }

    openSupplierFindForm () {
        this.findFormLoaded.supplier = true;
        setTimeout(() => {
            angular.element( '#supplierQuery' ).modal( 'show' );
            openSupplierFindForm( this );
        }, 0);
    }

    supplierFindFormGridClickOK ( selectedRow ) {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow.supplierNumber) {
            this.domain.query.supplier = selectedRow.supplierNumber;
            this.updateSiteCode();
        }
    }

    openPoNumberFindForm () {
        this.findFormLoaded.poNumber = true;
        setTimeout(() => {
            angular.element( '#poNumberQuery' ).modal( 'show' );
            openPoNumberFindForm( this );
        }, 0);
    }

    poNumberFindFormGridClickOK ( selectedRow ) {
        angular.element( '#poNumberQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0] && selectedRow[0].poNumber) {
            this.domain.query.poNumber = selectedRow[0].poNumber;
        }
    }
}

export default RiPriorityByInspectionQueryController;
