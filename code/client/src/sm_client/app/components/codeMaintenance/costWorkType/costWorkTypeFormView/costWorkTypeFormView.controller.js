// LINT_TAG 29C9586B2483F6E35ACEE2CCA704B1EF53871F24C119D9DC75C1B7483A79F5CF
'use strict';
import $log from 'hlog';
import CostWorkTypeController from '../costWorkType.controller';

class CostWorkTypeFormViewController extends CostWorkTypeController {
    constructor(costWorkTypeFormViewService, dataService, $state, costWorkTypeDomain, $stateParams, $q, $scope, $location, $timeout, costWorkTypeService, messageDialogBoxService) {
        super("costWorkTypeFormView", costWorkTypeService, dataService, $state, costWorkTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.costWorkTypeFormViewService = costWorkTypeFormViewService;
        let self = this;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewCostWorkTypeRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('COST_WORK_TYPE_RECORD_CHANGED', function (event, arg) {
            if (self.domain.newRecord) {
                self.changeRecordTo(self.getNewCostWorkTypeRecord());
            } else {
                self.changeRecordTo(self.domain.currentSelectedRecord);
            }
        });

        $scope.$on('SAVE_COST_WORK_TYPE_CHANGES', (event) => {
            this.saveData();
        });
    }

    getNewCostWorkTypeRecord() {
        return {
            "businessUnit": this.userData.businessUnit,
            "revisedBy":    this.userData.loginId
        };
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

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
            if (this.userData.menuAccessMap.CHfrmChCostWorkType509 && this.userData.menuAccessMap.CHfrmChCostWorkType509.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit) {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
        }, 0);
    }

    validationCheck() {
        let validate = true;
        if (!this.record.costWorkType) {
            let warningMessage = this.vari[0].PLEASE_ENTER_A_CRITERIA_STATUS_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_MACHINE_CODE_BEFORE_CONTINUING : 'PLEASE_ENTER_A_CRITERIA_STATUS_BEFORE_CONTINUING';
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
            "costWorkType": {
                ...this.record,
                "rstatus": this.domain.newRecord ? 'A' : this.record.rstatus
            },
            "businessUnit": this.userData.businessUnit,
            "isNew":        this.domain.newRecord
        };

        this.costWorkTypeService.updateSaveCostWorkType(params).then(data => {
            if (data.message) {
                let message = data.message;
                this.warningMessage = this.getVariMessage(message);
                this.warningMessage = this.warningMessage.replace("%1%", this.vari[0].COST_WORK_TYPE);
                this.messageDialogBoxService.show(this.warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.costWorkType) {
                this.domain.currentSelectedRecord = data.costWorkType;
                let index = this.domain.originalGridData.findIndex(item => item.costWorkType == this.domain.currentSelectedRecord.costWorkType);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.costWorkType == this.domain.currentSelectedRecord.costWorkType);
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

export default CostWorkTypeFormViewController;
