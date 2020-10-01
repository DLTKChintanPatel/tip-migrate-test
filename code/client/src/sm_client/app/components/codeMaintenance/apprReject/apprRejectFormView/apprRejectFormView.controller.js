// LINT_TAG A09BF697F5A8FB802F0D1BB0BD8DFEDC5BE04CD7DF6EC74FF222BAF94FA98F90
'use strict';
import $log from 'hlog';
import ApprRejectController from '../apprReject.controller';

class ApprRejectFormViewController extends ApprRejectController {
    constructor(apprRejectFormViewService, dataService, $state, apprrejectdomain, $stateParams, $q, $scope, $location, $timeout, apprrejectservice, messageDialogBoxService) {
        super(apprRejectFormViewService, dataService, $state, apprrejectdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.apprRejectFormViewService = apprRejectFormViewService;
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
                this.messageDialogBoxService.show(self.vari[0].PLEASE_ENTER_AN_APPROVAL_REJECTION_REASON_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK);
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
                this.messageDialogBoxService.show(self.vari[0].SAVE_DATA_WARNING, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }
}

export default ApprRejectFormViewController;
