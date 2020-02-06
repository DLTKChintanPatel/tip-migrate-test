// LINT_TAG C7CD67DE3A685D1508D02C37D8B1E6793E2068F18783FE4E4798E6966317840F
'use strict';
import $log from 'hlog';
import WarehouseController from '../warehouse.controller';
import {
    openLocationFindForm
} from '../../../common/locationFindForm/locationFindForm.controller';
class WarehouseQueryController extends WarehouseController {
    constructor(warehouseQueryService, dataService, $state, warehouseDomain, $stateParams, $q, $scope, $location, $timeout, warehouseService, messageDialogBoxService) {
        super("warehouseQuery", warehouseQueryService, dataService, $state, warehouseDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.warehouseQueryService = warehouseQueryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.warehouseService = warehouseService;
        if (!this.$state.previousState.name.includes("app.codemaintenance.warehouse")) {
            this.domain.clear();
        }
    }

    clearQuery() {
        $log.info('clearQuery');
        this.domain.queryData = {};
    }

    queryData() {
        $log.info('queryData');
        let params = {
            warehouse: this.domain.queryData.warehouse,
            location: this.domain.queryData.location,
            country: this.domain.queryData.country,
            rStatus: this.domain.active == true ? "A" : "I",
            businessUnit: this.userData.businessUnit,
            includeChild: this.domain.includeChild
        };

        if (!(this.domain.queryData.reqBaanAutomation == undefined || this.domain.queryData.reqBaanAutomation == null)) {
            params.reqBaanAutomation = this.domain.queryData.reqBaanAutomation ? 'T' : 'F';
        }
        if (!(this.domain.queryData.autoCompleteReceiver == undefined || this.domain.queryData.autoCompleteReceiver == null)) {
            params.autoCompleteReceiver = this.domain.queryData.autoCompleteReceiver ? 'T' : 'F';
        }

        this.warehouseQueryService.getWarehouseList(params)
            .then(data => {
                $log.info('warehouseList: ', data);
                if (data.message) {
                    this.scope.$emit("SET_WARNING_MESS", data.message);
                    angular.element('#warningMess').modal('show');
                } else {
                    let modifiedData = data.warehouseList.map(row => {
                        row.reqBaanAutomation = row.reqBaanAutomation == 'T' ? true : false;
                        row.autoCompleteReceiver = row.autoCompleteReceiver == 'T' ? true : false;
                        row.costpointLeftpadRisn = row.costpointLeftpadRisn == 'T' ? true : false;
                        return row;
                    });
                    this.domain.originalGridData = modifiedData;
                    this.domain.currentRecordIndex = 0;
                    this.domain.currentSelectedRecord = null;
                    this.$state.go('app.codemaintenance.warehouse.warehouselist');
                }
            });
    }

    openLocationFindForm(){
        openLocationFindForm(this);
        angular.element('#locationQuery').modal('show');
    }

    locationFindFormGridClickOK(selectedRows) {
        if (selectedRows != null && selectedRows[0] != null) {
            this.domain.queryData.location = selectedRows[0].locateCode;
        }
        angular.element('#locationQuery').modal('hide');
    }

}

export default WarehouseQueryController;
