// LINT_TAG 60B3D32A143B27EC9114A9623BE66CD2375CC8FC55C26F06A2579E23F7311431
'use strict';
import $log from 'hlog';
import RiPriorityByProjectController from '../riPriorityByProject.controller';
import { openProjectFindForm } from '../../../../common/projectFindForm/projectFindForm.controller';

class RiPriorityByProjectFormViewController extends RiPriorityByProjectController {
    constructor(riPriorityByProjectFormViewService, dataService, $state, riPriorityByProjectDomain, $stateParams, $q, $scope, $location, $timeout, riPriorityByProjectService, messageDialogBoxService) {
        super("riPriorityByProjectFormView", riPriorityByProjectService, dataService, $state, riPriorityByProjectDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.riPriorityByProjectFormViewService = riPriorityByProjectFormViewService;
        this.projectMRUValues = this.dataService.getMRUList('projectMRU');
        let self = this;

        if (this.domain.newRecord) {
            this.changeRecordTo(this.getNewRiPriorityByProjectRecord());
        } else {
            this.changeRecordTo(this.domain.currentSelectedRecord);
        }

        $scope.$on('RI_PRIORITY_BY_PROJECT_RECORD_CHANGED', function (event, arg) {
            if (self.domain.newRecord) {
                self.changeRecordTo(self.getNewRiPriorityByProjectRecord());
            } else {
                self.changeRecordTo(self.domain.currentSelectedRecord);
            }
        });

        $scope.$on('SAVE_RI_PRIORITY_BY_PROJECT_CHANGES', (event) => {
            this.saveData();
        });
    }

    getNewRiPriorityByProjectRecord() {
        return {
            "project":      null,
            "businessUnit": this.userData.businessUnit,
            "clearDate":    new Date()
        };
    }

    changeRecordTo(record) {
        this.timeout(() => {
            this.record = angular.copy(record);
            if (this.userData.menuAccessMap.RIfrmRiPriorityProject23 && this.userData.menuAccessMap.RIfrmRiPriorityProject23.accessType == 'E' && this.userData.businessUnit == this.record.businessUnit) {
                this.domain.isScreenReadOnly = false;
            } else {
                this.domain.isScreenReadOnly = true;
            }
        }, 0);
    }

    validationCheck() {
        let isValid = true;
        if (!this.record.project && this.domain.newRecord) {
            let warningMessage = this.vari[0]['ENTER_VALID_PROJECT_CODE'] ? this.vari[0]['ENTER_VALID_PROJECT_CODE'] : 'ENTER_VALID_PROJECT_CODE';
            this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            isValid = false;
        }
        return isValid;
    }

    saveData() {
        if (!this.validationCheck()) {
            return;
        }
        this.updateMRUs();
        let params = {
            "riPriorityRecord": this.copyAndConvertDataForServer(this.record),
            "businessUnit":     this.record.businessUnit,
            "isNew":            this.domain.newRecord
        };
        this.riPriorityByProjectFormViewService.saveOrUpdateRiPriority(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else if (data.riPriorityRecord) {
                this.domain.currentSelectedRecord = data.riPriorityRecord;
                this.convertDataForUI(this.domain.currentSelectedRecord);
                let index = this.domain.originalGridData.findIndex(item => item.riPriorityPk == this.domain.currentSelectedRecord.riPriorityPk);
                if (index != -1) {
                    this.domain.originalGridData[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridData.push(this.domain.currentSelectedRecord);
                }

                index = this.domain.originalGridDataResults.findIndex(item => item.riPriorityPk == this.domain.currentSelectedRecord.riPriorityPk);
                if (index != -1) {
                    this.domain.originalGridDataResults[index] = this.domain.currentSelectedRecord;
                } else {
                    this.domain.originalGridDataResults.push(this.domain.currentSelectedRecord);
                }
                this.domain.createMapSource();
                this.changeRecordTo(this.domain.currentSelectedRecord);
                this.clearFlags();
                if (data.priorityChangeList && data.priorityChangeList.length > 0) {
                    let warningMessage = this.vari[0].OPEN_RECEIPTS_AGAINST_NEW_PRIORITY;
                    warningMessage = warningMessage.replace("%1%", this.vari[0].PROJECT);
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO).then(response => {
                        if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                            this.updateRiRecordsPrioritys();
                        }
                    });
                }
            }
        });
    }

    updateRiRecordsPrioritys() {
        let params = {
            "riPriorityRecord": this.copyAndConvertDataForServer(this.record),
            "loginId":          this.userData.loginId,
            "businessUnit":     this.userData.businessUnit
        };

        this.riPriorityByProjectFormViewService.updateRiRecordsPriority(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }

    updateMRUs () {
        if (this.record.project) {
            this.dataService.addMRUEntry('projectMRU', this.record.project);
        }
    }

    openProjectFindForm() {
        this.findFormLoaded.project = true;
        setTimeout(() => {
            angular.element('#projectQuery').modal('show');
            openProjectFindForm(this);
        }, 0);
    }

    projectFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.record.project = selectedRows[0].project;
            this.record.contract = selectedRows[0].contract;
            this.record.priority = selectedRows[0].priorityRating;
            this.dataModified();
        }
        angular.element('#projectQuery').modal('hide');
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

export default RiPriorityByProjectFormViewController;
