// LINT_TAG 2849FEC531C053138425E8C7081D58CB4CEB189A1EE330BCF3F0AEEF017E1D53
'use strict';
import $log from 'hlog';
import PlanningTypeController from '../planningType.controller';

class PlanningTypeFormViewController extends PlanningTypeController {
    constructor(planningTypeFormViewService, dataService, $state, planningTypeDomain, $stateParams, $q, $scope, $location, $timeout, planningTypeService, messageDialogBoxService) {
        super("planningTypeFormView", planningTypeService, dataService, $state, planningTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.planningTypeFormViewService = planningTypeFormViewService;
        let self = this;
        self.isDefault = true;
        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewPlanningTypeRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('PLANNING_TYPE_RECORD_CHANGED', function (event, arg) {
            if (self.domain.newRecord) {
                self.changeRecordTo(self.getNewPlanningTypeRecord());
            } else {
                self.changeRecordTo(self.domain.currentSelectedRecord);
            }
        });

        $scope.$on('SAVE_PLANNING_TYPE_CHANGES', (event) => {
            this.saveData();
        });
    }

    getNewPlanningTypeRecord() {
        return {
            "businessUnit": this.userData.businessUnit
        };
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
            this.isDefault = this.record.isDefault == "T" ? true : false;
            if (this.userData.menuAccessMap.MDfrmPlanningType953 && this.userData.menuAccessMap.MDfrmPlanningType953.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit && this.record.rStatus != "I") {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
        }, 0);
    }

    validationCheck() {
        let isValid = true;
        if (!this.record.planningType) {
            isValid = false;
            let warningMessage = this.vari[0].PLEASE_ENTER_A_PLANNING_TYPE_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_PLANNING_TYPE_BEFORE_CONTINUING : "PLEASE_ENTER_A_PLANNING_TYPE_BEFORE_CONTINUING";
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    $("#planningType").focus();
                }
            });
        } else if (!this.record.planningDesc) {
            isValid = false;
            let warningMessage = this.vari[0].PLEASE_ENTER_A_DESCRIPTION_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_DESCRIPTION_BEFORE_CONTINUING : "PLEASE_ENTER_A_DESCRIPTION_BEFORE_CONTINUING";
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK).then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.OK) {
                    $("#description").focus();
                }
            });
        }

        return isValid;
    }

    saveData() {
        if (!this.validationCheck()) {
            return;
        }
        let params = {
            "gplanningType": {
                ...this.record,
                "isDefault": this.isDefault == true ? "T" : "F",
                "rStatus":   'A'
            },
            "businessUnit": this.record.businessUnit,
            "isNew":        this.domain.newRecord,
        };

        this.planningTypeFormViewService.saveOrUpdatePlanningType(params).then(data => {
            if (data.message) {
                //DUPLICATE_RECORD_IN_OTHER_BU
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                warningMessage = warningMessage.replace("%1%", this.vari[0].PLANNING_TYPE);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                $("#planningType").focus();
            } else if (data.gplanningType) {
                data.gplanningType.dateModifiedValue = this.dateToFrmtDateDetailedWithoutAmPm(data.gplanningType.dateModified);
                this.domain.currentSelectedRecord = data.gplanningType;
                this.updateDefaultPlanningTypeFlag(data.gplanningType);
                let index = this.domain.originalGridData.findIndex(item => item.gPlanningTypePk == this.domain.currentSelectedRecord.gPlanningTypePk);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.gPlanningTypePk == this.domain.currentSelectedRecord.gPlanningTypePk);
                if (index != -1) {
                    this.domain.originalGridDataResults[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridDataResults.push(this.domain.currentSelectedRecord);
                }
                if (this.isDefault == true) {
                    super.populatePlanningTypeList();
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

export default PlanningTypeFormViewController;
