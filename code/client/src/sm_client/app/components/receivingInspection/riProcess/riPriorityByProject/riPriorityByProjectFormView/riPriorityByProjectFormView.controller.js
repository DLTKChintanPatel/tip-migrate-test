// LINT_TAG FA2DF52BEC07E3FEA994DC3B182733152D5AAFBA211AEA8BFAA8015D47956F72
'use strict';
import $log from 'hlog';
import RiPriorityByProjectController from '../riPriorityByProject.controller'

class RiPriorityByProjectFormViewController extends RiPriorityByProjectController {
    constructor(riPriorityByProjectFormViewService, dataService, $state, riPriorityByProjectDomain, $stateParams, $q, $scope, $location, $timeout, riPriorityByProjectService, messageDialogBoxService) {
        super("riPriorityByProjectFormView", riPriorityByProjectService, dataService, $state, riPriorityByProjectDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.riPriorityByProjectFormViewService = riPriorityByProjectFormViewService;
        let self = this;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewRiPriorityByProjectRecord())
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('RI_PRIORITY_BY_PROJECT_RECORD_CHANGED', function (event, arg) {
            self.changeRecordTo(self.domain.currentSelectedRecord);
        });
        
        $scope.$on('SAVE_RI_PRIORITY_BY_PROJECT_CHANGES', (event) => {
            this.saveData();
        });
    }
        
    getNewRiPriorityByProjectRecord() {
        return {
            project: 'New Project',
            businessUnit: this.userData.businessUnit
        }
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
            if(this.userData.menuAccessMap.RIfrmRiPriorityProject23 && this.userData.menuAccessMap.RIfrmRiPriorityProject23.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit) {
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
            riPriorityRecord: this.copyAndConvertDataForServer(this.record),
            isNew: this.domain.newRecord
        };

        this.riPriorityByProjectFormViewService.saveOrUpdateRiPriority(params).then(data => {
            if(data.message){
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.riPriorityByProjectRecord){
                this.domain.currentSelectedRecord = data.riPriorityRecord;
                this.convertDataForUI(this.domain.currentSelectedRecord);
                let index = this.domain.originalGridData.findIndex(item => item.project == this.domain.currentSelectedRecord.project);
                if(index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.project == this.domain.currentSelectedRecord.project);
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

export default RiPriorityByProjectFormViewController;
