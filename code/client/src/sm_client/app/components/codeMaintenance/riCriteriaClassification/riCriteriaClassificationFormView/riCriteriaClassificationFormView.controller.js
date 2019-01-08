// LINT_TAG 56A64081742E41F4B8606916B3CEE7EEF15F0B34C1A447DD7F75AE426B5D9FAE
'use strict';
import $log from 'hlog';
import RiCriteriaClassificationController from '../riCriteriaClassification.controller'

class RiCriteriaClassificationFormViewController extends RiCriteriaClassificationController {
    constructor(riCriteriaClassificationFormViewService, dataService, $state, riCriteriaClassificationDomain, $stateParams, $q, $scope, $location, $timeout, riCriteriaClassificationService, messageDialogBoxService) {
        super("riCriteriaClassificationFormView", riCriteriaClassificationService, dataService, $state, riCriteriaClassificationDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        let self = this;
        this.scope = $scope;
        this.location = $location;
        this.riCriteriaClassificationFormViewService = riCriteriaClassificationFormViewService;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewRiCriteriaClassificationRecord())
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('RI_CRITERIA_CLASSIFICATION_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });
        
        $scope.$on('SAVE_RI_CRITERIA_CLASSIFICATION_CHANGES', (event) => {
            this.saveData();
        });
    }
        
    getNewRiCriteriaClassificationRecord() {
        return {
            businessUnit: this.userData.businessUnit
        }
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
            if(this.userData.menuAccessMap.CAfrmCaType416 && this.userData.menuAccessMap.CAfrmCaType416.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit) {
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
            riCriteriaClassificationRecord: {
                ...this.record,
                
               rstatus: this.domain.newRecord ? 'A' : this.record.rstatus
            },
            isNew: this.domain.newRecord
        };

        this.riCriteriaClassificationFormViewService.saveOrUpdateRecord(params).then(data => {
            if(data.message){
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.riCriteriaClassificationRecord){
                this.domain.currentSelectedRecord = data.riCriteriaClassificationRecord;
                let index = this.domain.originalGridData.findIndex(item => item.riCriteriaClassification == this.domain.currentSelectedRecord.riCriteriaClassification);
                if(index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.riCriteriaClassification == this.domain.currentSelectedRecord.riCriteriaClassification);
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

export default RiCriteriaClassificationFormViewController;
