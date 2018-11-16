// LINT_TAG 9750CD0ED58A3520E55ECA83E358DF01560F45FB1B3B62453DCD8C6830EAFF8E
'use strict';
import PartGroupController from '../partGroup.controller'

class PartGroupFormViewController extends PartGroupController {
    constructor(partGroupFormViewService, dataService, $state, partgroupdomain, $stateParams, $q, $scope, $compile, $location, $timeout, partgroupservice) {
        super(partGroupFormViewService, dataService, $state, partgroupdomain, $stateParams, $q, $scope, $compile)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.partGroupFormViewService = partGroupFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.partGroupService = partgroupservice;
        this.domain = partgroupdomain;
        this.warningMessOkClickAction = null;

        this.record = {};
        if(this.domain.currentSelectedRecord && this.domain.recordEdited == false){
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if(this.domain.recordEdited){
            this.record = {
                businessUnit: this.userData.businessUnit,
                opportunityCount: 1
            }
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if (self.record.opportunityCount !== undefined && self.record.opportunityCount !== null) {
                if (self.record.partGroup && self.record.partGroup != "") {
                    self.saveData(self.record);
                } else {
                    self.warningMessage = self.vari[0].ENTER_PART_GROUP;
                    self.warningMessOkClickAction = () => {
                        setTimeout(() => { $('#partGroup').focus(); }, 500);
                    };
                    angular.element('#warningMessPartGroupFormView').modal('show');
                }
            } else {
                self.warningMessage = self.vari[0].OPPORTUNITY_COUNT_MUST_BE_A_NUMBER;
                self.warningMessOkClickAction = () => {
                    setTimeout(() => { $('#opportunityCount').focus(); }, 500);
                };
                angular.element('#warningMessPartGroupFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                businessUnit: self.userData.businessUnit,
                opportunityCount: 1
            }
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        
        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessPartGroupFormView').modal('show');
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

    opportunityCountIsBlurred () {
        if(this.record.opportunityCount === null) {
            this.record.opportunityCount = 1;
        }
    }
}

export default PartGroupFormViewController;
