// LINT_TAG 785948FBA7393BBFA74FD3DF2891C2EDCDAE835C22ED3D747D0E2047A6ACBE83
'use strict';
import $log from 'hlog';
import RiCriteriaStatusController from '../riCriteriaStatus.controller';
import { showInfoDrilldown } from '../../../common/infoDrilldownForm/infoDrilldownForm.controller';

class RiCriteriaStatusFormViewController extends RiCriteriaStatusController {
    constructor(riCriteriaStatusFormViewService, dataService, $state, riCriteriaStatusDomain, $stateParams, $q, $scope, $location, $timeout, riCriteriaStatusService, messageDialogBoxService) {
        super("riCriteriaStatusFormView", riCriteriaStatusService, dataService, $state, riCriteriaStatusDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.riCriteriaStatusFormViewService = riCriteriaStatusFormViewService;
        let self = this;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewRiCriteriaStatusRecord())
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('RI_CRITERIA_STATUS_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });
        
        $scope.$on('SAVE_RI_CRITERIA_STATUS_CHANGES', (event) => {
            this.saveData();
        });
    }
        
    getNewRiCriteriaStatusRecord() {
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
            riCriteriaStatusRecord: {
                ...this.record,
               rstatus: this.domain.newRecord ? 'A' : this.record.rstatus
            },
            isNew: this.domain.newRecord
        };

        this.riCriteriaStatusFormViewService.saveOrUpdateRecord(params).then(data => {
            if(data.message){
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.riCriteriaStatusRecord){
                this.domain.currentSelectedRecord = data.riCriteriaStatusRecord;
                this.convertDataForUI(this.domain.currentSelectedRecord);
                let index = this.domain.originalGridData.findIndex(item => item.riCriteriaStatus == this.domain.currentSelectedRecord.riCriteriaStatus);
                if(index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.riCriteriaStatus == this.domain.currentSelectedRecord.riCriteriaStatus);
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
                "businessUnit": this.domain.currentSelectedLoginIdDetail.dfltBusinessUnit,
                "drilldownType": type
            };
            showInfoDrilldown(this, caption, params)
        }
    }
}

export default RiCriteriaStatusFormViewController;
