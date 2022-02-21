// LINT_TAG F2C5CEE489BCF77FA65AEB2484F4860C64EFF99EF9147371CC4033B0C23C48B9
'use strict';
import $log from 'hlog';
import FindingCodeController from '../findingCode.controller';

class FindingCodeFormViewController extends FindingCodeController {
    constructor(findingCodeFormViewService, dataService, $state, findingCodeDomain, $stateParams, $q, $scope, $location, $timeout, findingCodeService, messageDialogBoxService) {
        super("findingCodeFormView", findingCodeService, dataService, $state, findingCodeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.findingCodeFormViewService = findingCodeFormViewService;
        let self = this;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewFindingCodeRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('FINDING_CODE_RECORD_CHANGED', function (event, arg) {
            if (self.domain.newRecord) {
                self.changeRecordTo(self.getNewFindingCodeRecord());
            } else {
                self.changeRecordTo(self.domain.currentSelectedRecord);
            }
        });

        $scope.$on('SAVE_FINDING_CODE_CHANGES', (event) => {
            this.saveData();
        });
    }

    getNewFindingCodeRecord() {
        return {
            "businessUnit":                  this.userData.businessUnit,
            "isReplacementFindingValue":     false,
            "isDfltReplacementFindingValue": false,
            "RStatus":                       "A"
        };
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
            if (this.userData.menuAccessMap.MDfrmFinding953 && this.userData.menuAccessMap.MDfrmFinding953.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit && this.record.RStatus != "I") {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
        }, 0);
    }

    validationCheck() {
        let isValid = true;
        if (!this.record.findingCode) {
            isValid = false;
            let warningMessage = this.vari[0].PLEASE_ENTER_A_FINDING_CODE_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_FINDING_CODE_BEFORE_CONTINUING : "PLEASE_ENTER_A_FINDING_CODE_BEFORE_CONTINUING";
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    $("#findingCode").focus();
                }
            });
        } else if (!this.record.findingCodeDesc) {
            isValid = false;
            let warningMessage = this.vari[0].PLEASE_ENTER_A_DESCRIPTION_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_DESCRIPTION_BEFORE_CONTINUING : "PLEASE_ENTER_A_DESCRIPTION_BEFORE_CONTINUING";
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    $("#description").focus();
                }
            });
        }

        return isValid;
    }

    saveData() {
        if (!this.validationCheck()) {
            return;
        }

        this.convertDataForServer(this.record);
        let params = {
            "findingCode": {
                ...this.record
            },
            "businessUnit": this.record.businessUnit,
            "isNew":        this.domain.newRecord
        };

        this.findingCodeFormViewService.saveOrUpdateFindingCode(params).then(data => {
            if (data.message) {
                //DUPLICATE_RECORD_IN_OTHER_BU
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                warningMessage = warningMessage.replace("%1%", this.vari[0].FINDING_CODE);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                $("#findingCode").focus();
            } else if (data.findingCode) {
                this.domain.currentSelectedRecord = data.findingCode;
                this.convertDataForUI(this.domain.currentSelectedRecord);
                let index = this.domain.originalGridData.findIndex(item => item.gfindingCodesPk == this.domain.currentSelectedRecord.gfindingCodesPk);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.gfindingCodesPk == this.domain.currentSelectedRecord.gfindingCodesPk);
                if (index != -1) {
                    this.domain.originalGridDataResults[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridDataResults.push(this.domain.currentSelectedRecord);
                }
                this.domain.createMapSource();
                this.changeRecordTo(this.domain.currentSelectedRecord);
                this.clearFlags();
            }
        });
    }

    defaultMandatoryReplacementModified() {
        if (this.record.isDfltReplacementFindingValue) {
            this.record.isReplacementFindingValue = true;
        }

        this.dataModified();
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

export default FindingCodeFormViewController;
