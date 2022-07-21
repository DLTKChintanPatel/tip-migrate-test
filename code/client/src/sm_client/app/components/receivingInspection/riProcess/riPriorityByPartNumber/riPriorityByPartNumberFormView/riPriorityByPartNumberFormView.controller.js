// LINT_TAG B58A442FB681D78D74EB94F98E03BEDBE7A3B9603DEA12283E62CF7E2C9E90D6
'use strict';
import $log from 'hlog';
import RiPriorityByPartNumberController from '../riPriorityByPartNumber.controller';
import { openPartNumberFindForm } from '../../../../common/partNumberFindForm/partNumberFindForm.controller';

class RiPriorityByPartNumberFormViewController extends RiPriorityByPartNumberController {
    constructor(riPriorityByPartNumberFormViewService, dataService, $state, riPriorityByPartNumberDomain, $stateParams, $q, $scope, $location, $timeout, riPriorityByPartNumberService, messageDialogBoxService) {
        super("riPriorityByPartNumberFormView", riPriorityByPartNumberService, dataService, $state, riPriorityByPartNumberDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.riPriorityByPartNumberFormViewService = riPriorityByPartNumberFormViewService;
        let self = this;
        this.partNumberMRUValues = this.dataService.getMRUList('partNumberMRU');

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewRiPriorityByPartNumberRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('RI_PRIORITY_BY_PART_NUMBER_RECORD_CHANGED', function (event, arg) {
            if (self.domain.newRecord) {
                self.changeRecordTo(self.getNewRiPriorityByPartNumberRecord());
            } else {
                self.changeRecordTo(self.domain.currentSelectedRecord);
            }
        });

        $scope.$on('SAVE_RI_PRIORITY_BY_PART_NUMBER_CHANGES', (event) => {
            this.saveData();
        });
    }

    getNewRiPriorityByPartNumberRecord() {
        return {
            "partNumber":   null,
            "clearDate":    new Date(),
            "businessUnit": this.userData.businessUnit
        };
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
            if (this.userData.menuAccessMap.RIfrmRiPriorityPart23 && this.userData.menuAccessMap.RIfrmRiPriorityPart23.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit) {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
        }, 0);
    }

    validationCheck() {
        let isValid = true;
        if (!this.record.partNumber && this.domain.newRecord) {
            let warningMessage = this.vari[0]['PARTNUM_REQUIRED'] ? this.vari[0]['PARTNUM_REQUIRED'] : 'PARTNUM_REQUIRED';
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            isValid = false;
        }

        return isValid;
    }

    saveData() {
        if (!this.validationCheck()) {
            return;
        }
        this.updateMRUs();
        let params = {
            "riPriorityRecord": this.copyAndConvertDataForServer(this.record),
            "isNew":            this.domain.newRecord
        };

        this.riPriorityByPartNumberFormViewService.saveOrUpdateRiPriority(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.riPriorityRecord) {
                this.domain.currentSelectedRecord = data.riPriorityRecord;
                this.convertDataForUI(this.domain.currentSelectedRecord);
                let index = this.domain.originalGridData.findIndex(item => item.partNumber == this.domain.currentSelectedRecord.partNumber);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.partNumber == this.domain.currentSelectedRecord.partNumber);
                if (index != -1) {
                    this.domain.originalGridDataResults[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridDataResults.push(this.domain.currentSelectedRecord);
                }
                this.domain.createMapSource();
                this.changeRecordTo(this.domain.currentSelectedRecord);
                this.clearFlags();
                if (data.priorityChangeList && data.priorityChangeList.length > 0) {
                    let warningMessage = this.vari[0].OPEN_RECEIPTS_AGAINST_NEW_PRIORITY;
                    warningMessage = warningMessage.replace("%1%", this.vari[0].PART_NUMBER);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.updateRiRecordsPrioritys();
                        }
                    });
                }
            }
        });
    }

    updateRiRecordsPrioritys() {
        let params = {
            "riPriorityRecord": this.copyAndConvertDataForServer(this.record),
            "loginId":          this.userData.loginId,
            "businessUnit":     this.userData.businessUnit
        };

        this.riPriorityByPartNumberFormViewService.updateRiRecordsPriority(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    updateMRUs () {
        if (this.record.partNumber) {
            this.dataService.addMRUEntry('partNumberMRU', this.record.partNumber);
        }
    }

    partNumberFindFormGridClickOK ( rows ) {
        angular.element('#partNumberQuery').modal('hide');
        if ( rows && rows.length > 0 ) {
            this.record.partNumber = rows[0].partNumber;
            this.dataModified();
        }
    }

    openPartNumberFindForm () {
        this.findFormLoaded.partNumber = true;
        setTimeout(() => {
            openPartNumberFindForm(this, false);
        }, 0);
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

export default RiPriorityByPartNumberFormViewController;
