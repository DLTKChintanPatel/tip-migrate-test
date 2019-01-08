// LINT_TAG 3BA7C209409E81054C7EE174759ADD91F400AF51710BCB3757EEFF9E51527C5B
'use strict';
import $log from 'hlog';
import CriteriaStatusController from '../criteriaStatus.controller';
import { showInfoDrilldown } from '../../../common/infoDrilldownForm/infoDrilldownForm.controller';

class CriteriaStatusFormViewController extends CriteriaStatusController {
    constructor(criteriaStatusFormViewService, dataService, $state, criteriaStatusDomain, $stateParams, $q, $scope, $location, $timeout, criteriaStatusService, messageDialogBoxService) {
        super("criteriaStatusFormView", criteriaStatusService, dataService, $state, criteriaStatusDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.criteriaStatusFormViewService = criteriaStatusFormViewService;
        let self = this;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewCriteriaStatusRecord())
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('CRITERIA_STATUS_RECORD_CHANGED', function (event, arg) {
            if (self.domain.newRecord) {
                self.changeRecordTo(self.getNewCriteriaStatusRecord())
            } else {
                self.changeRecordTo(self.domain.currentSelectedRecord);
            }
        });
        
        $scope.$on('SAVE_CRITERIA_STATUS_CHANGES', (event) => {
            this.saveData();
        });
    }
        
    getNewCriteriaStatusRecord() {
        return {
            businessUnit: this.userData.businessUnit,
            appliesToAmValue : false,
            appliesToGtValue : false,
            appliesToIpValue : false,
            appliesToRiValue : false,
            amCompleteValue : false,
            gtCompleteValue : false,
            ipCompleteValue : false,
            riCompleteValue : false,
            excludeCriteriaReportsAmValue : false,
            excludeCriteriaReportsGtValue : false,
            excludeCriteriaReportsIpValue : false,
            excludeCriteriaReportsRiValue : false,
            suppressCriteriaMeasureIpValue : false,
            suppressCriteriaMeasureRiValue : false,
            suppressCriteriaMeasureAmValue : false,
            suppressCriteriaMeasureGtValue : false
        }
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
            if(this.userData.menuAccessMap.MDfrmCriteriaStatus953 && this.userData.menuAccessMap.MDfrmCriteriaStatus953.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit) {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
        }, 0);
    }

    validationCheck(){
        let isValid = true;
        if(!this.record.statusCode) {
            let warningMessage = this.vari[0].PLEASE_ENTER_A_CRITERIA_STATUS_BEFORE_CONTINUING ? this.vari[0].PLEASE_ENTER_A_MACHINE_CODE_BEFORE_CONTINUING : 'PLEASE_ENTER_A_CRITERIA_STATUS_BEFORE_CONTINUING';
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            isValid = false;
        }
        return isValid;
    }

    saveData(){
        if (!this.validationCheck()) {
            return;
        }
        this.convertDataForServer(this.record);
        let params = {
            criteriaStatus: {
                ...this.record,
               rStatus: this.domain.newRecord ? 'A' : this.record.rStatus
            },
            businessUnit: this.userData.businessUnit,
            isNew: this.domain.newRecord
        };

        this.criteriaStatusFormViewService.updateSaveCriteriaStatus(params).then(data => {
            if(data.message){
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.criteriaStatus){
                this.domain.currentSelectedRecord = data.criteriaStatus;
                this.convertDataForUI(this.domain.currentSelectedRecord);
                let index = this.domain.originalGridData.findIndex(item => item.statusCode == this.domain.currentSelectedRecord.statusCode);
                if(index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.criteriaStatus == this.domain.currentSelectedRecord.criteriaStatus);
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

    showAuditTrail() {

    }

    showInfoDrilldownFrom(fieldData, caption, type) {
        if (!this.isNullOrEmpty(fieldData) && type != null) {
            let params = {
                "drilldownValue": fieldData,
                "businessUnit": this.userData.businessUnit,
                "drilldownType": type
            };
            showInfoDrilldown(this, caption, params)
        }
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
            case "tip:logout":
                $log.info( "unloadHandler" );
                doLogout = false;
                break;
        }
        return doLogout;
    }
}

export default CriteriaStatusFormViewController;
