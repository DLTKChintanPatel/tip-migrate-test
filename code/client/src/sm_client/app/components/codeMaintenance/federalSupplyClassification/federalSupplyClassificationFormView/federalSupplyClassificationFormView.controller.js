// LINT_TAG E1C3FB9AB64B9EC7E4A97F483C1EA11D0C0BBC04F3EA12BBC5CCBA3E96EF6E58
'use strict';
import FederalSupplyClassificationController from '../federalSupplyClassification.controller';

class FederalSupplyClassificationFormViewController extends FederalSupplyClassificationController {
    constructor(federalSupplyClassificationFormViewService, dataService, $state, federalsupplyclassificationdomain, $stateParams, $q, $scope, $location, $timeout, federalsupplyclassificationservice) {
        super(federalSupplyClassificationFormViewService, dataService, $state, federalsupplyclassificationdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.federalSupplyClassificationFormViewService = federalSupplyClassificationFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.federalSupplyClassificationService = federalsupplyclassificationservice;
        this.domain = federalsupplyclassificationdomain;
        this.warningMessOkClickAction = null;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit": this.userData.businessUnit,
                "status":       'A'
            };
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if (self.record.fedSupplyClass && self.record.fedSupplyClass != "") {
                self.saveData(self.record);
            } else {
                self.warningMessage = self.vari[0].ENTER_FEDERAL_SUPPLY_CLASSIFICATION;
                self.warningMessOkClickAction = () => {
                    setTimeout(() => {
                        $('#fedSupplyClass').focus();
                    }, 500);
                };
                angular.element('#warningMessFederalSupplyClassificationFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                "businessUnit": self.userData.businessUnit,
                "status":       'A'
            };
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessFederalSupplyClassificationFormView').modal('show');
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
}

export default FederalSupplyClassificationFormViewController;
