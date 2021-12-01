// LINT_TAG DE2E1FE2DEA104970B1AB1A0BB014F13B08403A4EF9B99C51F753A8BA2688DE8
'use strict';
import $log from 'hlog';
import rskEscalationController from '../rskEscalation.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';

class rskEscalationResultController extends rskEscalationController {
    constructor(rskEscalationResultService, dataService, $state, rskescalationdomain, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService) {
        super('rskEscalationResult', dataService, rskescalationdomain, rskEscalationResultService, $state, $stateParams, $q, $scope, $timeout);
        this.$compile = $compile;
        this.rskEscalationResultService = rskEscalationResultService;
        this.messageDialogBoxService = messageDialogBoxService;
        if (this.domain.selectedEscalation) {
            this.resultObject = angular.copy(this.domain.selectedEscalation);
            this.copySelectedEscalation = angular.copy(this.domain.selectedEscalation);
            this.nextEscDate = this.frmtDateToDate( this.resultObject.nextEscDate, true);
            this.lastEscLoginid = this.resultObject.lastEscLoginid;
        }
        var self = this;
        $scope.$on('RSK_CHANGED', function () {
            self.rskChanged(self);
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
            } else if (toState.name.includes('rskescalationlist')) {
                self.domain.selectedEscalation = angular.copy(self.copySelectedEscalation);
            }
        });

        $scope.$on('tip:logout', () => {
            $log.info("rskEscalationResult tip:logout");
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

    rskChanged(self) {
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
                "rskRecord":      this.domain.selectedEscalation,
                "rskType":        this.domain.queriedData.rskType ? this.domain.queriedData.rskType : null,
                "rskNumber":      this.domain.queriedData.rskNumber ? this.domain.queriedData.rskNumber : null,
                "nextEscDate":    this.domain.queriedData.nextEscDate ? this.dateToFrmtDate(this.domain.queriedData.nextEscDate) : null,
                "businessUnit":   this.userData.businessUnit,
                "selectedStatus": this.domain.queriedData.selectedStatus,
            };
            this.rskEscalationResultService.saveRskEscalationData(params)
                .then(data => {
                    $log.info('saveRskEscalationData: ', data);
                    if (data.message) {
                        let warningMessage = data.message;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                    } else {
                        this.domain.EscalationList = data.rskList;
                        this.domain.originalGridData = angular.copy(data.rskList);
                        this.updateCurrentSelectedRecord(data.rskList);
                        this.rskChanged(this);
                        this.domain.disabledNavigationBar = false;
                    }
                });
        });
    }

    updateCurrentSelectedRecord(rskRecords) {
        if (!rskRecords || rskRecords.length == 0) {
            return;
        }
        this.domain.selectedEscalation = rskRecords.find((rskRecord) => (rskRecord.rsknumber == this.domain.selectedEscalation.rsknumber &&
            rskRecord.businessUnit == this.domain.selectedEscalation.businessUnit ));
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
            this.rskEscalationResultService.validateAssignToData( params ).then( data =>{
                if ( data.message ) {
                    if ( data.message.includes( "INVALID" ) ) {
                        let warningMessage = this.vari[0].ENTER_VALID_LOGINID;
                        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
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
        return this.domain.screenIsViewOnly || !this.resultObject ||
            this.resultObject.businessUnit != this.userData.businessUnit;
    }
}

export default rskEscalationResultController;