// LINT_TAG 9DA1B0A24C0CA06A40AF5228EF342A9912EB4D228D524529531DDBE548CA2078
'use strict';
import $log from 'hlog';
import SourceCodeController from '../sourceCode.controller';

class SourceCodeFormViewController extends SourceCodeController {
    constructor(sourceCodeFormViewService, dataService, $state, sourceCodeDomain, $stateParams, $q, $scope, $location, $timeout, sourceCodeService, messageDialogBoxService) {
        super("sourceCodeFormView", sourceCodeService, dataService, $state, sourceCodeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.sourceCodeFormViewService = sourceCodeFormViewService;
        let self = this;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewSourceCodeRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('SOURCE_CODE_RECORD_CHANGED', function (event, arg) {
            if (self.domain.newRecord) {
                self.changeRecordTo(self.getNewSourceCodeRecord());
            } else {
                self.changeRecordTo(self.domain.currentSelectedRecord);
            }
        });

        $scope.$on('SAVE_SOURCE_CODE_CHANGES', (event) => {
            this.saveData();
        });
    }

    isFieldReadOnly() {
        return this.domain.isScreenReadOnly ||
            (this.domain.newRecord == false &&
                (this.objectIsEmpty(this.domain.currentSelectedRecord) ||
                    this.domain.currentSelectedRecord.rstatus != 'A' ||
                    this.domain.currentSelectedRecord.businessUnit != this.userData.businessUnit
                )
            );
    }

    getNewSourceCodeRecord() {
        return {
            "businessUnit": this.userData.businessUnit,
            "revisedBy":    this.userData.loginId
        };
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
            if (this.userData.menuAccessMap.CHfrmChSourceCode509 && this.userData.menuAccessMap.CHfrmChSourceCode509.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit) {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
        }, 0);
    }

    validationCheck() {
        let validate = true;
        if (!this.record.sourceCode) {
            let warningMessage = this.vari[0].PLEASE_ENTER_A_SOURCE_CODE_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_SOURCE_CODE_BEFORE_CONTINUING : 'PLEASE_ENTER_A_SOURCE_CODE_BEFORE_CONTINUING';
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            validate = false;
        }
        return validate;
    }

    saveData() {
        if (!this.validationCheck()) {
            return;
        }
        let params = {
            "source": {
                ...this.record,
                "rstatus": this.domain.newRecord ? 'A' : this.record.rstatus
            },
            "businessUnit": this.userData.businessUnit,
            "isNew":        this.domain.newRecord
        };

        this.sourceCodeService.updateSaveSourceCode(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].SOURCE_CODE);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.source) {
                this.domain.currentSelectedRecord = data.source;
                let index = this.domain.originalGridData.findIndex(item => item.sourceCode == this.domain.currentSelectedRecord.sourceCode);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.sourceCode == this.domain.currentSelectedRecord.sourceCode);
                if (index != -1) {
                    this.domain.originalGridDataResults[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridDataResults.push(this.domain.currentSelectedRecord);
                }
                this.domain.currentRecordIndex = this.domain.originalGridDataResults.indexOf(this.domain.currentSelectedRecord);
                this.domain.createMapSource();
                this.changeRecordTo(this.domain.currentSelectedRecord);
                this.clearFlags();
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
            case "tip:download":
                doLogout = false;
                break;
            case "unloadHandler":
                super.cleanup("unloadHandler");
                break;
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default SourceCodeFormViewController;
