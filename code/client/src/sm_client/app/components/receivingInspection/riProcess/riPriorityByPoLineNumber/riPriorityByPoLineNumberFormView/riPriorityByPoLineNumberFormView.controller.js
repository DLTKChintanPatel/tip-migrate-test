// LINT_TAG 7B08FD9D4A0DC02AA3A2DA922685F5EFF39C2492C03A88764601EAF840E8280C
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
            if(self.domain.newRecord) {
                self.changeRecordTo(self.getNewRiPriorityByPoLineNumberRecord())
            } else {
                self.changeRecordTo(self.domain.currentSelectedRecord);
            }
        });
        
        $scope.$on('SAVE_RI_PRIORITY_BY_PO_LINE_NUMBER_CHANGES', (event) => {
            this.saveData();
        });
    }
        
    getNewRiPriorityByPoLineNumberRecord() {
        return {
            poNumber: null,
            businessUnit: this.userData.businessUnit,
            clearDate: new Date()
        }
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
            if(this.userData.menuAccessMap.RIfrmRiPriorityPo23 && this.userData.menuAccessMap.RIfrmRiPriorityPo23.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit) {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
        }, 0);
    }

    validationCheck(){
        let isValid = true;
        if(!this.record.poNumber && this.domain.newRecord) {
            let warningMessage = this.vari[0]['PLEASE_ENTER_A_PO_NUMBER'] ? this.vari[0]['PLEASE_ENTER_A_PO_NUMBER'] : 'PLEASE_ENTER_A_PO_NUMBER';
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            isValid = false;
        } else if(!this.record.lineNumber && this.domain.newRecord) {
            let warningMessage = this.vari[0]['PLEASE_ENTER_A_PO_LINE_NUMBER'] ? this.vari[0]['PLEASE_ENTER_A_PO_LINE_NUMBER'] : 'PLEASE_ENTER_A_PO_LINE_NUMBER';
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            isValid = false;
        }

        return isValid;
    }

    saveData(){
        if (!this.validationCheck()) {
            return;
        }
        let params = {
            riPriorityRecord: this.copyAndConvertDataForServer(this.record),
            isNew: this.domain.newRecord
        };

        this.riPriorityByPoLineNumberFormViewService.saveOrUpdateRiPriority(params).then(data => {
            if(data.message){
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.riPriorityRecord){
                this.domain.currentSelectedRecord = data.riPriorityRecord;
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

export default RiPriorityByPoLineNumberFormViewController;
