// LINT_TAG E98CCA4A5FF495D912FC7E0EF7EE857DEF3BC12E95EC9F0EEF333265B91D7B14
'use strict';
import $log from 'hlog';
import fmeEscalationController from '../fmeEscalation.controller';
import { openLoginIdFindForm } from '../../../../../common/loginIdFindForm/loginIdFindForm.controller';

class fmeEscalationResultController extends fmeEscalationController {
    constructor(fmeEscalationResultService, dataService, $state, fmeescalationdomain, $stateParams, $q, $scope, $compile, $timeout, messageDialogBoxService) {
        super('fmeEscalationResult', dataService, fmeescalationdomain, fmeEscalationResultService, $state, $stateParams, $q, $scope, $timeout);
        this.$compile = $compile;
        this.fmeEscalationResultService = fmeEscalationResultService;
        this.messageDialogBoxService = messageDialogBoxService;
        if (this.domain.currentSelectedRecord) {
            this.resultObject = angular.copy(this.domain.currentSelectedRecord);
            this.copySelectedEscalation = angular.copy(this.domain.currentSelectedRecord);
            this.nextEscDate = this.frmtDateToDate( this.resultObject.nextEscDate, true);
            this.lastEscLoginid = this.resultObject.lastEscLoginid;
        }
        let self = this;
        $scope.$on('FME_CHANGED', function () {
            self.fmeChanged(self);
        });

        $scope.$on('SAVE_ESCALATION_DATA', function (event, arg) {
            self.saveEscalationResultData();
            self.domain.disabledNavigationBar = false;
        });

        $scope.$on('CANCEL_ESCALATION_UPDATE', function (event, arg) {
            self.resultObject = angular.copy(self.copySelectedEscalation);
            let index = self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord);
            if (index >= 0) {
                self.domain.originalGridData.splice(index, 1, self.resultObject);
            }
            self.domain.currentGridResults.splice(self.currentRecordIndex, 1, self.resultObject);
            self.domain.currentSelectedRecord = self.resultObject;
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
            } else if (toState.name.includes('fmeescalationlist')) {
                self.domain.currentSelectedRecord = angular.copy(self.copySelectedEscalation);
            }
        });

        $scope.$on('tip:logout', () => {
            $log.info("fmeEscalationResult tip:logout");
            self.removeOrAddListeners(false);
            let doLogout = self.cleanup("tip:logout");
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

    fmeChanged(self) {
        self.copySelectedEscalation = angular.copy(self.domain.currentSelectedRecord);
        self.resultObject = self.domain.currentSelectedRecord;
        self.nextEscDate = self.frmtDateToDate( self.resultObject.nextEscDate, true );
        self.lastEscLoginid = self.resultObject.lastEscLoginid;
        self.domain.escalationDataEdited = false;
    }

    escalationUpdated() {
        this.domain.escalationDataEdited = true;
        this.domain.disabledNavigationBar = true;
    }

    allowUpdate () {
        return !this.domain.screenIsViewOnly && this.domain.currentSelectedRecord
            && this.domain.currentSelectedRecord.businessUnit == this.userData.businessUnit;
    }

    saveEscalationResultData() {
        this.validateEscalationId().then(success => {
            if (success) {
                this.validateNextEscDate().then(success => {
                    if (success) {
                        this.domain.currentSelectedRecord.lastEscLoginid = this.lastEscLoginid;
                        this.domain.currentSelectedRecord.nextEscDate =  this.dateToFrmtDate(this.nextEscDate);
                        let params = {
                            "fmeRecord":      this.domain.currentSelectedRecord,
                            "fmeType":        this.domain.queriedData.fmeType ? this.domain.queriedData.fmeType : null,
                            "fmeNumber":      this.domain.queriedData.fmeNumber ? this.domain.queriedData.fmeNumber : null,
                            "nextEscDate":    this.domain.queriedData.nextEscDate ? this.dateToFrmtDate(this.domain.queriedData.nextEscDate) : null,
                            "businessUnit":   this.userData.businessUnit,
                            "selectedStatus": this.domain.queriedData.selectedStatus,
                        };
                        this.fmeEscalationResultService.saveFmeEscalationData(params).then(data => {
                            $log.info('saveFmeEscalationData: ', data);
                            if (data.message) {
                                let warningMessage = data.message;
                                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                            } else {
                                let newRecord = data.fmeList ? data.fmeList.find(item => item.fmenumber == this.domain.currentSelectedRecord.fmenumber) : null;
                                if (newRecord) {
                                    angular.merge(this.domain.currentSelectedRecord, newRecord);
                                }
                                // this.domain.currentGridResults = data.fmeList;
                                // this.domain.originalGridData = angular.copy(data.fmeList);
                                this.fmeChanged(this);
                                this.domain.disabledNavigationBar = false;
                            }
                        });
                    }
                });
            }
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

    validateEscalationId() {
        return this.$q((resolve, reject) => {
            if (this.domain.escalationDataEdited && this.lastEscLoginid) {
                let params = {
                    "loginId":      this.lastEscLoginid,
                    "businessUnit": this.userData.businessUnit
                };
                this.fmeEscalationResultService.validateAssignToData( params ).then( data =>{
                    if ( data.message ) {
                        if ( data.message.includes( "INVALID" ) ) {
                            this.messageDialogBoxService.show(this.getVariMessage('ENTER_VALID_LOGINID'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                this.timeout(() => {
                                    $('#lastEscLoginid').focus();
                                    resolve(false);
                                }, 100);
                            });
                        } else {
                            this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                                resolve(false);
                            });
                        }
                    } else {
                        resolve(true);
                    }
                } );
            } else {
                resolve(true);
            }
        });
    }

    validateNextEscDate () {
        return this.$q((resolve, reject) => {
            if (this.nextEscDate) {
                resolve(true);
            } else {
                this.messageDialogBoxService.show(this.getVariMessage('INVALID_DATE_ENTERED'), this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                    this.timeout(() => {
                        $('#nextEscDate').focus();
                        resolve(false);
                    }, 100);
                });
            }
        });
    }

    drilldownEscalationId () {
        this.viewInfoDrilldown( this.lastEscLoginid, this.vari[0].LAST_ESC_ID, this.enums.INFO_DRILLDOWN_TYPE.ASSIGNTO );
    }
}

export default fmeEscalationResultController;