// LINT_TAG A20E84F9598757C1A30568B6E235047B4FA78872162DD6803FB5A84DF8ECA0AF
'use strict';
import GTMasterController from '../gtMaster.controller'

class GTMasterIdentificationController extends GTMasterController {
    constructor(gtMasterIdentificationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, gtmasterservice) {
        super(gtMasterIdentificationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.gtMasterIdentificationService = gtMasterIdentificationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.gtMasterService = gtmasterservice;
        this.domain = gtmasterdomain;
         this.validationTypes = ['O','L','V', 'N', 'D'];
        this.warningMessOkClickAction = null;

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
                self.warningMessOkClickAction = () => {
                    setTimeout(() => { $('#category').focus(); }, 500);
                }
                angular.element('#warningMessGTMasterIdentification').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        });
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = {};
            self.record.businessUnit = self.userData.businessUnit;
            if(self.record && self.userData.gtData.gtTypeObj.autoSequenceToolnumbers == "T" && self.userData.gtData.gtTypeObj.forceAutoSequenceUse == "T") {
                self.isToolNumDisabled = true;
                if(self.userData.gtData.gtTypeObj.toolNumPrefix) {
                    self.record.toolNum = self.userData.gtData.gtTypeObj.toolNumPrefix + '-';
                } 
                self.record.toolNum = self.record.toolNum + 'NEW';
            } else if(self.userData.gtData.gtTypeObj && self.userData.gtData.gtTypeObj.autoSequenceToolnumbers == "T" && self.userData.gtData.gtTypeObj.forceAutoSequenceUse == "F") {
                self.isToolNumDisabled = false;
            }
            self.record.gtype = self.userData.gtData.gtype;
            self.record.stockRoom = self.userData.gtData.stockRoom;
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
    }

    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if(action) {
            action();
        }
    }
}

export default GTMasterIdentificationController;
