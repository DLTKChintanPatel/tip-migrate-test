// LINT_TAG C20089D0766CB84317C850C50773C654654A2382D2F060AAA1D6539A3972DF5B
'use strict';
import $log from 'hlog';
import cmEscalationController from '../cmEscalation.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';

class cmEscalationResultController extends cmEscalationController {
    constructor(cmEscalationResultService, dataService, $state, cmescalationdomain, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService) {
        super('cmEscalationResult', dataService, cmescalationdomain, cmEscalationResultService, $state, $stateParams, $q, $scope, $timeout);
        this.$compile = $compile;
        this.cmEscalationResultService = cmEscalationResultService;
        this.messageDialogBoxService = messageDialogBoxService;
        if (this.domain.selectedEscalation) {
            this.resultObject = angular.copy(this.domain.selectedEscalation);
            this.copySelectedEscalation = angular.copy(this.domain.selectedEscalation);
            this.nextEscDate = this.frmtDateToDate( this.resultObject.nextEscDate, true);
            this.lastEscLoginid = this.resultObject.lastEscLoginid;
        }
        var self = this;
        $scope.$on('CM_CHANGED', function () {
            self.cmChanged(self);
        });

        $scope.$on('SAVE_ESCALATION_DATA', function (event, arg) {
            self.saveEscalationResultData();
            self.domain.disabledNavigationBar = false;
        });

        $scope.$on('CANCEL_ESCALATION_UPDATE', function (event, arg) {
            self.resultObject = angular.copy(self.copySelectedEscalation);
            self.nextEscDate = self.frmtDateToDate( self.resultObject.nextEscDate, true );
            self.lastEscLoginid = self.resultObject.lastEscLoginid;
            self.domain.escalationDataEdited = false;
            self.domain.disabledNavigationBar = false;
        });

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.escalationDataEdited) {
                event.preventDefault();
                let warningMessage = self.vari[0].SAVE_DATA_WARNING;
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (toState.name.includes('cmescalationlist')) {
                self.domain.selectedEscalation = angular.copy(self.copySelectedEscalation);
            }
        });

        $scope.$on('tip:logout', () => {
            $log.info("cmEscalationResult tip:logout");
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

    cmChanged(self) {
        self.resultObject = self.domain.selectedEscalation;
        self.nextEscDate = self.frmtDateToDate( self.resultObject.nextEscDate, true );
        self.lastEscLoginid = self.resultObject.lastEscLoginid;
        self.domain.escalationDataEdited = false;
    }

    escalationUpdated() {
        this.domain.escalationDataEdited = true;
        this.domain.disabledNavigationBar = true;
    }

    saveEscalationResultData() {
        let deffered = $.Deferred();
        this.validateEscalationId(deffered);
        deffered.then(() => {
            this.domain.selectedEscalation.lastEscLoginid = this.lastEscLoginid;
            this.domain.selectedEscalation.nextEscDate =  this.dateToFrmtDate(this.nextEscDate);
            let params = {
                "cmRecord":      this.domain.selectedEscalation,
                "cmType":        this.domain.queriedData.cmType ? this.domain.queriedData.cmType : null,
                "cmNumber":      this.domain.queriedData.cmNumber ? this.domain.queriedData.cmNumber : null,
                "nextEscDate":    this.domain.queriedData.nextEscDate ? this.dateToFrmtDate(this.domain.queriedData.nextEscDate) : null,
                "businessUnit":   this.userData.businessUnit,
                "selectedStatus": this.domain.queriedData.selectedStatus,
            };
            this.cmEscalationResultService.saveCmEscalationData(params)
                .then(data => {
                    $log.info('saveCmEscalationData: ', data);
                    if (data.message) {
                        this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.EscalationList = data.cmList;
                        this.domain.originalGridData = angular.copy(data.cmList);
                        this.cmChanged(this);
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
            this.cmEscalationResultService.validateAssignToData( params ).then( data =>{
                if ( data.message ) {
                    if ( data.message.includes( "INVALID" ) ) {
                        let warningMessage = this.vari[0].ENTER_VALID_LOGINID;
                        this.messageDialogBoxService.show(this.getVariMessage(warningMessage), this.enums.MESSAGE_DIALOG_BOX.OK);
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

    disableInput() {
        return this.domain.screenIsViewOnly || !this.domain.selectedEscalation || this.domain.selectedEscalation.businessUnit != this.userData.businessUnit;
    }
}

export default cmEscalationResultController;