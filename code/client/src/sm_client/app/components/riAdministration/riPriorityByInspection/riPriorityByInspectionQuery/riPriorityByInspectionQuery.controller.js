// LINT_TAG 940A7A77DC513C27BFD37A45AC6605BE0A95762603CACA34DA93F89940A21A4A
'use strict';
import $log from 'hlog';
import RiPriorityByInspectionController from './../riPriorityByInspection.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from './../../../grid/grid.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openSupplierFindForm } from '../../../common/supplierFindForm/supplierFindForm.controller';
import { openReceiverFindForm } from '../../../common/receiverFindForm/receiverFindForm.controller';
import { openPoNumberFindForm } from '../../../common/poNumberFindForm/poNumberFindForm.controller';

class RiPriorityByInspectionQueryController extends RiPriorityByInspectionController {
    constructor(riPriorityByInspectionQueryService, dataService, $state, riprioritybyinspectiondomain, $stateParams, $q, $scope, $location, $timeout, riprioritybyinspectionservice) {
        super('riPriorityByInspectionQuery', dataService, riprioritybyinspectiondomain, riPriorityByInspectionQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.riPriorityByInspectionQueryService = riPriorityByInspectionQueryService;
        this.riPriorityByInspectionService = riprioritybyinspectionservice;
        this.parentScope = $scope.$parent.$parent.vm;
        this.siteCodes = [''];
        this.inspStatuses = ['', 'W', 'S', 'C'];
        this.updateSiteCode();
        super.activate();
        this.domain = riprioritybyinspectiondomain;
        if(this.fromState && !this.fromState.includes('app.riprioritybyinspection')) {
            this.domain.clear();
        }
        this.warningMessage = ""
        this.partNumberMRUValues = this.dataService.getMRUList('partNumberMRU');
        this.supplierMRUValues = this.dataService.getMRUList('supplierMRU');
        this.poNumberMRUValues = this.dataService.getMRUList('poNumberMRU');
        $scope.$on('LANGUAGE_READY', (event, arg) => {
            this.vari = this.dataService.returnLanguage();
        });
    }

    performQuery(){
        this.updateMRUs();
        let params ={
            businessUnit: this.userData.businessUnit,
            receiverNum: this.domain.query.receiverNum,
            poNumber: this.domain.query.poNumber,
            lineNumber: this.domain.query.lineNumber,
            partNumber: this.domain.query.partNumber,
            supplier: this.domain.query.supplier,
            siteCode: this.domain.query.siteCode,
            inspPriority: this.domain.query.inspPriority,
            inspStatus: this.domain.query.inspStatus
        };
        this.riPriorityByInspectionQueryService.getRiPriorityByInspList(params).then(data =>{
            if(data.message){
                this.warningMessage = data.message
                angular.element("#warningModal").modal("show");
            }
            else{
                if(data.riPriorityByInspList){
                    this.domain.riPriorityByInspectionGridData = data.riPriorityByInspList;
                }
                else{
                    this.domain.riPriorityByInspectionGridData = [];
                }
                this.domain.firstLoad = true;
                this.domain.currentSelectedRecord = {};
                this.$state.go("app.riprioritybyinspection.riprioritybyinspectionlist");
            }
        })
    }

    clear(){
        this.initializeVariables();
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

}

export default RiPriorityByInspectionQueryController;
