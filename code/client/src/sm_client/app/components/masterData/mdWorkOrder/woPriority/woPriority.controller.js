// LINT_TAG 72DE1E9F389608A002D367EB1BA7F925DE5D26C144CCAEB5C7D98CD9F5E3B8E0
'use strict';
import lodash from 'lodash';
import MasterDataController from '../../masterData.controller';
import { openProjectFindForm } from '../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../common/contractFindForm/contractFindForm.controller';

class WoPriorityController extends  MasterDataController {
    constructor(woPriorityService, dataService, $state, mdworkorderdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super('woPriority', dataService, mdworkorderdomain, woPriorityService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);
        this.scope = $scope;
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.userData = dataService.getUser().getUserData();
        this.domain = mdworkorderdomain;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dataService = dataService;
        this.recordEdited = false;
        var self = this;
        this.messageDialogBoxService = messageDialogBoxService;
        this.sfePriority = {};
        this.curresntSfePriority = {};
        this.findFormLoaded = {};

        $scope.$on( 'tip:logout', () => {
            $log.info("woList tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on('WO_RECORD_CHANGED', function () {
            self.loadData();
        });

        $scope.$on('WORK_ORDER_CHANGED', function (event, arg) {
            self.loadData();
        });

        $scope.$on('WORK_ORDER_SAVE', function (event, arg) {
            self.saveRecord();
        });

        $scope.$on('WORK_ORDER_CHANGED', function (event, arg) {
            self.loadData();
        });

        this.loadData();
    }

    loadData() {
        let currentSelectedWorkOrder = this.getCurrentSelectedWorkOrder();
        if (currentSelectedWorkOrder) {
            this.workOrderData = currentSelectedWorkOrder;
            this.getProjectData(false);
            this.loadSfePriority();
        }
    }

    loadSfePriority() {
        let params = {
            "workOrder":    this.workOrderData.workOrder,
            "businessUnit": this.userData.businessUnit,
        };
        this.dataService.getSfePriority(params)
            .then(data=> {
                if (data.data.message) {
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.setSfePriority(data.data);
                }
            });
    }

    addNewSfeWoPriority() {
        this.sfePriority = {
            "prioritySn":   null,
            "dateAdded":    "",
            "addedBy":      "",
            "dateModified": "",
            "whoModified":  "",
            "priority":     ""
        };
        this.prioritySequence = "";
        this.dataChanged();
    }

    dataChanged() {
        this.recordEdited = true;
    }

    setSfePriority(sfePriorityData) {
        this.sfePriority = sfePriorityData.sfePriority;
        this.sfePriority.prioritySequence = sfePriorityData.prioritySequence;
        this.curresntSfePriority = angular.copy(this.sfePriority);
    }

    cancelChange() {
        this.recordEdited = false;
        this.sfePriority = angular.copy(this.curresntSfePriority);
    }

    getCurrentSelectedWorkOrder() {
        if (this.domain.currentGridResults.length > 0) {
            return this.domain.currentGridResults[this.domain.currentWoRecordIndex];
        } else {
            return null;
        }
    }

    checkIfWorkOrderIsNotApproved() {
        if (this.workOrderData.changeEventNum > 0 && this.workOrderData.planApprovalStatus != 'APPROVED') {
            return true;
        }
        return false;
    }

    isSfePriorityExist() {
        return !this.objectIsEmpty(this.sfePriority) && !this.isNullOrEmpty(this.sfePriority.priority);
    }

    saveSfePriorityRecord() {
        let params = {
            "workOrder":    this.workOrderData.workOrder,
            "businessUnit": this.userData.businessUnit,
            "priority":     this.sfePriority.priority
        };
        this.dataService.updateSaveSfePriority(params)
            .then(data => {
                if (data.data.message) {
                    let warningMessage = this.vari[0][data.data.message] ? this.vari[0][data.data.message] : data.data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.setSfePriority(data.data);
                    this.recordEdited = false;
                    this.domain.currentGridResults[this.domain.currentWoRecordIndex].priority = this.sfePriority.priority;
                    this.domain.currentGridResults[this.domain.currentWoRecordIndex].prioritySequence = this.sfePriority.prioritySequence;
                    this.domain.selectedListRow = lodash.cloneDeep(this.domain.currentGridResults[this.domain.currentWoRecordIndex]);
                }
            });
    }

    openDeleteConfirmModal() {
        let warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.deleteSfePriority();
                }
            });
    }

    deleteSfePriority() {
        let params = {
            "workOrder":    this.workOrderData.workOrder,
            "businessUnit": this.userData.businessUnit,
        };
        this.dataService.deleteSfePriority(params)
            .then(data => {
                if (data.data.message) {
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.setSfePriority({
                        "sfePriority": {}
                    });
                    this.domain.currentGridResults[this.domain.currentWoRecordIndex].priority = null;
                    this.domain.selectedListRow = lodash.cloneDeep(this.domain.currentGridResults[this.domain.currentWoRecordIndex]);
                }
            });
    }

    isEditable() {
        if (this.domain.fromSfeWoPriorty) {
            return this.domain.isReadOnlyFromSfeWoPriority;
        }
        return this.domain.screenIsViewOnly
            || (this.workOrderData && this.workOrderData.businessUnit && this.workOrderData.businessUnit != this.userData.businessUnit)
            || this.checkWorkOrderCancelled(this.domain.selectedListRow)
            || this.checkIfWorkOrderIsNotApproved();
    }

    saveRecord() {
        let params = {
            "businessUnit":    this.userData.businessUnit,
            "workOrderRecord": this.convertDatesForServer(this.workOrderData),
        };
        this.dataService.updateWorkOrder(params).then(data => {
            if (data.data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.workOrderData = angular.copy(data.data.workOrder);
                this.convertDates(this.workOrderData);
                this.domain.currentGridResults[this.domain.currentWoRecordIndex] = angular.copy(this.workOrderData);
                if (this.domain.selectedListRow == null) {
                    this.domain.selectedListRow = {};
                }
                if (data.data.workOrder == null) {
                    data.data.workOrder = {};
                }
                this.domain.selectedListRow = {
                    ...this.domain.selectedListRow,
                    ...data.data.workOrder
                };
                this.domain.recordEdited = false;
                this.getProjectData(false);
            }
        });
    }

    getProjectData(isProjectChanged) {
        if (!this.isNullOrEmpty(this.workOrderData.project)) {
            let params = {
                "project":      this.workOrderData.project,
                "businessUnit": this.userData.businessUnit
            };
            this.dataService.getProjectList(params).then(data => {
                if (data.data.message) {
                    this.warningMessage = this.getVariMessage(data.data.message);
                    angular.element('#warningMessWorkOrder').modal('show');
                } else {
                    let projectList = data.data.projectList;
                    if (projectList && projectList.length > 0) {
                        this.workOrderData.projectDesc = projectList[0].projectDesc;
                        this.workOrderData.projectPriorityRating = projectList[0].priorityRating;
                        if (isProjectChanged) {
                            this.workOrderData.contract = projectList[0].contract;
                        }
                    }
                }
            });
        }
    }

    openProjectFindForm() {
        this.findFormLoaded.tipProjectFindForm = true;
        this.timeout(() => {
            angular.element('#projectQuery').modal('show');
            openProjectFindForm(this, null);
        }, 0);
    }

    projectFindFormGridClickOK(data) {
        angular.element('#projectQuery').modal('hide');
        this.workOrderData.project = data[0].project;
        this.workOrderData.contract = data[0].contract;
        this.workOrderData.projectPriorityRating = data[0].priorityRating;
        this.workOrderData.projectDesc = data[0].projectDesc;
        this.dataChangedForWO();
    }

    openContractFindForm() {
        this.findFormLoaded.tipContractFindForm = true;
        this.timeout(() => {
            angular.element('#contractQuery').modal('show');
            openContractFindForm(this);
        }, 0);
    }

    contractFindFormGridClickOK (data) {
        angular.element('#contractQuery').modal('hide');
        this.workOrderData.contract = data[0].contract;
        this.dataChangedForWO();
    }

    dataChangedForWO() {
        if (!this.isLoading) {
            this.domain.recordEdited = true;
        }
    }
}

export  default WoPriorityController;
