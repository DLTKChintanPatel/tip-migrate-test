'use strict';
import $log from 'hlog';
import DocumentViewerController from '../documentViewer.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../grid/grid.controller';
import { openPartNumberFindForm } from '../../common/partNumberFindForm/partNumberFindForm.controller';
import { openCustomerFindForm } from '../../common/customerFindForm/customerFindForm.controller';
import { openSupplierFindForm } from '../../common/supplierFindForm/supplierFindForm.controller';
import { openProjectFindForm } from '../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../common/contractFindForm/contractFindForm.controller';
import { openProgramFindForm } from '../../common/programFindForm/programFindForm.controller';
import { openLocationFindForm } from '../../common/locationFindForm/locationFindForm.controller';
import { openFactoryFindForm } from '../../common/factoryFindForm/factoryFindForm.controller';
import { openDepartmentFindForm } from '../../common/departmentFindForm/departmentFindForm.controller';
import { openLoginIdFindForm } from '../../common/loginIdFindForm/loginIdFindForm.controller';

class DocumentViewerQueryController extends DocumentViewerController {
    constructor(documentViewerQueryService, dataService, $state, documentviewerdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('documentViewerQuery', dataService, documentviewerdomain,documentViewerQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.domain.clear();
        this.service = documentViewerQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.initMiscProperties();
        var self = this;

        $scope.$on( 'tip:logout', () => {
            $log.info("documentViewerQuery tip:logout");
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

        this.activate();

    }

    initMiscProperties() {
        this.dataObject = {};
        this.userData = {};
    }
    
    activate() {
        super.activate();
        this.userData = this.dataService.getUser().getUserData();
        if(this.domain.getDmPwadmin()){
            this.dmPwadmin = this.domain.getDmPwadmin();
        }
        else{
            this.getPwadmin();
        }
        
       
    }

    queryApply(){
        let params = this.dataObject;
        this.service.retriveDMDocuments(params).then(dmDocRtn => {

        });
    }

    insertPartNumber () {
        angular.element( '#partNumberQuery' ).modal( 'show' );
        openPartNumberFindForm( this, true );
    }
    
    partNumberFindFormGridClickOK ( selectedRow ) {
        angular.element( '#partNumberQuery' ).modal( 'hide' );
        this.dataObject.partNumber = selectedRow[0].partNumber;
    }

    openCustomerFindForm () {
        angular.element( '#customerQuery' ).modal( 'show' );
        openCustomerFindForm( this );
    }

    customerFindFormGridClickOK ( selectedRow ) {
        angular.element( '#customerQuery' ).modal( 'hide' );
        this.dataObject.customer = selectedRow[0].customer;
    }

    openCaSupplierFindForm () {
        angular.element( '#supplierQuery' ).modal( 'show' );
        openSupplierFindForm( this );
    }

    supplierFindFormGridClickOK ( supplierRowData ) {
        //To differentiate incase of mutiple supplier fields, set a flag and then assign the value
        this.dataObject.supplier = supplierRowData.supplierNumber;
    }

    openProjectFindForm () {
        let findFormParams = {};
        findFormParams.useProgramToProject = 'F'; // Need to discuss for this param //this.ncType.useProgramToProject;
        findFormParams.programCode = this.dataObject.programCode;

        angular.element( '#projectQuery' ).modal( 'show' );
        openProjectFindForm( this, findFormParams );
    }

    projectFindFormGridClickOK ( selectedRow ) {
        angular.element( '#projectQuery' ).modal( 'hide' );
        this.dataObject.project = selectedRow[0].project;
    }

    openContractFindForm () {
        angular.element( '#contractQuery' ).modal( 'show' );
        openContractFindForm( this );
    }

    contractFindFormGridClickOK ( selectedRow ) {
        angular.element( '#contractQuery' ).modal( 'hide' );
        this.caRecord.caContract = selectedRow[0].contract;
    }

    openProgramFindForm () {
        let findFormParams = {};
        findFormParams.moduleType = "";
        findFormParams.useContractToProgram = 'F'; // Need to discuss for this param //this.ncType.useContractToProgram;
        findFormParams.contract = this.dataObject.contract;
        findFormParams.useProjectToProgram = 'F'; // Need to discuss for this param //this.ncType.useProjectToProgram;
        findFormParams.project = this.dataObject.project;

        angular.element( '#programQuery' ).modal( 'show' );
        openProgramFindForm( this, findFormParams );
    }

    programFindFormGridClickOK ( selectedRow ) {
        angular.element( '#programQuery' ).modal( 'hide' );
        this.dataObject.programCode = selectedRow[0].programCode;
        this.dataModified();
    }

    openLocationForm () {
        angular.element( '#locationQuery' ).modal( 'show' );
        openLocationFindForm( this, null ); // Need to discuss for this param//enums.MODULE_NAME_NC
    }

    locationFindFormGridClickOK ( selectedRow ) {
        this.dataObject.locationCode = selectedRow[0].locateCode;
        angular.element( '#locationQuery' ).modal( 'hide' );
    }

    openFactoryFindForm () {
        angular.element( '#factoryQuery' ).modal( 'show' );
        openFactoryFindForm( this, "" ); // Need to discuss for this param //"NC"
    }

    factoryFindFormGridClickOK ( selectedRow ) {
        angular.element( '#factoryQuery' ).modal( 'hide' );
        this.dataObject.factoryCode = selectedRow[0].factoryCode;
    }

    openDepartmentFindForm () {
        angular.element( '#departmentQuery' ).modal( 'show' );
        openDepartmentFindForm( this );
    }

    departmentFindFormGridClickOK ( selectedRow ) {
        angular.element( '#departmentQuery' ).modal( 'hide' );
        this.dataObject.departmentNumber = selectedRow[0].contract;
    }

    openAuthorFindForm() {
        this.idSwitch = 'author';
        openLoginIdFindForm(this);
        angular.element('#loginIdQuery').modal('show');
    }

    openOwnerFindForm() {
        this.idSwitch = 'owner';
        openLoginIdFindForm(this);
        angular.element('#loginIdQuery').modal('show');
    }


    loginIdFindFormGridClickOK(rowData) {
        angular.element('#loginIdQuery').modal('hide');
        switch ( this.idSwitch ) {
            case 'author':
                this.dataObject.author = rowData[0].loginId;
                break;
            case 'owner':
                this.dataObject.owner = rowData[0].loginId;
                break;
            default:
        }
    }

    getPwadmin () {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };

        this.dataService.getDmPwAdmin( params )
            .then( data => {
                $log.info( 'get pwadmin: ', data );
                if ( data.message ) {
                    this.$state.go( 'error', { "data": data.message } );
                } else {
                    this.domain.setDmPwadmin( data.data.dmPwadmin );
                    this.dmPwadmin = data.data.dmPwadmin;
                }
            } );
    }





  
}
export default DocumentViewerQueryController;
