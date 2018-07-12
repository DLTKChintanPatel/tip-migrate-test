'use strict';
import $log from 'hlog';
//import MDWorkOrderController from '../mdWorkOrder.controller';
import MasterDataController from '../../masterData.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig } from '../../../grid/grid.controller';
import { openWorkOrderFindForm } from '../../../common/workOrderFindForm/workOrderFindForm.controller';
import { openPartNumberFindForm } from '../../../common/partNumberFindForm/partNumberFindForm.controller';
import { openProjectFindForm } from '../../../common/projectFindForm/projectFindForm.controller';
import { openContractFindForm } from '../../../common/contractFindForm/contractFindForm.controller';
import { openProductGroupFindForm } from '../../../common/productGroupFindForm/productGroupFindForm.controller';
import { openProductSubGroupFindForm } from '../../../common/productSubGroupFindForm/productSubGroupFindForm.controller';
import { openCustomerFindForm } from '../../../common/customerFindForm/customerFindForm.controller';
import { openRouteCodeFindForm } from '../../../common/routeCodeFindForm/routeCodeFindForm.controller';
class WOQueryController extends MasterDataController {
    constructor(woQueryService, dataService, $state, masterdatadomain, $stateParams, $q, $scope, $location, $timeout) {
        super('woQuery', dataService, masterdatadomain, woQueryService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.scope = $scope;
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.domain.clear();
        this.woQueryService = woQueryService;
        this.parentScope = $scope.$parent.$parent.vm;

        var self = this;
        this.userData = this.dataService.getUser().getUserData();

        $scope.$on('tip:logout', () => {
            $log.info("woQuery tip:logout");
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

        this.loadPreQueryData();

    }

    loadPreQueryData() {
        this.workOrderStatusList = ["REL Released", "WIP Work In Progress", "CLS Closed"];
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.woQueryService.getPreWOQueryData(params)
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

    queryApply() {
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.woQueryService.getWOQueryResult(params)
            .then(data => {
                if (data.message) {
                    this.warningMessage = data.message;
                    angular.element('#warningMessWOQuery').modal('show');
                } else {
                    this.workOrderQueryResult = data.workOrderQueryResult;
                    this.domain.setWoList( this.workOrderQueryResult );
                }
            });
    }

    queryWorkOrder() {
        this.handleQuery('WorkOrderFind');
        openWorkOrderFindForm(this, null, null);
    }

    insertPartNumber() {
        angular.element('#partNumberQuery').modal('show');
        openPartNumberFindForm(this, true);
    }

    openContractFindForm() {
        angular.element('#contractQuery').modal('show');
        openContractFindForm(this);
    }

    openProjectFindForm() {
        let findFormParams = {};
        findFormParams.useProgramToProject = 'F'; // Need to discuss for this param //this.ncType.useProgramToProject;
        findFormParams.programCode = this.dataObject.programCode;

        angular.element('#projectQuery').modal('show');
        openProjectFindForm(this, findFormParams);
    }

    queryProductGroup() {
        this.handleQuery('productGroupQuery');
        openProductGroupFindForm(this);
    }

    openProductSubGroupFindForm() {
        angular.element('#productSubGroupQuery').modal('show');
        openProductSubGroupFindForm(this);
    }

    queryCustomer() {
        this.handleQuery('customerQuery');
        openCustomerFindForm(this, moduleType);
    }

    openRouteCode() {
        angular.element("#routeCodeQuery").modal("show");
        openRouteCodeFindForm(this);
    }

    openWorkOrderFindForm() {
        angular.element('#WorkOrderFind').modal('show');
        openWorkOrderFindForm(this);
    }

    drilldownPlanner() {
        this.viewInfoDrilldown(this.dataObject.mdPlanner, this.vari[0].PART_PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    }

    drilldownSupervisor() {
        this.viewInfoDrilldown(this.dataObject.mdWorkSupervisor, this.vari[0].WORK_SUPERVISOR, this.enums.INFO_DRILLDOWN_TYPE.SUPERVISOR);
    }


    handleQuery(id) {
        angular.element(`#${id}`).modal('show');
    }


}

export default WOQueryController;
