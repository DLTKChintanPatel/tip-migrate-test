// LINT_TAG 1FA1F182EA50B33C87FEDB66B9B6F295CEE34347D57C2A64E6414E48E35D6316
'use strict';
import $log from 'hlog';
import caEscalationController from '../caEscalation.controller';
import GridController from '../../../../../grid/grid.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../../../../grid/grid.controller';

class caEscalationResultController extends caEscalationController {
    constructor(caEscalationResultService, dataService, $state, caescalationdomain, $stateParams, $q, $scope, $compile, $timeout) {
        super('caEscalationResult', dataService, caescalationdomain, caEscalationResultService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.$compile = $compile;
        this.domain = caescalationdomain;
        this.caEscalationResultService = caEscalationResultService;
        this.userData = this.dataService.getUser().getUserData();
        this.domain.escalationDataEdited = false;
        this.domain.disabledNavigationBar = false;
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        if (this.domain.selectedEscalation) {
            this.resultObject = this.domain.selectedEscalation;
            this.copySelectedEscalation = this.domain.selectedEscalation;
            this.nextEscDate = this.frmtDateToDate( this.resultObject.nextEscDate, true);
            this.caFlwActionDue = this.frmtDateToDate( this.resultObject.caFlwActionDue, true);
            this.dateResponseReceived = this.frmtDateToDate( this.resultObject.dateResponseReceived, true);
            this.caExtension = this.frmtDateToDate( this.resultObject.caExtension, true);
            this.customerDueDate = this.frmtDateToDate( this.resultObject.customerDueDate, true);
            this.lastEscLoginid = this.resultObject.lastEscLoginid;
        }
        var self = this;
        $scope.$on('CA_CHANGED', function (event, arg) {
            self.resultObject = self.domain.selectedEscalation;
            self.nextEscDate = self.frmtDateToDate( self.resultObject.nextEscDate, true );
            self.caFlwActionDue = self.frmtDateToDate( self.resultObject.caFlwActionDue, true);
            self.dateResponseReceived = self.frmtDateToDate( self.resultObject.dateResponseReceived, true);
            self.caExtension = self.frmtDateToDate( self.resultObject.caExtension, true);
            self.customerDueDate = self.frmtDateToDate( self.resultObject.customerDueDate, true);
            self.lastEscLoginid = self.resultObject.lastEscLoginid;
            self.domain.escalationDataEdited = false;
        });

        $scope.$on('SAVE_ESCALATION_DATA', function (event, arg) {
            self.saveEscalationResultData();
            self.domain.disabledNavigationBar = false;
        });

        $scope.$on('CANCEL_ESCALATION_UPDATE', function (event, arg) {
            self.resultObject = self.copySelectedEscalation;
            self.nextEscDate = self.frmtDateToDate( self.resultObject.nextEscDate, true );
            self.caFlwActionDue = self.frmtDateToDate( self.resultObject.caFlwActionDue, true);
            self.dateResponseReceived = self.frmtDateToDate( self.resultObject.dateResponseReceived, true);
            self.caExtension = self.frmtDateToDate( self.resultObject.caExtension, true);
            self.customerDueDate = self.frmtDateToDate( self.resultObject.customerDueDate, true);
            self.lastEscLoginid = self.resultObject.lastEscLoginid;
            self.domain.escalationDataEdited = false;
            self.domain.disabledNavigationBar = false;
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.escalationDataEdited) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#caEscalationWarningModal').modal('show');
            }
        });

        $scope.$on('tip:logout', () => {
            $log.info("caEscalationResult tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });
    }

    escalationUpdated() {
        this.domain.escalationDataEdited = true;
        this.domain.disabledNavigationBar = true;
    }

    saveEscalationResultData() {
        let deffered = $.Deferred();
        this.validateEscalationId(deffered);
        deffered.then(() => {
            this.domain.selectedEscalation.whoModified = this.userData.loginId;
            this.domain.selectedEscalation.dateModified = this.getCurrentDate();
            this.domain.selectedEscalation.lastEscLoginid = this.lastEscLoginid;
            this.domain.selectedEscalation.nextEscDate =  this.dateToFrmtDate(this.nextEscDate);
            let params = {
                "correct":          this.domain.selectedEscalation,
                "caType":           this.domain.queriedData.caType ? this.domain.queriedData.caType : null,
                "canumber":         this.domain.queriedData.canumber ? this.domain.queriedData.canumber : null,
                "nextEscDate":      this.nextEscDate ? this.dateToFrmtDate(this.nextEscDate) : null,
                "businessUnit":     this.userData.businessUnit,
                "selectedNcStatus": this.domain.queriedData.selectedStatus // DDD: TODO - Change name
            };
            this.dataService.saveCaEscalationData(params)
                .then(data => {
                    $log.info('saveCaescalationData: ', data);
                    if (data.data.message) {
                        if ( data.data.message == "INVALID_LOGINID") {
                            this.warningMessage = this.vari[0].INVALID_LOGINID;
                            angular.element('#caEscalationWarningModal').modal('show');
                        } else {
                            this.warningMessage = data.data.message;
                            angular.element('#caEscalationWarningModal').modal('show');
                        }
                    } else {
                        this.domain.EscalationList = data.data.caList;
                        this.domain.escalationDataEdited = false;
                        this.domain.disabledNavigationBar = false;
                    }
                });
        });
    }

    //Find Form Start
    openLoginIdFindForm() {
        angular.element('#loginIdQuery').modal('show');
        openLoginIdFindForm(this, false);
    }

    loginIdFindFormGridClickOK(data) {
        angular.element('#loginIdQuery').modal('hide');
        if (data && data.length > 0 && data[0] && data[0].loginId) {
            this.lastEscLoginid = data[0].loginId;
            this.escalationUpdated();
        }
    }
    //Find Form End

    validateEscalationId(deffered) {
        if (this.domain.escalationDataEdited && this.lastEscLoginid) {
            let params = {
                "loginId":      this.lastEscLoginid,
                "businessUnit": this.userData.businessUnit
            };
            this.caEscalationResultService.validateAssignToDataForNc( params ).then( data =>{
                if ( data.message ) {
                    if ( data.message.includes( "INVALID" ) ) {
                        this.warningMessage = this.vari[0].ENTER_VALID_LOGINID;
                        angular.element( '#caEscalationWarningModal' ).modal( 'show' );
                        deffered.reject();
                    }
                } else {
                    deffered.resolve();
                }
            } );
        } else {
            deffered.resolve();
        }
    }

    drilldownEscalationId () {
        this.viewInfoDrilldown( this.lastEscLoginid, this.vari[0].LAST_ESC_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }
}

export default caEscalationResultController;