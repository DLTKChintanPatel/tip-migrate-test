// LINT_TAG 6E0BE7B0B98E9144F3BB063C5A5AA8B73DD011C0B2D5CFEA290984970F688C07
'use strict';
import PartGroupController from '../partGroup.controller';

class PartGroupFormViewController extends PartGroupController {
    constructor(partGroupFormViewService, dataService, $state, partgroupdomain, $stateParams, $q, $scope, $compile, $location, $timeout, partgroupservice, messageDialogBoxService) {
        super(partGroupFormViewService, dataService, $state, partgroupdomain, $stateParams, $q, $scope, $compile, messageDialogBoxService);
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
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.newRecord) {
            this.domain.recordEdited = true;
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit": this.userData.businessUnit
            };
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if (self.record.partGroup && self.record.partGroup != "") {
                self.saveData(self.record);
            } else {
                self.warningMessage = self.vari[0].ENTER_PART_GROUP;
                self.warningMessOkClickAction = () => {
                    setTimeout(() => {
                        $('#partGroup').focus();
                    }, 500);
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
                "businessUnit": self.userData.businessUnit
            };
            self.domain.recordEdited = true;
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
        if (action) {
            action();
        }
    }
}

export default PartGroupFormViewController;
