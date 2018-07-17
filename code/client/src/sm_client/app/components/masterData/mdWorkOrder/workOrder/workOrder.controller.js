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
        this.location =  $location;
        this.fromState = $stateParams.fromState;
        this.userData = dataService.getUser().getUserData();
        this.domain = mdworkorderdomain;
        this.workOrderService = workOrderService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.loadDefaultData();
        this.workOrderData = this.domain.selectedListRow
        this.checkViewOnlyState();
        $scope.$on( 'tip:logout', () => {
            $log.info("workOrder tip:logout");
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
                    angular.element('#warningMessWOQuery').modal('show');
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

    checkViewOnlyState(){
        this.viewOnlyState = false;
        if(!this.domain.isWOActiveList){
            this.viewOnlyState = true;
        }
    }

  
}

export default WorkOrderController;
