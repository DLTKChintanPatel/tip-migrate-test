// LINT_TAG FF9F5FA0BE5779D688458CD1812DE9F0EA0CE006B4868DA4524FED8E7519EEE7
'use strict';
import IntervalTypeController from '../intervalType.controller';

class IntervalTypeFormViewController extends IntervalTypeController {
    constructor(intervalTypeFormViewService, dataService, $state, intervaltypedomain, $stateParams, $q, $scope, messageDialogBoxService, $location, $timeout, intervaltypeservice) {
        super(intervalTypeFormViewService, dataService, $state, intervaltypedomain, $stateParams, $q, $scope, messageDialogBoxService);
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
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);

            this.record.alwInterQtyCheckInUpdate = this.domain.currentSelectedRecord.alwInterQtyCheckInUpdate;
            this.record.alwInterQtyPmUpdate = this.domain.currentSelectedRecord.alwInterQtyPmUpdate;
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit": this.userData.businessUnit,

            };
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if (self.record.intervalType && self.record.intervalType != "") {
                self.saveData(self.record);
            } else {
                self.warningMessage = self.vari[0].ENTER_INT_TYPE;
                self.warningMessOkClickAction = () => {
                    setTimeout(() => {
                        $('#intervalType').focus();
                    }, 500);
                };
                angular.element('#warningMessIntervalTypeFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = {
                "businessUnit":             self.userData.businessUnit,
                "alwInterQtyCheckInUpdate": "F",
                "alwInterQtyPmUpdate":      "F"
            };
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
        if (action) {
            action();
        }
    }

    isScreenDisable() {
        return this.domain.viewOnly || !this.domain.currentSelectedRecord
            || (Object.keys(this.domain.currentSelectedRecord).length  === 0)
            ||  this.domain.currentSelectedRecord.status == 'I'
            || this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit;
    }
}

export default IntervalTypeFormViewController;
