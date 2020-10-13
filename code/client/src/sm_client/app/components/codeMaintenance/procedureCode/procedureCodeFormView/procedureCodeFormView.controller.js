// LINT_TAG 5B34300349E84B7CA47BA3D43E1669AD59545BA6EA507EBD93229D3A6240B0DE
'use strict';
import ProcedureCodeController from '../procedureCode.controller';

class ProcedureCodeFormViewController extends ProcedureCodeController {
    constructor(procedureCodeFormViewService, dataService, $state, procedurecodedomain, $stateParams, $q, $scope, $location, $timeout, procedurecodeservice) {
        super(procedureCodeFormViewService, dataService, $state, procedurecodedomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.procedureCodeFormViewService = procedureCodeFormViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.procedureCodeService = procedurecodeservice;
        this.domain = procedurecodedomain;
        this.warningMessOkClickAction = null;

        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            this.record = angular.copy(this.domain.currentSelectedRecord);
            this.record.appliesToPm = this.domain.currentSelectedRecord.appliesToPm;
            this.record.appliesToCalibration = this.domain.currentSelectedRecord.appliesToCalibration;
            // if(this.domain.currentSelectedRecord.appliesToCalibration==true && this.domain.currentSelectedRecord.appliesToPm==true)
            // {
            //     this.record.appliesToCalibration=this.domain.currentSelectedRecord.appliesToCalibration;
            //     this.record.appliesToPm=this.domain.currentSelectedRecord.appliesToPm;
            // }
            // else if(this.domain.currentSelectedRecord.appliesToCalibration==true && this.domain.currentSelectedRecord.appliesToPm==false)
            // {
            //     this.record.appliesToCalibration=this.domain.currentSelectedRecord.appliesToCalibration;
            //     this.record.appliesToPm=this.domain.currentSelectedRecord.appliesToPm;
            // }
            // else if(this.domain.currentSelectedRecord.appliesToCalibration==false && this.domain.currentSelectedRecord.appliesToPm==true)
            // {
            //     this.record.appliesToCalibration=this.domain.currentSelectedRecord.appliesToCalibration;
            //     this.record.appliesToPm=this.domain.currentSelectedRecord.appliesToPm;
            // }
            // else
            // {
            //     this.record.appliesToCalibration=this.domain.currentSelectedRecord.appliesToCalibration=== "T" ? true : false;
            //     this.record.appliesToPm=this.domain.currentSelectedRecord.appliesToPm== "T" ? true : false;
            // }
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit":         this.userData.businessUnit,
                "appliesToCalibration": this.domain.queryData.appliesToCalibration,
                "appliesToPm":          this.domain.queryData.appliesToPm
            };
        }

        let self = this;

        if (this.domain.newRecord) {
            self.record = self.getDefaultData();
        }

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if (self.record.commRefNum && self.record.commRefNum != "") {
                self.saveData(self.record);
            } else {
                self.warningMessage = self.vari[0].ENTER_PROCEDURE_CODE;
                self.warningMessOkClickAction = () => {
                    setTimeout(() => {
                        $('#commRefNum').focus();
                    }, 500);
                };
                angular.element('#warningMessProcedureCodeFormView').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = self.getDefaultData();
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessprocedureCodeFormView').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
    }

    getDefaultData() {
        return {
            "businessUnit":         this.userData.businessUnit,
            "appliesToCalibration": 'T',
            "appliesToPm":          'F'

        };
    }

    warningMessOkClick() {
        let action = this.warningMessOkClickAction;
        this.warningMessOkClickAction = null;
        if (action) {
            action();
        }
    }

    isFieldSetDisabled() {
        return (this.domain.viewOnly
            || this.record.status == 'I'
            || this.record.businessUnit != this.userData.businessUnit);
    }
}

export default ProcedureCodeFormViewController;
