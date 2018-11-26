// LINT_TAG 789F6E8D73B619D86B735E44C3036C5ECFCC5B52F8B26EDB3B069F442F92F412
'use strict';
import $log from 'hlog';
import RiPriorityByPoLineNumberController from '../riPriorityByPoLineNumber.controller'

class RiPriorityByPoLineNumberFormViewController extends RiPriorityByPoLineNumberController {
    constructor(riPriorityByPoLineNumberFormViewService, dataService, $state, riPriorityByPoLineNumberDomain, $stateParams, $q, $scope, $location, $timeout, riPriorityByPoLineNumberService, messageDialogBoxService) {
        super("riPriorityByPoLineNumberFormView", riPriorityByPoLineNumberService, dataService, $state, riPriorityByPoLineNumberDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.riPriorityByPoLineNumberFormViewService = riPriorityByPoLineNumberFormViewService;
        let self = this;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewRiPriorityByPoLineNumberRecord())
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('RI_PRIORITY_BY_PO_LINE_NUMBER_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });
        
        $scope.$on('SAVE_RI_PRIORITY_BY_PO_LINE_NUMBER_CHANGES', (event) => {
            this.saveData();
        });
    }
        
    getNewRiPriorityByPoLineNumberRecord() {
        return {
            poNumber:"fdasfga",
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
            riPriorityByPoLineNumberRecord: {
                ...this.record
            },
            isNew: this.domain.newRecord
        };

        this.riPriorityByPoLineNumberFormViewService.saveOrUpdateRecord(params).then(data => {
            if(data.message){
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.riPriorityByPoLineNumberRecord){
                this.domain.currentSelectedRecord = data.riPriorityByPoLineNumberRecord;
                this.convertDataForUI(this.domain.currentSelectedRecord);
                let index = this.domain.originalGridData.findIndex(item => item.poNumber == this.domain.currentSelectedRecord.poNumber);
                if(index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.poNumber == this.domain.currentSelectedRecord.poNumber);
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

export default RiPriorityByPoLineNumberFormViewController;
