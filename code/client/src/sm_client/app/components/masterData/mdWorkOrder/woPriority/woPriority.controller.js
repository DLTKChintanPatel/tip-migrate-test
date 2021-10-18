// LINT_TAG 4E090C8F01C863A55D64327AA2B429A5B1A220767C0FDB42F5D561552F35A02C
'use strict';
import MasterDataController from '../../masterData.controller';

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

        this.loadData();
    }

    loadData() {
        let currentSelectedWorkOrder = this.getCurrentSelectedWorkOrder();
        if (currentSelectedWorkOrder) {
            this.workOrderData = currentSelectedWorkOrder;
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
                }
            });
    }

    isEditable() {
        if (this.domain.fromSfeWoPriorty) {
            return this.domain.isReadOnlyFromSfeWoPriority;
        }
        return this.domain.screenIsViewOnly || (this.workOrderData && this.workOrderData.businessUnit && this.workOrderData.businessUnit != this.userData.businessUnit);
    }
}

export  default WoPriorityController;
