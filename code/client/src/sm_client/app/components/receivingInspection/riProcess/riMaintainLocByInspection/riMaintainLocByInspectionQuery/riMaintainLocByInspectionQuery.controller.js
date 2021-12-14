// LINT_TAG 75551D53E2F8666D1E55CBED69F5E0538416619D2FEDDD1CC7E59229AA8876AB
'use strict';
import $log from 'hlog';
import RiMaintainLocByInspectionController from './../riMaintainLocByInspection.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openSupplierFindForm } from '../../../../common/supplierFindForm/supplierFindForm.controller';
import { openReceiverFindForm } from '../../../../common/receiverFindForm/receiverFindForm.controller';
import { openPoNumberFindForm } from '../../../../common/poNumberFindForm/poNumberFindForm.controller';
import { openLocationFindForm } from '../../../../common/locationFindForm/locationFindForm.controller';
import { openWarehouseFindForm } from '../../../../common/warehouseFindForm/warehouseFindForm.controller';
import { openFactoryFindForm } from '../../../../common/factoryFindForm/factoryFindForm.controller';

class RiMaintainLocByInspectionQueryController extends RiMaintainLocByInspectionController {
    constructor(riMaintainLocByInspectionQueryService, dataService, $state, rimaintainlocbyinspectiondomain, $stateParams, $q, $scope, $location, $timeout, rimaintainlocbyinspectionservice, messageDialogBoxService) {
        super('riMaintainLocByInspectionQuery', dataService, rimaintainlocbyinspectiondomain, riMaintainLocByInspectionQueryService, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.riMaintainLocByInspectionQueryService = riMaintainLocByInspectionQueryService;
        this.riMaintainLocByInspectionService = rimaintainlocbyinspectionservice;
        this.parentScope = $scope.$parent.$parent.vm;
        this.siteCodes = [ '' ];
        this.inspStatuses = [ '', 'W', 'S', 'C' ];
        this.inspPriorities = [ '', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9' ];
        this.updateSiteCode();
        super.activate();
        this.domain = rimaintainlocbyinspectiondomain;
        if (this.fromState && !this.fromState.includes('app.rimaintainlocbyinspection')) {
            this.domain.clear();
        }
        this.warningMessage = "";
        this.partNumberMRUValues = this.dataService.getMRUList('partNumberMRU');
        this.supplierMRUValues = this.dataService.getMRUList('supplierMRU');
        this.poNumberMRUValues = this.dataService.getMRUList('poNumberMRU');
        this.locationMRUValues = this.dataService.getMRUList('locationMRU');
        this.warehouseMRUValues = this.dataService.getMRUList('warehouseMRU');
        this.factoryCodeMRUValues = this.dataService.getMRUList('factoryCodeMRU');
        this.receiverNumberMRUValues = this.dataService.getMRUList('receiverNumberMRU');
        $scope.$on('LANGUAGE_READY', (event, arg) => {
            this.vari = this.dataService.returnLanguage();
        });
        this.domain.query.dateRecFrom = null;
        this.domain.query.dateRecTo = null;
    }

    performQuery() {
        this.updateMRUs();
        let params = {
            "businessUnit": this.userData.businessUnit,
            "receiverNum":  this.domain.query.receiverNum,
            "poNumber":     this.domain.query.poNumber,
            "partNumber":   this.domain.query.partNumber,
            "supplier":     this.domain.query.supplier,
            "siteCode":     this.domain.query.siteCode,
            "location":     this.domain.query.location,
            "warehouse":    this.domain.query.warehouse,
            "factoryCode":  this.domain.query.factoryCode,
            "dateRecFrom":  this.dateToFrmtDate(this.domain.query.dateRecFrom),
            "dateRecTo":    this.dateToFrmtDate(this.domain.query.dateRecTo)
        };
        this.riMaintainLocByInspectionQueryService.getRiMaintainLocByInspList(params).then(data =>{
            if (data.message && !this.isMessageTypeInfo(data.message, data.messageType, this.messageDialogBoxService)) {
                this.warningMessage = data.message;
                angular.element("#warningModal").modal("show");
            } else {
                if (data.riMaintainLocByInspList) {
                    this.domain.riMaintainLocByInspectionGridData = data.riMaintainLocByInspList;
                } else {
                    this.domain.riMaintainLocByInspectionGridData = [];
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedRecord = {};
                this.$state.go("app.rimaintainlocbyinspection.rimaintainlocbyinspectionlist");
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
        if (this.domain.query.location) {
            this.dataService.addMRUEntry('locationMRU', this.domain.query.location);
        }
        if (this.domain.query.warehouse) {
            this.dataService.addMRUEntry('warehouseMRU', this.domain.query.warehouse);
        }
        if (this.domain.query.factoryCode) {
            this.dataService.addMRUEntry('factoryCodeMRU', this.domain.query.factoryCode);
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

    openLocationFindForm() {
        this.findFormLoaded.location = true;
        setTimeout(() => {
            angular.element( '#locationQuery' ).modal( 'show' );
            let findFormParams = {};
            findFormParams.moduleType = "RI";
            openLocationFindForm(this, findFormParams, false);
        }, 0);
    }

    locationFindFormGridClickOK(data) {
        angular.element('#locationQuery').modal('hide');
        if (data && data[0] && data[0].locateCode) {
            this.domain.query.location = data[0].locateCode;
        }
    }

    openWarehouseFindForm() {
        this.findFormLoaded.warehouse = true;
        setTimeout(() => {
            angular.element( '#warehouseQuery' ).modal( 'show' );
            openWarehouseFindForm( this );
        }, 0);
    }

    warehouseFindFormGridClickOK(rowData) {
        angular.element('#warehouseQuery').modal('hide');
        if (rowData && rowData.warehouse) {
            this.domain.query.warehouse = rowData.warehouse;
        }
    }

    openFactoryFindForm () {
        this.findFormLoaded.factory = true;
        setTimeout(() => {
            angular.element( '#factoryQuery' ).modal( 'show' );
            openFactoryFindForm( this );
        }, 0);
    }

    factoryFindFormGridClickOK ( selectedRow ) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        if (selectedRow && selectedRow[0] && selectedRow[0].factoryCode) {
            this.domain.query.factoryCode = selectedRow[0].factoryCode;
        }
    }
}

export default RiMaintainLocByInspectionQueryController;
