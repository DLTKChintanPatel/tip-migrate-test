// LINT_TAG 9D33D35C5F3E63D171F2EF9E1D56B38840E75A1D514AFEEE23A1944D97FB14F4
'use strict';
import $log from 'hlog';
import CriteriaClassificationController from '../criteriaClassification.controller';

class CriteriaClassificationFormViewController extends CriteriaClassificationController {
    constructor(criteriaClassificationFormViewService, dataService, $state, criteriaClassificationDomain, $stateParams, $q, $scope, $location, $timeout, criteriaClassificationService, messageDialogBoxService) {
        super("criteriaClassificationFormView", criteriaClassificationService, dataService, $state, criteriaClassificationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.criteriaClassificationFormViewService = criteriaClassificationFormViewService;
        let self = this;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewCriteriaClassificationRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('CRITERIA_CLASSIFICATION_RECORD_CHANGED', function (event, arg) {
            if (self.domain.newRecord) {
                self.changeRecordTo(self.getNewCriteriaClassificationRecord());
            } else {
                self.changeRecordTo(self.domain.currentSelectedRecord);
            }
        });

        $scope.$on('SAVE_CRITERIA_CLASSIFICATION_CHANGES', (event) => {
            this.saveData();
        });
    }

    getNewCriteriaClassificationRecord() {
        return {
            "businessUnit": this.userData.businessUnit
        };
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
            if (this.userData.menuAccessMap.MDfrmCriteriaClassification953 && this.userData.menuAccessMap.MDfrmCriteriaClassification953.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit) {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
        }, 0);
    }

    validationCheck() {
        let isValid = true;
        if (!this.record.classification) {
            let warningMessage = this.vari[0].PLEASE_ENTER_A_CRITERIA_CLASSIFICATION_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_MACHINE_CODE_BEFORE_CONTINUING : 'PLEASE_ENTER_A_CRITERIA_CLASSIFICATION_BEFORE_CONTINUING';
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            isValid = false;
        }
        return isValid;
    }

    saveData() {
        if (!this.validationCheck()) {
            return;
        }
        let params = {
            "classCode": {
                ...this.record,
                "rstatus": this.domain.newRecord ? 'A' : this.record.rstatus
            },
            "businessUnit": this.userData.businessUnit,
            "isNew":        this.domain.newRecord
        };

        this.criteriaClassificationFormViewService.updateSaveClassCode(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.classCode) {
                this.domain.currentSelectedRecord = data.classCode;
                let index = this.domain.originalGridData.findIndex(item => item.classification == this.domain.currentSelectedRecord.classification);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.classification == this.domain.currentSelectedRecord.classification);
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

export default CriteriaClassificationFormViewController;
