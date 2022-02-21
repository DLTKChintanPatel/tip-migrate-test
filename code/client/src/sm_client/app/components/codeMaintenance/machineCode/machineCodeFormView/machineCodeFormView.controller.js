// LINT_TAG 21F75F901AB51B82B32CFEACB1FB8F571E410D21C1F4204BA15D082B44C8C94B
'use strict';
import $log from 'hlog';
import MachineCodeController from '../machineCode.controller';

class MachineCodeFormViewController extends MachineCodeController {
    constructor(machineCodeFormViewService, dataService, $state, machineCodeDomain, $stateParams, $q, $scope, $location, $timeout, machineCodeService, messageDialogBoxService) {
        super("machineCodeFormView", machineCodeService, dataService, $state, machineCodeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.machineCodeFormViewService = machineCodeFormViewService;
        let self = this;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewMachineCodeRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('MACHINE_CODE_RECORD_CHANGED', (event, arg) => {
            if (this.domain.newRecord) {
                this.changeRecordTo(this.getNewMachineCodeRecord());
            } else {
                this.changeRecordTo(this.domain.currentSelectedRecord);
            }
        });

        $scope.$on('SAVE_MACHINE_CODE_CHANGES', (event) => {
            this.saveData();
        });
    }

    getNewMachineCodeRecord() {
        return {
            "businessUnit": this.userData.businessUnit
        };
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
            if (this.userData.menuAccessMap.MDfrmMachineCode953 && this.userData.menuAccessMap.MDfrmMachineCode953.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit && this.record.rstatus != "I") {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
        }, 0);
    }

    validationCheck() {
        let isValid = true;
        if (!this.record.machine) {
            let warningMessage = this.vari[0].PLEASE_ENTER_A_MACHINE_CODE_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_MACHINE_CODE_BEFORE_CONTINUING : 'PLEASE_ENTER_A_MACHINE_CODE_BEFORE_CONTINUING';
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
            "spcMachine": {
                ...this.record,
            },
            "isNew":        this.domain.newRecord,
            "businessUnit": this.record.businessUnit
        };

        this.machineCodeFormViewService.saveOrUpdateSpcMachine(params).then(data => {
            if (data.message) {
                //DUPLICATE_RECORD_IN_OTHER_BU
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                warningMessage = warningMessage.replace("%1%", this.vari[0].MACHINE_CODE);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.spcMachine) {
                this.domain.currentSelectedRecord = data.spcMachine;
                let index = this.domain.originalGridData.findIndex(item => item.spcMachinesPk == this.domain.currentSelectedRecord.spcMachinesPk);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.spcMachinesPk == this.domain.currentSelectedRecord.spcMachinesPk);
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
        }
        return doLogout;
    }
}

export default MachineCodeFormViewController;
