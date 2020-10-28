// LINT_TAG 1E918C59EDC3FD9811B277FC404DC4FF0637FCB4AC107AD08149109B3C7A5331
'use strict';
import $log from 'hlog';
import ApprRejectController from '../apprReject.controller';

class ApprRejectFormViewController extends ApprRejectController {
    constructor(apprrejectservice, dataService, $state, apprrejectdomain, $stateParams, $q, $scope, messageDialogBoxService) {
        super(apprrejectservice, dataService, $state, apprrejectdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.parentScope = $scope.$parent.$parent.vm;
        this.apprRejectService = apprrejectservice;
        this.domain = apprrejectdomain;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit": this.userData.businessUnit,
                "appliesToCa":  'F',
                "appliesToCh":  'F',
                "appliesToDm":  'F',
                "appliesToNc":  'F'
            };
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( event, arg ) {
            if (self.record.apprRejectReason && self.record.apprRejectReason != "") {
                self.saveData(self.record);
            } else {
                self.messageDialogBoxService.show(self.vari[0].PLEASE_ENTER_AN_APPROVAL_REJECTION_REASON_BEFORE_CONTINUING, self.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    setTimeout(() => {
                        $('#apprRejectReason').focus();
                    }, 0);
                });
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( event, arg ) {
            self.record = [];
            self.record = {
                "businessUnit": self.userData.businessUnit,
                "appliesToCa":  'F',
                "appliesToCh":  'F',
                "appliesToDm":  'F',
                "appliesToNc":  'F'
            };
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );

        $scope.$on( '$stateChangeStart', function ( event, toState, toParams, fromState, fromParams ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.messageDialogBoxService.show(self.vari[0].SAVE_DATA_WARNING, self.enums.MESSAGE_DIALOG_BOX.OK);
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }
}

export default ApprRejectFormViewController;
