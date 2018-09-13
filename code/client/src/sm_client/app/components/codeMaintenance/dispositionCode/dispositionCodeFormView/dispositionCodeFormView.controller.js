// LINT_TAG 4C299066D60BD4F9C72ABDF8860F343C60547BBFF0E9E3CA7E2F9ECC0D2283AB
'use strict';
import $log from 'hlog';
import DispositionCodeController from '../dispositionCode.controller'

class DispositionCodeFormViewController extends DispositionCodeController {
    constructor(dispositionCodeFormViewService, dataService, $state, dispositioncodedomain, $stateParams, $q, $scope, $location, $timeout, dispositioncodeservice) {
        super(dispositionCodeFormViewService, dataService, $state, dispositioncodedomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.dispositionCodeFormViewService = dispositionCodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dispositionCodeService = dispositioncodeservice;
        this.domain = dispositioncodedomain;

        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if(this.domain.recordEdited){
            this.record = {
                businessUnit: this.userData.businessUnit,
                mrpDisCode: "",
                forceFailChain: "F",
                forcePopupComplete: "F",
                promptForConfigUpdate: "F",
                deviceHistoryCheck: "F",
                useForRework: "F",
                markNoNaAppr: "F",
            }
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if(self.record.disCode && self.record.disCode != ""){
                if(self.record.mrpDisCode && self.record.mrpDisCode != ""){
                    self.saveData(self.record);
                }else{
                    self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_MRP_DISPOSITION_CODE);
                    angular.element('#warningMess').modal('show');
                }  
            }else{
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_DISPOSITION_CODE);
                angular.element('#warningMess').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.record = [];
            self.record = {
                businessUnit: self.userData.businessUnit,
                mrpDisCode: "",
                forceFailChain: "F",
                forcePopupComplete: "F",
                promptForConfigUpdate: "F",
                deviceHistoryCheck: "F",
                useForRework: "F",
                markNoNaAppr: "F",
            }
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS",self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }   
}

export default DispositionCodeFormViewController;
