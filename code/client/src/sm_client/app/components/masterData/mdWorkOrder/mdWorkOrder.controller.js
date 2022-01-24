// LINT_TAG 9B95ADD72858809EC510C3544B6C0F201A4AAF893D2CD0D9C4BDEC5B9C20783B
'use strict';
import $log from 'hlog';
import MasterDataController from '../masterData.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../grid/grid.controller';
import { saveAttachmentBars, cancelAttachmentBars } from '../../attachmentBar/attachmentBar';

class MDWorkOrderController extends MasterDataController {
    constructor( dataService, mdworkorderdomain, mdWorkOrderService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService) {
        super("mdWorkOrder", dataService, mdworkorderdomain, mdWorkOrderService, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.$stateParams = $stateParams;
        this.domain.clear();
        this.mdWorkOrderService = mdWorkOrderService;
        this.userData = this.dataService.getUser().getUserData();
        this.parentScope = $scope.$parent.$parent.vm;
        this.messageDialogBoxService = messageDialogBoxService;
        this.domain.allAttachmentBarSettings = [];

        if (this.objectIsEmpty(this.domain.mdSetup)) {
            this.getMdSetup();
        }

        this.domain.isBUOracleERPIntegrated = this.getBUIntegratedInterfaceInfo("ORACLE");

        var self = this;

        $scope.$on('tip:logout', () => {
            $log.info("mdWorkOrder tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        this.domain.screenIsViewOnly = false;

        if ($stateParams && $stateParams.accessType) {
            this.domain.accessType = $stateParams.accessType;
        }

        let mdMenuAccess = this.userData &&  this.userData.menuAccessMap.MDfrmWorkOrder953
            ? this.userData.menuAccessMap.MDfrmWorkOrder953.accessType : "N";

        let sfeMenuAccess = this.userData && this.userData.menuAccessMap.SFEfrmGWorkOrders822
            ? this.userData.menuAccessMap.SFEfrmGWorkOrders822.accessType : "N";

        //As work order menu item can be accessed from both sfe and md
        //that's why if both the access is restricted, then redirect to the error state
        if (mdMenuAccess == "N" && sfeMenuAccess == "N") {
            this.warningMessage = this.vari[0].NOT_AUTHORIZED;
            this.$state.go( 'error', { "data": this.warningMessage } );
        }
        if (this.domain.accessType == "V") {
            this.domain.screenIsViewOnly = true;
        }

        if ($stateParams && $stateParams.module == "MD") {
            this.validateUnAuthorizedAccess("MDfrmWorkOrder953");
        } else if ($stateParams && $stateParams.module == "SFE") {
            this.validateUnAuthorizedAccess("SFEfrmGWorkOrders822");
        }
        //Moved this code to woQuery.controller
        // this.domain.screenIsViewOnly = false;
        // if ( this.userData.menuAccessMap.MDfrmWorkOrder953.accessType == "V" || !this.userData.menuAccessMap.MDfrmWorkOrder953.accessType ) {
        //     this.domain.screenIsViewOnly = true;
        //     if ( !this.userData.menuAccessMap.MDfrmWorkOrder953 ) {
        //         this.warningMessage = this.vari[0].NOT_AUTHORIZED_ROUTING;
        //         this.$state.go( 'error', { "data": this.warningMessage } );
        //     }
        // }
        if (this.domain.loadPriorityList) {
            this.getSfeWorkOrderPriorityList();
        }
    }

    navigateToListTab() {
        this.$state.go('app.masterdata.mdworkorder.wolist');
    }

    navigateToWorkOrderTab() {
        this.$state.go('app.masterdata.mdworkorder.workorder');
    }

    //navigation
    prevRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentWoRecordIndex > 0) {
            this.domain.currentWoRecordIndex--;
            this.selectWoGridRow(this.domain.currentWoRecordIndex);
        }
    }

    nextRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1 && this.domain.currentWoRecordIndex < this.domain.currentGridResults.length - 1) {
            this.domain.currentWoRecordIndex++;
            this.selectWoGridRow(this.domain.currentWoRecordIndex);
        }
    }

    firstRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentWoRecordIndex = 0;
            this.selectWoGridRow(this.domain.currentWoRecordIndex);
        }
    }

    lastRecord() {
        if (this.domain.currentGridResults && this.domain.currentGridResults.length > 1) {
            this.domain.currentWoRecordIndex = this.domain.currentGridResults.length - 1;
            this.selectWoGridRow(this.domain.currentWoRecordIndex);
        }
    }

    allowFirst() {
        let result = (this.domain.currentWoRecordIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowPrev() {
        let result = (this.domain.currentWoRecordIndex > 0 ? true : false);
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowNext() {
        let result = false;
        if (this.domain.currentGridResults) {
            result = (this.domain.currentWoRecordIndex < (this.domain.currentGridResults.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowLast() {
        let result = false;
        if (this.domain.currentGridResults) {
            result = (this.domain.currentWoRecordIndex < (this.domain.currentGridResults.length - 1) ? true : false);
            if (this.domain.recordEdited == true) {
                result = false;
            }
        }
        return result;
    }

    allowCreate() {
        let result = true;
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    allowDelete() {
        let result = true;
        if (this.domain.recordEdited == true || !this.domain.currentGridResults || this.domain.currentGridResults.length == 0 || !this.domain.selectedListRow) {
            result = false;
        }
        return result;
    }

    allowCopy() {
        let result = true;
        if (this.domain.recordEdited == true) {
            result = false;
        }
        return result;
    }

    createWorkOrder() {
        this.domain.selectedListRow = {};
        //this.domain.currentGridResults = [];
        this.domain.newRecord = true;
        this.domain.alreadyCreated = false;
        this.domain.recordEdited = true;
        this.scope.$broadcast('WORK_ORDER_CREATE');
        this.navigateToWorkOrderTab();
    }

    deleteWorkOrder(confirm) {
        if (confirm) {
            let params = {
                "businessUnit": this.userData.businessUnit,
                "workOrder":    this.domain.selectedListRow.workOrder
            };
            this.dataService.deleteWorkOrderData(params)
                .then(data => {
                    $log.info('workOrderList: ', data);
                    if (data.data.message) {
                        this.warningMessage = data.data.message;
                        angular.element('#workOrderDetailsWarningModal').modal('show');
                    } else {
                        let index = this.domain.originalGridData.indexOf(this.domain.selectedListRow);
                        if (index >= 0) {
                            this.domain.originalGridData.splice(index, 1);
                        }
                        this.domain.currentGridResults.splice(this.domain.currentWoRecordIndex, 1);
                        if (this.domain.currentGridResults.length == 0) {
                            this.domain.currentWoRecordIndex = -1;
                        } else if (this.domain.currentWoRecordIndex == this.domain.currentGridResults.length) {
                            this.domain.currentWoRecordIndex--;
                        }

                        this.selectWoGridRow(this.domain.currentWoRecordIndex);

                        this.navigateToListTab();
                    }
                });
        } else {
            this.warningMessage = this.vari[0].DELETE_RECORD_CONFIRM;
            angular.element('#deleteWarningModal').modal('show');
        }
    }

    saveWorkOrder() {
        saveAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.scope.$broadcast('WORK_ORDER_SAVE');
        });
    }

    cancelWorkOrder() {
        cancelAttachmentBars(this.domain.allAttachmentBarSettings).then(() => {
            this.domain.recordEdited = false;
            this.domain.selectedListRow = this.domain.currentGridResults[this.domain.currentWoRecordIndex];
            if ( this.domain.selectedListRow) {
                this.domain.selectedListRow.orderQty = null;
                this.domain.selectedListRow.woPriority = null;
                this.domain.selectedListRow.woOffset = null;
                this.domain.selectedListRow.partStdCost = null;
                this.domain.selectedListRow.actualCost = null;
                this.domain.selectedListRow.totalIncurredCost = null;
                this.domain.selectedListRow.routeRev = null;
                this.domain.selectedListRow.planNumber = null;
                this.domain.selectedListRow.planRevision = null;
            }

            this.scope.$broadcast('WORK_ORDER_CHANGED');

            this.getWorkOrderData(this.domain.selectedListRow);
        });
    }

    getWorkOrderData() {
        if ( this.domain.selectedListRow &&  this.domain.selectedListRow.workOrder) {
            let queryParams = {
                "loginId":      this.userData.loginId ? this.userData.loginId : null,
                "businessUnit": this.userData.businessUnit ? this.userData.businessUnit : null,
                "workOrder":    this.domain.selectedListRow.workOrder
            };
            let promise1 = this.dataService.getWOQueryResult(queryParams).then(result => result.data).then(data => {
                $log.info("getWOQueryResult: ", data);
                let workOrderQueryResult = {};
                if (data.message) {
                    this.warningMessage = self.getVariMessage(data.message);
                    angular.element('#workOrderDetailsWarningModal').modal('show');
                } else {
                    if (data.workOrderQueryResult == null || data.workOrderQueryResult.length == 0) {
                        workOrderQueryResult = {};
                    } else {
                        workOrderQueryResult = data.workOrderQueryResult[0];
                        if (workOrderQueryResult == null) {
                            workOrderQueryResult = {};
                        }
                    }
                }
                return workOrderQueryResult;
            });
            promise1.then(workOrderQueryResult => {
                let params = {
                    "businessUnit": this.userData.businessUnit,
                    "workOrder":    this.domain.selectedListRow.workOrder
                };
                this.dataService.getWorkOrder(params).then(data => {
                    $log.info('getWorkOrder: ', data);
                    if (data.data.message) {
                        this.warningMessage = this.getVariMessage(data.data.message);
                        angular.element('#workOrderDetailsWarningModal').modal('show');
                    } else {
                        if (data.data.workOrder == null) {
                            data.data.workOrder = {};
                        }
                        this.domain.selectedListRow = {
                            ...workOrderQueryResult,
                            ...data.data.workOrder
                        };
                        this.convertDates(this.domain.selectedListRow);
                        this.scope.$broadcast('WORK_ORDER_CHANGED');
                    }
                });
            });
        } else {
            this.domain.selectedListRow = {};
            this.scope.$broadcast('WORK_ORDER_CHANGED');
        }
    }

    getSfeWorkOrderPriorityList() {
        let params = {
            "businessUnit": this.userData.businessUnit,
        };
        this.dataService.getSfeWorkOrderPriorityList(params).then(data => {
            $log.info('getWorkOrder: ', data);
            if (data.data.message) {
                this.warningMessage = this.getVariMessage(data.data.message);
                angular.element('#workOrderDetailsWarningModal').modal('show');
            } else {
                this.domain.sfeWorkOrderPriorityList = data.data.sfeWorkOrderPriorityList;
                this.domain.sfeWoPriorities = data.data.sfeWorkOrderPriorityList;
                if (this.domain.sfeWorkOrderPriorityList == null) {
                    this.domain.sfeWorkOrderPriorityList = [];
                }
                this.domain.sfeWorkOrderPriorityList = this.domain.sfeWorkOrderPriorityList.map(pr => pr.priority);
                this.domain.sfeWorkOrderPriorityList.unshift("");
                this.domain.loadPriorityList = false;
            }
        });
    }

    convertDates( elem ) {
        if ( elem.adddate ) {
            elem.adddate = new Date(elem.adddate);
        }
        if ( elem.jobdate ) {
            elem.jobdate = new Date(elem.jobdate);
        }
        if ( elem.schCompleteDate ) {
            elem.schCompleteDate = new Date(elem.schCompleteDate);
        }
        if ( elem.configEffDate ) {
            elem.configEffDate = new Date(elem.configEffDate);
        }
        if ( elem.dateModifiedRouting ) {
            elem.dateModifiedRouting = new Date(elem.dateModifiedRouting);
        }
        if ( elem.hostLastImportDate ) {
            elem.hostLastImportDate = new Date(elem.hostLastImportDate);
        }
    }

    selectWoGridRow(index) {
        if (index > -1) {
            this.setCurrentRecord(this.domain.currentGridResults[this.domain.currentWoRecordIndex], this.Scope, this.domain.currentWoRecordIndex);
        } else {
            this.domain.selectedListRow = null;
        }
    }

    setCurrentRecord(rowData, thisScope, rowIndex) {
        var deferred = this.$q.defer();
        $log.info("setSelectedWorkOrderData");
        let self = thisScope;
        self.domain.currentWoRecordIndex = rowIndex;
        self.domain.selectedListRow = rowData;
        this.domain.setSelectedListRow(rowData);
        this.scope.$broadcast('WO_RECORD_CHANGED');
        //self.setHeaderInfo( rowData, self );
    }

    reactiveWorkOrder() {
        let warningMessage = this.vari[0].REACTIVATE_CONFIRMATION_MESSAGE;
        warningMessage = warningMessage.replace("%1%", this.vari[0].WORK_ORDER);
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.domain.selectedListRow.rstatus = "A";
                    let params = {
                        "businessUnit":    this.userData.businessUnit,
                        "isNew":           false,
                        "workOrderRecord": this.convertDatesForServer(this.domain.selectedListRow)
                    };
                    this.dataService.saveOrUpdateWorkOrderData(params).then(data => {
                        if (data.data.message) {
                            this.warningMessage = data.data.message;
                            angular.element("#workOrderDetailsWarningModal").modal("show");
                        } else {
                            let index = this.domain.originalGridData.indexOf(this.domain.selectedListRow);
                            if (index >= 0) {
                                this.domain.originalGridData.splice(index, 1);
                            }
                            if (this.domain.currentGridResults && this.domain.currentGridResults.length > 0) {
                                let rowIndex = this.domain.currentGridResults.indexOf(this.domain.selectedListRow);
                                if (rowIndex > -1) {
                                    this.domain.currentGridResults.splice(rowIndex, 1);
                                }
                            }
                            this.domain.selectedListRow = {};
                            this.$state.go("app.masterdata.mdworkorder.wolist");
                        }
                    });
                }
            });
    }

    allowApprovalTab() {
        if (this.domain.selectedListRow && this.domain.selectedListRow.planNumber) {
            return true;
        } else {
            return false;
        }
    }

    getMdSetup() {
        let params = {
            "loginId":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit,
        };
        return this.dataService.getSFEPwAdmin(params)
            .then(result => result.data)
            .then(data => {
                this.domain.sfeSetup = data.sfePwAdmin;
            });
    }
}

export default MDWorkOrderController;
