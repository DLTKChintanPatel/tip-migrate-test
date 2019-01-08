// LINT_TAG 72AE1C6F9374CC4C10A78EF304C7FAC6BE29202CB5582F844DF6B13908313553
'use strict';
import $log from 'hlog';
import CriteriaClassificationController from '../criteriaClassification.controller'

class CriteriaClassificationFormViewController extends CriteriaClassificationController {
    constructor(criteriaClassificationFormViewService, dataService, $state, criteriaClassificationDomain, $stateParams, $q, $scope, $location, $timeout, criteriaClassificationService, messageDialogBoxService) {
        super("criteriaClassificationFormView", criteriaClassificationService, dataService, $state, criteriaClassificationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.criteriaClassificationFormViewService = criteriaClassificationFormViewService;
        let self = this;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewCriteriaClassificationRecord())
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('CRITERIA_CLASSIFICATION_RECORD_CHANGED', function (event, arg) {
            if (self.domain.newRecord) {
                self.changeRecordTo(self.getNewCriteriaClassificationRecord())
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
            businessUnit: this.userData.businessUnit
        }
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
            if(this.userData.menuAccessMap.MDfrmCriteriaClassification953 && this.userData.menuAccessMap.MDfrmCriteriaClassification953.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit) {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
        }, 0);
    }

    validationCheck(){
        return false;
    }

    saveData(){
        if (this.validationCheck()) {
            return;
        }
        let params = {
            classCode: {
                ...this.record,
               rstatus: this.domain.newRecord ? 'A' : this.record.rstatus
            },
            businessUnit: this.userData.businessUnit,
            isNew: this.domain.newRecord
        };

        this.criteriaClassificationFormViewService.updateSaveClassCode(params).then(data => {
            if(data.message){
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.classCode){
                this.domain.currentSelectedRecord = data.classCode;
                let index = this.domain.originalGridData.findIndex(item => item.classification == this.domain.currentSelectedRecord.classification);
                if(index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.classification == this.domain.currentSelectedRecord.classification);
                if(index != -1) {
                    this.domain.originalGridDataResults[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridDataResults.push(this.domain.currentSelectedRecord);
                }
                this.domain.createMapSource();
                this.changeRecordTo(this.domain.currentSelectedRecord);
                this.clearFlags();
            }
        })
    }
}

export default CriteriaClassificationFormViewController;
