// LINT_TAG 1DAEC9229899A2F8260F09CE617C87B9EF2BD5F7CD35410B0A7FAEED889E8227
'use strict';
import RepairController from '../repair.controller';

class RepairFormViewController extends RepairController {
    constructor(repairFormViewService, dataService, $state, repairdomain, $stateParams, $q, $scope, messageDialogBoxService, $location, $timeout, repairservice) {
        super(repairFormViewService, dataService, $state, repairdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.repairFormViewService = repairFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.repairService = repairservice;
        this.domain = repairdomain;
        this.warningMessOkClickAction = null;
        this.messageDialogBoxService = messageDialogBoxService;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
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
            if (self.record.repairCode && self.record.repairCode != "") {
                self.saveData(self.record);
            } else {
                // self.messageDialogBoxService.show(self.vari[0].ENTER_REPAIR_CODE, self.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                //     setTimeout(() => {
                //         $('#repairCode').focus();
                //     }, 500);
                // });
                self.warningMessage = self.vari[0].ENTER_REPAIR_CODE;
                angular.element('#warningMessrepairFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                "businessUnit": self.userData.businessUnit,

            };
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                //self.messageDialogBoxService.show(self.vari[0].SAVE_DATA_WARNING, self.enums.MESSAGE_DIALOG_BOX.OK);
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessrepairFormView').modal('show');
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

export default RepairFormViewController;
