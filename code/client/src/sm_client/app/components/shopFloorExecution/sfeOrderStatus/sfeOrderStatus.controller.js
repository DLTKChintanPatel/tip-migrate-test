'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, initGridStateStoring } from '../../grid/grid.controller';

class SfeOrderStatusController extends ShopFloorExecutionController {
    constructor ( sfeOrderStatusService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'sfeOrderStatus', dataService, shopfloorexecutiondomain, sfeOrderStatusService, $state, $stateParams, $q, $scope, $timeout, $location );

        this.sfeOrderStatusService = sfeOrderStatusService;
        this.ipInspectRecordDetailGridContainer = "ipInspectRecordDetailGridContainer";
        this.testInspectRecordDetailGridContainer = "testInspectRecordDetailGridContainer";
        this.nonconformanceGridContainer = "nonconformanceGridContainer";
        this.traceableConfigurationGridContainer = "traceableConfigurationGridContainer";
        this.ipInspectRecordDetailGridData = [];
        this.testInspectRecordDetailGridData = [];
        this.nonconformanceGridData = [];
        this.traceableConfigurationGridData = [];
        this.showCurrentOperationSelected = false;
        this.displayIPInspectRecordDetailList = true;
        this.displayTestInspectRecordDetailList = true;
        this.displayNonconformanceList = true;
        this.displayTraceableConfiguration = true;

        this.domain.tab = 'OS';

        this.activate();

        $scope.$on( 'OPERATION_CHANGED', () => {
            this.activate();
        } );
    }

    activate () {
        this.ipInspectRecordDetailGridConfig = this.getGridConfig(this.sfeOrderStatusService.getIPInspectRecordDetailColumns(this.vari[0]));
        this.testInspectRecordDetailGridConfig = this.getGridConfig(this.sfeOrderStatusService.getTestInspectRecordDetailColumns(this.vari[0]));
        this.nonconformanceGridConfig = this.getGridConfig(this.sfeOrderStatusService.getNonconformanceColumns(this.vari[0]));
        this.traceableConfigurationGridConfig = this.getGridConfig(this.sfeOrderStatusService.getTraceableConfigurationColumns(this.vari[0]));
        this.updateData();
    }

    toggleShowCurrentOperation() {
        this.showCurrentOperationSelected = !this.showCurrentOperationSelected;
        this.updateData();
    }

    updateData () {
        const workOrder = this.domain.currentOperationInfo.woOperationStepRecord.workOrder;
        if(!this.showCurrentOperationSelected) {
            this.dataService.getSpecificWOStatus(workOrder, null, null, null).then(data => {
                this.updateDataWithWOStatus(data.data);
            });
        } else {
            const operation = this.domain.currentOperationInfo.woOperationStepRecord.operationCode;
            const stepOrder = this.domain.currentOperationInfo.woOperationStepRecord.stepOrder;
            const subStepOrder = this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub;
            this.dataService.getSpecificWOStatus(workOrder, operation, stepOrder, subStepOrder).then(data => {
                this.updateDataWithWOStatus(data.data);
            });
        }
    }

    updateDataWithWOStatus(data) {
        this.ipInspectRecordDetailGridData = data.ip;
        for(let entry of this.ipInspectRecordDetailGridData) {
            entry.linkedNC = entry.ncNumber != null && entry.ncNumber != "";    
        }
        this.testInspectRecordDetailGridData = data.ti;
        for(let entry of this.testInspectRecordDetailGridData) {
            entry.linkedNC = entry.defectnum != null && entry.defectnum != "";
        }
        this.nonconformanceGridData = data.nc;
        this.traceableConfigurationGridData = data.tc;
        for(let entry of this.traceableConfigurationGridData) {
            entry.completed = entry.isConfigComplete === 'T';
            entry.approved = entry.deviceApproved === 'T';
        }
    }

    getGridConfig(columns) {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = columns;
        gridConfig.columnAutoWidth = true;
        gridConfig.height = 250;
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.editing = {
            "mode": 'row'
        };

        return gridConfig;
    }
}

export default SfeOrderStatusController;