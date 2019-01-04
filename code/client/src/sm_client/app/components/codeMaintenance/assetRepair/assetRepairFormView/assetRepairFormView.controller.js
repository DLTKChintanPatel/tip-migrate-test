// LINT_TAG 25226B12D8C4A73165DD675979570D345250BF181B3ED4D7E9A9255CE533CF2A
'use strict';
import AssetRepairController from '../assetRepair.controller';
import { openLoginIdFindForm } from '../../../common/loginIdFindForm/loginIdFindForm.controller';
import {openWorkOrderFindForm} from '../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openCaCategoryFindForm} from '../../../common/caCategoryFindForm/caCategoryFindForm.controller';

class assetRepairFormViewController extends AssetRepairController {
    constructor(assetRepairFormViewService, dataService, $state, assetrepairdomain, $stateParams, $q, $scope, $location, $timeout, assetrepairservice) {
        super(assetRepairFormViewService, dataService, $state, assetrepairdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetRepairFormViewService = assetRepairFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetRepairService = assetrepairservice;
        this.domain = assetrepairdomain;
        this.warningMessOkClickAction = null;
        this.DisToolNum=false;
        this.GenerateNc=true;
        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.domain.saveDataDisable=false;
            this.domain.viewOnly=false;
            this.domain.newRecord=true;
            this.DisToolNum=true;
            this.record = angular.copy(this.domain.currentSelectedRecord);
           
        }

        if(this.domain.recordEdited){
            this.record = {
                businessUnit: this.userData.businessUnit
             }
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if(self.record.toolNum && self.record.toolNum != ""){
                self.saveData(self.record);
            }else{
                self.warningMessage = self.vari[0].ENTER_CLASSIFICATION;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => { $('#toolClass').focus(); }, 500);
                }
                angular.element('#warningMessassetRepairFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                businessUnit: self.userData.businessUnit
            }
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessassetRepairFormView').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this);
    }
    loginIdFindFormGridClickOK(rowData){
        angular.element('#loginIdQuery').modal('hide');
       this.record.loginid=rowData[0].loginId;
        
    }
    openWorkOrderFindForm(){
        angular.element('#WorkOrderFind').modal('show');
        openWorkOrderFindForm(this);
    }
    selectWorkOrderFind(rowData){
        angular.element('#WorkOrderFind').modal('hide');
        this.record.workOrder=rowData.workOrder;
    }
    openCaCategoryFindForm(){
        angular.element('#caCategoryQuery').modal('show');
        openCaCategoryFindForm(this);
    }
    caCategoryFindFormGridClickOK(rowData){
        angular.element('#caCategoryQuery').modal('hide');
        this.record.categoryCode=rowData.caCategory;
    }
    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if(action) {
            action();
        }
    }
}

export default assetRepairFormViewController;

