'use strict';
import $log from 'hlog';
//import MDWorkOrderController from '../mdWorkOrder.controller';
import MasterDataController from '../../masterData.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';

class WorkOrderController extends MasterDataController {
    constructor(workOrderService, dataService, $state, mdworkorderdomain, $stateParams, $q, $scope, $location, $timeout) {
        super('workOrder', dataService, mdworkorderdomain, workOrderService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.userData = dataService.getUser().getUserData();
        this.domain = mdworkorderdomain;
        this.workOrderService = workOrderService;
        this.parentScope = $scope.$parent.$parent.vm;

        let self = this;
        $scope.$on('tip:logout', () => {
            $log.info("workOrder tip:logout");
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

        $scope.$on('WO_RECORD_CHANGED', function () {
            self.activate();
        });


        $scope.$on('WORK_ORDER_SAVE', function (event, arg) {
            self.saveRecord();
        });

        $scope.$on('WORK_ORDER_CHANGED', function (event, arg) {
            self.workOrderData = self.domain.selectedListRow;
        });

        // $scope.$on('WORK_ORDER_CREATE', function(event,arg){
        //     this.loadDefaultData();
        // });

        this.activate();
    }

    activate() {
        this.workOrderData = this.domain.selectedListRow
        this.loadDefaultData();
        this.checkViewOnlyState();
        this.duplicateWO = false;
        this.isOrderQtyBlank = false;

    }

    loadDefaultData() {
        this.workOrderStatusList = ["REL Released", "WIP Work In Progress", "CLS Closed"];
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.workOrderService.getPreWOQueryData(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element('#warningMessWorkOrder').modal('show');
                } else {
                    let gFracasIdentifierList = [];
                    let gWarehouseList = [];
                    if (data.gFracasIdentifierList) {
                        for (var i = 0; i < data.gFracasIdentifierList.length; i++) {
                            gFracasIdentifierList.push(data.gFracasIdentifierList[i].fracasIdentifier);
                        }
                        this.fracasIdentifierList = gFracasIdentifierList;
                    }
                    if (data.gWarehouseList) {
                        for (var i = 0; i < data.gWarehouseList.length; i++) {
                            gWarehouseList.push(data.gWarehouseList[i].warehouse);
                        }
                        this.gWarehouseList = gWarehouseList;
                    }

                }
            });

    }

    saveRecord() {
        if (this.domain.selectedListRow.orderQty == null) {
            this.warningMessage = this.vari[0].ENTER_ORDER_QTY;
            angular.element('#warningMessWorkOrder').modal('show');
            this.isOrderQtyBlank = true;
        } else {
            let params = {
                businessUnit: this.userData.businessUnit,
                isNew: this.domain.newRecord,
                workOrderRecord: this.domain.selectedListRow,
            }
            this.dataService.saveUpdateRouting(params)
                .then(data => {
                    $log.info('woList: ', data);
                    if (data.data.message) {
                        if (data.data.message == "DUPLICATE_WORK_ORDER") {
                            this.warningMessage = this.vari[0].DUPLICATE_WORK_ORDER_EXISTS;
                            angular.element('#warningMessWorkOrder').modal('show');
                            this.duplicateWO = true;
                        } else {
                            this.warningMessage = data.data.message;
                            angular.element('#warningMessWorkOrder').modal('show');
                        }
                    } else {
                        if (this.domain.newRecord == true) {
                            this.domain.currentGridResults.push(data.data.workOrderRecord);
                            this.domain.currentWoRecordIndex = (this.domain.currentGridResults.length - 1);
                            this.domain.selectedListRow = data.data.workOrderRecord;
                        } else {
                            this.domain.currentGridResults[this.domain.currentWoRecordIndex] = data.data.workOrderRecord;
                            this.domain.selectedListRow = data.data.workOrderRecord;
                        }
                        this.domain.newRecord = false;
                        this.domain.recordEdited = false;
                    }
                });
        }

    }

    checkViewOnlyState() {
        this.viewOnlyState = false;
        if (!this.domain.isWOActiveList) {
            this.viewOnlyState = true;
        }
    }

    okClick() {
        if (this.duplicateWO) {
            angular.element('#warningMessWorkOrder').on('hidden.bs.modal', (e) => {
                $('#workOrder').focus();
            });
        }else if (this.isOrderQtyBlank) {
            angular.element('#warningMessWorkOrder').on('hidden.bs.modal', (e) => {
                $('#orderQty').focus();
            });
        }
    }


}

export default WorkOrderController;
