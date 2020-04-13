// LINT_TAG 781B706A1760420F6E3110A867740C3A93F2B3B759A46F205A2577C8F1F08F33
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
                    this.setSfePriority(data.data.sfePriority);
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
        this.dataChanged();
    }

    dataChanged() {
        this.recordEdited = true;
    }

    setSfePriority(sfePriority) {
        this.sfePriority = sfePriority;
        this.curresntSfePriority = angular.copy(sfePriority);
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
        return this.workOrderData.priority;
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
                    this.messageDialogBoxService.show(data.data.message, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.setSfePriority(data.data.sfePriority);
                    this.recordEdited = false;
                    this.domain.currentGridResults[this.domain.currentWoRecordIndex].priority = this.sfePriority.priority;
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
                    this.setSfePriority({});
                    this.domain.currentGridResults[this.domain.currentWoRecordIndex].priority = null;
                }
            });
    }
}

export  default WoPriorityController;
