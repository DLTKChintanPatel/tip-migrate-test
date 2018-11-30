// LINT_TAG D6BBCE47910B439C6087068B2C61A1A158FCB1AC6FF10256A29E5EB8033C332C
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
    constructor(riMaintainLocByInspectionQueryService, dataService, $state, rimaintainlocbyinspectiondomain, $stateParams, $q, $scope, $location, $timeout, rimaintainlocbyinspectionservice) {
        super('riMaintainLocByInspectionQuery', dataService, rimaintainlocbyinspectiondomain, riMaintainLocByInspectionQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.riMaintainLocByInspectionQueryService = riMaintainLocByInspectionQueryService;
        this.riMaintainLocByInspectionService = rimaintainlocbyinspectionservice;
        this.parentScope = $scope.$parent.$parent.vm;
        this.siteCodes = [''];
        this.inspStatuses = ['', 'W', 'S', 'C'];
        this.inspPriorities = ['', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
        this.updateSiteCode();
        super.activate();
        this.domain = rimaintainlocbyinspectiondomain;
        if(this.fromState && !this.fromState.includes('app.rimaintainlocbyinspection')) {
            this.domain.clear();
        }
        this.warningMessage = ""
        this.partNumberMRUValues = this.dataService.getMRUList('partNumberMRU');
        this.supplierMRUValues = this.dataService.getMRUList('supplierMRU');
        this.poNumberMRUValues = this.dataService.getMRUList('poNumberMRU');
        this.locationMRUValues = this.dataService.getMRUList('locationMRU');
        this.warehouseMRUValues = this.dataService.getMRUList('warehouseMRU');
        this.factoryCodeMRUValues = this.dataService.getMRUList('factoryCodeMRU');
        $scope.$on('LANGUAGE_READY', (event, arg) => {
            this.vari = this.dataService.returnLanguage();
        });

        angular.element("#date-received").daterangepicker({
            opens: 'left'
        }, (start, end, label) => {
            this.domain.query.dateRecFrom = this.dateToFrmtDate(start.toDate());
            this.domain.query.dateRecTo = this.dateToFrmtDate(end.toDate());
        });
    }

    performQuery(){
        this.updateMRUs();
        let params ={
            businessUnit: this.userData.businessUnit,
            receiverNum: this.domain.query.receiverNum,
            poNumber: this.domain.query.poNumber,
            partNumber: this.domain.query.partNumber,
            supplier: this.domain.query.supplier,
            siteCode: this.domain.query.siteCode,
            location: this.domain.query.location,
            warehouse: this.domain.query.warehouse,
            factoryCode: this.domain.query.factoryCode,
            dateRecFrom: this.domain.query.dateRecFrom,
            dateRecTo: this.domain.query.dateRecTo
        };
        this.riMaintainLocByInspectionQueryService.getRiMaintainLocByInspList(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element("#warningModal").modal("show");
            }
            else{
                if(data.riMaintainLocByInspList){
                    this.domain.riMaintainLocByInspectionGridData = data.riMaintainLocByInspList;
                }
                else{
                    this.domain.riMaintainLocByInspectionGridData = [];
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedRecord = {};
                this.$state.go("app.rimaintainlocbyinspection.rimaintainlocbyinspectionlist");
            }
        })
    }

    clear(){
        this.domain.query = {};
    }

    updateMRUs () {
        if(this.domain.query.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.domain.query.partNumber);
        }
        if(this.domain.query.supplier) {
            this.dataService.addMRUEntry('supplierMRU', this.domain.query.supplier);
        }
        if(this.domain.query.poNumber) {
            this.dataService.addMRUEntry('poNumberMRU', this.domain.query.poNumber);
        }
        if(this.domain.query.location) {
            this.dataService.addMRUEntry('locationMRU', this.domain.query.location);
        }
        if(this.domain.query.warehouse) {
            this.dataService.addMRUEntry('warehouseMRU', this.domain.query.warehouse);
        }
        if(this.domain.query.factoryCode) {
            this.dataService.addMRUEntry('factoryCodeMRU', this.domain.query.factoryCode);
        }
    }

    updateSiteCode () {
        this.siteCodes = [''];
        console.log(`supplierSiteCodeMap: ${JSON.stringify(this.userData.supplierSiteCodeMap)}`)
        for(let supplier in this.userData.supplierSiteCodeMap) {
            for(let siteCode of this.userData.supplierSiteCodeMap[supplier]) {
                if(!this.siteCodes.includes(siteCode)) {
                    this.siteCodes.push(siteCode);
                }
            }
        }
        if(this.siteCodes.indexOf(this.domain.query.siteCode) < 0) {
            this.domain.query.siteCode = '';
        }
    }

    openPartFind () {
        angular.element( '#partNumberQuery' ).modal( 'show' );
        openPartNumberFindForm( this, true );
    }

    partNumberFindFormGridClickOK ( rowData ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        if(rowData && rowData[0] && rowData[0].partNumber){
            this.domain.query.partNumber = rowData[0].partNumber;
        }
    }

    openReceiverFindForm () {
        angular.element( '#receiverQuery' ).modal( 'show' );
        openReceiverFindForm( this );
    }

    receiverFindFormGridClickOK ( selectedRow ) {
        angular.element( '#receiverQuery' ).modal( 'hide' );
        if(selectedRow && selectedRow.receiverNum) {
            this.domain.query.receiverNum = selectedRow.receiverNum;
        }
    }

    openSupplierFindForm () {
        angular.element( '#supplierQuery' ).modal( 'show' );
        openSupplierFindForm( this );
    }

    supplierFindFormGridClickOK ( selectedRow ) {
        angular.element( '#supplierQuery' ).modal( 'hide' );
        if(selectedRow && selectedRow.supplierNumber) {
            this.domain.query.supplier = selectedRow.supplierNumber;
            this.updateSiteCode();
        }
    }

    openPoNumberFindForm () {
        angular.element( '#poNumberQuery' ).modal( 'show' );
        openPoNumberFindForm( this );
    }

    poNumberFindFormGridClickOK ( selectedRow ) {
        angular.element( '#poNumberQuery' ).modal( 'hide' );
        if(selectedRow && selectedRow[0] && selectedRow[0].poNumber) {
            this.domain.query.poNumber = selectedRow[0].poNumber;
        }
    }

    openLocationFindForm() {
        angular.element('#locationQuery').modal('show');
        let findFormParams = {};
        findFormParams.moduleType = "AM";
        openLocationFindForm(this, findFormParams, false);
    }

    locationFindFormGridClickOK(data) {
        angular.element('#locationQuery').modal('hide');
        if(data && data[0] && data[0].locateCode) {
            this.domain.query.location = data[0].locateCode;
        }
    }

    openWarehouseFindForm() {
        angular.element('#warehouseQuery').modal('show');
        openWarehouseFindForm(this);
    }

    warehouseFindFormGridClickOK(rowData) {
        angular.element('#warehouseQuery').modal('hide');
        if(rowData && rowData.warehouse) {
            this.domain.query.warehouse = rowData.warehouse;
        }
    }

    openFactoryFindForm () {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this );
    }

    factoryFindFormGridClickOK ( selectedRow ) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        if(selectedRow && selectedRow[0] && selectedRow[0].factoryCode) {
            this.domain.query.factoryCode = selectedRow[0].factoryCode;
        }
    }

    validateSupplierAndGetSiteCodes () {
    }

}

export default RiMaintainLocByInspectionQueryController;
