// LINT_TAG 2245308AAF8832FDCBFF1757EBBD71E695B1CC9B4096C1BF6607F90A53DCF50D
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller'
import { openProcedureCodeFindForm } from '../../../common/procedureCodeFindForm/procedureCodeFindForm.controller';
import { openAssetFamilyFindForm } from '../../../common/assetFamilyFindForm/assetFamilyFindForm.controller';
import {openSupplierFindForm} from './../../../common/supplierFindForm/supplierFindForm.controller';

class GTMasterCalibrationController extends GTMasterController {
    constructor(gtMasterCalibrationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gtmasterservice) {
        super(gtMasterCalibrationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $compile, gtmasterservice);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.gtMasterCalibrationService = gtMasterCalibrationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.gtMasterService = gtmasterservice;
        this.domain = gtmasterdomain;

        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if(this.domain.recordEdited){
            this.record = {
                businessUnit: this.userData.businessUnit,
            }
        }
        let self = this;
        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if(self.record.category && self.record.category != ""){
                self.saveData(self.record);
            }else{
                self.warningMessage = self.vari[0].ENTER_CATEGORY_CODE;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => { $('#category').focus(); }, 500);
                }
                angular.element('#warningMessGTMasterIdentification').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        });
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
             self.record = {
                 businessUnit: self.userData.businessUnit,
             }
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessGTMasterIdentification').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
        // $scope.$on( 'RECORD_CHANGED', function ( ) {
        //     $log.info( 'recordChanged' );
        // } );
    } 
    clearQuery() {
        $log.info( 'clearQuery' );
        this.domain.queryData = [];
    }

    queryData() {
        $log.info( 'queryData' );
        let params = {
            category: this.domain.queryData.category,
            categoryDesc: this.domain.queryData.categoryDesc,
            status: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit
        };
        this.listGTMaster( params )
            .then( data => {
                $log.info( 'listGTMaster: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessGTMasterCalibration').modal('show');
                } else {
                    this.domain.originalGridData = data.gtCategoryList;
                    this.domain.currentRecordIndex = null;
                    this.domain.currentSelectedRecord = null;
                    this.navToListTab();
                }
            } );
    }

    listGTMaster( params ) {
        return this.dataService.listGTMaster(params).then(result => result.data);
    }

    openProcedureCodeFindForm() {
       angular.element('#ProcedureCodeQuery').modal('show');
        openProcedureCodeFindForm(this);
    }

    procedureCodeFindFormGridClickOK(selectedRow) {
        this.record.commRefNum = selectedRow[0].commRefNum;
        angular.element('#ProcedureCodeQuery').modal('hide');
    }

    openAssetFamilyFindForm() {
        angular.element('#assetFamilyQuery').modal('show');
        openAssetFamilyFindForm(this);
    }

    assetFamilyFindFormGridClickOK(selectedRow) {
        this.record.toolFamily = selectedRow[0].toolFamily;
        angular.element('#assetFamilyQuery').modal('hide');
    }
    openSupplierFindForm() {
     angular.element('#supplierQuery').modal('show');
        openSupplierFindForm(this);
    }

    supplierFindFormGridClickOK(selectedRow) {
        if (selectedRow != null) {
            this.record.vnumber = selectedRow[0].supplierNumber;
        }
        angular.element('#supplierQuery').modal('hide');
    }
}

export default GTMasterCalibrationController;
