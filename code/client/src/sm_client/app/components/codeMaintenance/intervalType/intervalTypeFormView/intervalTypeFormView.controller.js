// LINT_TAG FCF6EFB9D8AF3ADAF8CF5C1B4743E2E3F7AC1CE41C72D5B52818E9850C92FDF7
'use strict';
import IntervalTypeController from '../intervalType.controller'

class IntervalTypeFormViewController extends IntervalTypeController {
    constructor(intervalTypeFormViewService, dataService, $state, intervaltypedomain, $stateParams, $q, $scope, $location, $timeout, intervaltypeservice) {
        super(intervalTypeFormViewService, dataService, $state, intervaltypedomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.intervalTypeFormViewService = intervalTypeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.intervalTypeService = intervaltypeservice;
        this.domain = intervaltypedomain;
        this.warningMessOkClickAction = null;

        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
            
            this.record.alwInterQtyCheckInUpdate = this.domain.currentSelectedRecord.alwInterQtyCheckInUpdate;
            this.record.alwInterQtyPmUpdate = this.domain.currentSelectedRecord.alwInterQtyPmUpdate;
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
            if(self.record.intervalType && self.record.intervalType != ""){
                self.saveData(self.record);
            }else{
                self.warningMessage = self.vari[0].ENTER_INT_TYPE;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => { $('#intervalType').focus(); }, 500);
                }
                angular.element('#warningMessIntervalTypeFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        });
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
             self.record = {
                businessUnit: self.userData.businessUnit,
                 alwInterQtyCheckInUpdate : "F",
                 alwInterQtyPmUpdate : "F"
             }
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessIntervalTypeFormView').modal('show');
            }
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

export default IntervalTypeFormViewController;
