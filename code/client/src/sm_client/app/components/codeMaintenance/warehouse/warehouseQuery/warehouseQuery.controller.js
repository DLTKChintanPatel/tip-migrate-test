// LINT_TAG EE09918926D1301014E2FFA7AA9BC4B0EF26374C0E0E3DEE87C86E64C091A8E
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
        this.domain.active = true;
    }

    queryData() {
        $log.info('queryData');
        let params = {
            "warehouse":    this.domain.queryData.warehouse,
            "location":     this.domain.queryData.location,
            "country":      this.domain.queryData.country,
            "rStatus":      this.domain.active == true ? "A" : "I",
            "businessUnit": this.userData.businessUnit,
            "includeChild": this.domain.includeChild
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

    openLocationFindForm() {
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
