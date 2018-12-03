// LINT_TAG 367E9B40E18EB493289924F93E53A3FF50FF8DDEE693BFDA210A58F94637F901
'use strict';
import $log from 'hlog';
import PartCriticalityCodeController from '../partCriticalityCode.controller'

class PartCriticalityCodeFormViewController extends PartCriticalityCodeController {
    constructor(partCriticalityCodeFormViewService, dataService, $state, partCriticalityCodeDomain, $stateParams, $q, $scope, $location, $timeout, partCriticalityCodeService, messageDialogBoxService) {
        super("partCriticalityCodeFormView", partCriticalityCodeService, dataService, $state, partCriticalityCodeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.partCriticalityCodeFormViewService = partCriticalityCodeFormViewService;
        let self = this;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewPartCriticalityCodeRecord())
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('PART_CRITICALITY_CODE_RECORD_CHANGED', function (event, arg) {
            if (self.domain.newRecord) {
                self.changeRecordTo(self.getNewPartCriticalityCodeRecord())
            } else {
                self.changeRecordTo(self.domain.currentSelectedRecord);
            }
        });
        
        $scope.$on('SAVE_PART_CRITICALITY_CODE_CHANGES', (event) => {
            this.saveData();
        });
    }
        
    getNewPartCriticalityCodeRecord() {
        return {
            businessUnit: this.userData.businessUnit
        }
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
            if(this.userData.menuAccessMap.MDfrmPartCriticalityCode953 && this.userData.menuAccessMap.MDfrmPartCriticalityCode953.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit && this.record.RStatus != "I") {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
        }, 0);
    }

    validationCheck(){
        let isValid = true;
        if(!this.record.findingCode) {
            isValid = false;
            let warningMessage = this.vari[0].PLEASE_ENTER_A_PART_CRITICALITY_CODE_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_PART_CRITICALITY_CODE_BEFORE_CONTINUING : "PLEASE_ENTER_A_PART_CRITICALITY_CODE_BEFORE_CONTINUING";
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                if(response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    $("#partCriticality").focus();
                }
            });
        } else if(!this.record.findingCodeDesc) {
            isValid = false;
            let warningMessage = this.vari[0].PLEASE_ENTER_A_DESCRIPTION_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_DESCRIPTION_BEFORE_CONTINUING : "PLEASE_ENTER_A_DESCRIPTION_BEFORE_CONTINUING";
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                if(response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    $("#description").focus();
                }
            });
        }

        return isValid;
    }

    saveData(){
        if (!this.validationCheck()) {
            return;
        }
        let params = {
            findingCode: {
                ...this.record
            },
            businessUnit: this.record.businessUnit,
            isNew: this.domain.newRecord
        };

        this.partCriticalityCodeFormViewService.saveOrUpdateRecordPartCriticalityCode(params).then(data => {
            if(data.message){
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                $("#partCriticality").focus();
            } else if (data.findingCode){
                this.domain.currentSelectedRecord = data.findingCode;
                let index = this.domain.originalGridData.findIndex(item => item.GFindingCodesPk == this.domain.currentSelectedRecord.GFindingCodesPk);
                if(index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.GFindingCodesPk == this.domain.currentSelectedRecord.GFindingCodesPk);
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

export default PartCriticalityCodeFormViewController;
