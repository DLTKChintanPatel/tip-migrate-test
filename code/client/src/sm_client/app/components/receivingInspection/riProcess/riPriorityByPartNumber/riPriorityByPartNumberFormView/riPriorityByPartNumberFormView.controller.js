// LINT_TAG 7FD3A078EDBC35A9B7996D3DC444026CD796ED577B3EE0B0BAA1AF8D959D35D6
'use strict';
import $log from 'hlog';
import RiPriorityByPartNumberController from '../riPriorityByPartNumber.controller'

class RiPriorityByPartNumberFormViewController extends RiPriorityByPartNumberController {
    constructor(riPriorityByPartNumberFormViewService, dataService, $state, riPriorityByPartNumberDomain, $stateParams, $q, $scope, $location, $timeout, riPriorityByPartNumberService, messageDialogBoxService) {
        super("riPriorityByPartNumberFormView", riPriorityByPartNumberService, dataService, $state, riPriorityByPartNumberDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.riPriorityByPartNumberFormViewService = riPriorityByPartNumberFormViewService;
        let self = this;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewRiPriorityByPartNumberRecord())
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('RI_PRIORITY_BY_PART_NUMBER_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });
        
        $scope.$on('SAVE_RI_PRIORITY_BY_PART_NUMBER_CHANGES', (event) => {
            this.saveData();
        });
    }
        
    getNewRiPriorityByPartNumberRecord() {
        return {
            partNumber: "",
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
            riPriorityByPartNumberRecord: {
                ...this.record
            },
            isNew: this.domain.newRecord
        };

        this.riPriorityByPartNumberFormViewService.saveOrUpdateRecord(params).then(data => {
            if(data.message){
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.riPriorityByPartNumberRecord){
                this.domain.currentSelectedRecord = data.riPriorityByPartNumberRecord;
                this.convertDataForUI(this.domain.currentSelectedRecord);
                let index = this.domain.originalGridData.findIndex(item => item.partNumber == this.domain.currentSelectedRecord.partNumber);
                if(index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.partNumber == this.domain.currentSelectedRecord.partNumber);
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

export default RiPriorityByPartNumberFormViewController;
