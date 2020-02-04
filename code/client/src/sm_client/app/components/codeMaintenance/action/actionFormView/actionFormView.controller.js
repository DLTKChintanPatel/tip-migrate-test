// LINT_TAG F5EA39471AA799751CE40549F5D664B7EEEE16782E4BB8ACAF27CA2FA7310EA4
'use strict';
import $log from 'hlog';
import ActionController from '../action.controller';

class ActionFormViewController extends ActionController {
    constructor(actionFormViewService, dataService, $state, actionDomain, $stateParams, $q, $scope, $location, $timeout, actionService, messageDialogBoxService) {
        super("actionFormView", actionService, dataService, $state, actionDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.actionFormViewService = actionFormViewService;
        let self = this;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewActionRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('RI_CLAUSE_RECORD_CHANGED', function (event, arg) {
            if (self.domain.newRecord) {
                self.changeRecordTo(self.getNewActionRecord());
            } else {
                self.changeRecordTo(self.domain.currentSelectedRecord);
            }
        });

        $scope.$on('SAVE_RI_CLAUSE_CHANGES', (event) => {
            this.saveData();
        });
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
            this.record.isReplacementAction = this.record.isReplacementAction === 'T';
            if (this.userData.menuAccessMap.MDfrmAction953 && this.userData.menuAccessMap.MDfrmAction953.accessType == 'E' && this.record && this.userData.businessUnit == this.record.businessUnit) {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
        }, 0);
    }

    getNewActionRecord() {
        return {
            "businessUnit": this.userData.businessUnit,
            "RStatus":      'A'
        };
    }

    validationCheck() {
        if (!this.record.actionCode || !this.record.actionCode.trim()) {
            this.messageDialogBoxService.show(this.vari[0].MISSING_ACTION_CODE, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#actionCode').focus();
            });
            return true;
        } else if (!this.record.actionCodeDesc || !this.record.actionCodeDesc.trim()) {
            this.messageDialogBoxService.show(this.vari[0].PLEASE_ENTER_DESCRIPTION_BEFORE_CONTINUING, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                $('#actionCodeDesc').focus();
            });
            return true;
        }
        return false;
    }

    saveData() {
        if (this.validationCheck()) {
            return;
        }
        let params = {
            "actionCode": {
                ...this.record
            },
            "isNew":        this.domain.newRecord,
            "businessUnit": this.userData.businessUnit
        };
        params.actionCode.isReplacementAction = params.actionCode.isReplacementAction === true ? 'T' : 'F';

        this.actionFormViewService.saveOrUpdateActionCode(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                if (data.message === 'DUPLICATE_ACTION_CODE') {
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                        $('#actionCode').focus();
                    });
                } else {
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
            } else if (data.actionCode) {
                this.domain.currentSelectedRecord = data.actionCode;
                let index = this.domain.originalGridData.findIndex(item => item.actionCode == this.domain.currentSelectedRecord.actionCode);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.actionCode == this.domain.currentSelectedRecord.actionCode);
                if (index != -1) {
                    this.domain.originalGridDataResults[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridDataResults.push(this.domain.currentSelectedRecord);
                }
                this.domain.createMapSource();
                this.clearFlags();
                this.Scope.$broadcast('RI_CLAUSE_RECORD_CHANGED');
            }
        });
    }

    cleanup ( eventType, event ) {
        $log.info( "cleanup eventType =" + eventType );
        var doLogout = true;
        switch ( eventType ) {
            case "stateChange":
                super.cleanup();
                $log.info( "goingtostate=", super.getGoingToState() );
                if (this.domain.recordEdited) {
                    event.preventDefault();
                    let warningMessage = this.vari[0].SAVE_DATA_WARNING;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                }
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default ActionFormViewController;
