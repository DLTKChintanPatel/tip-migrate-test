'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, initGridStateStoring } from '../../grid/grid.controller';

class SfeOrderStatusController extends ShopFloorExecutionController {
    constructor ( sfeOrderStatusService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout ) {
        super( 'sfeOrderStatus', dataService, shopfloorexecutiondomain, sfeOrderStatusService, $state, $stateParams, $q, $scope, $timeout, $location );

        this.dataService = dataService;
        this.domain = shopfloorexecutiondomain;
        this.userData = this.dataService.getUser().getUserData();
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
        this.displayTraceableConfigurationList = true;
        this.noListExpanded = true;
        this.ipInspectRecordDetailListExpanded = false;
        this.testInspectRecordDetailListExpanded = false;
        this.nonconformanceListExpanded = false;
        this.traceableConfigurationListExpanded = false;

        this.domain.tab = 'OS';

        this.activate();

        $scope.$on( 'OPERATION_CHANGED', () => {
            this.activate();
        } );
    }

    activate () {
        this.formatGrids();
        this.updateData();
    }

    formatGrids() {
        let allowViewNonconformTab = this.domain.getSfePwadmin().allowViewNonconformTab === 'T';
        this.displayIPInspectRecordDetailList = this.userData.menuAccessMap.IPfrmIpInspect4 && this.userData.menuAccessMap.IPfrmIpInspect4.accessType !== 'N';
        this.displayTestInspectRecordDetailList = this.userData.menuAccessMap.SNfrmSnTestInsp5 && this.userData.menuAccessMap.SNfrmSnTestInsp5.accessType !== 'N';
        this.displayNonconformanceList = allowViewNonconformTab && this.userData.menuAccessMap.NCfrmNcProcess65 && this.userData.menuAccessMap.NCfrmNcProcess65.accessType !== 'N';
        this.displayTraceableConfigurationList = this.userData.menuAccessMap.SNfrmSnConfiguration20 && this.userData.menuAccessMap.SNfrmSnConfiguration20.accessType !== 'N';
        if(this.noListExpanded) {
            this.ipInspectRecordDetailGridConfig = this.getGridConfig(this.sfeOrderStatusService.getIPInspectRecordDetailColumns(this.vari[0]), row => this.clickIPInspectRecordDetail(row));
        } else if(this.ipInspectRecordDetailListExpanded) {
            this.ipInspectRecordDetailGridConfig = this.getExpandedGridConfig(this.sfeOrderStatusService.getIPInspectRecordDetailColumns(this.vari[0]), row => this.clickIPInspectRecordDetail(row));
        }
        if(this.noListExpanded) {
            this.testInspectRecordDetailGridConfig = this.getGridConfig(this.sfeOrderStatusService.getTestInspectRecordDetailColumns(this.vari[0]), row => this.clickTestInspectRecordDetail(row));
        } else if(this.testInspectRecordDetailListExpanded) {
            this.testInspectRecordDetailGridConfig = this.getExpandedGridConfig(this.sfeOrderStatusService.getTestInspectRecordDetailColumns(this.vari[0]), row => this.clickTestInspectRecordDetail(row));
        }
        if(this.noListExpanded) {
            this.nonconformanceGridConfig = this.getGridConfig(this.sfeOrderStatusService.getNonconformanceColumns(this.vari[0]), row => this.clickNonconformance(row));
        } else if(this.nonconformanceListExpanded) {
            this.nonconformanceGridConfig = this.getExpandedGridConfig(this.sfeOrderStatusService.getNonconformanceColumns(this.vari[0]), row => this.clickNonconformance(row));
        }
        if(this.noListExpanded) {
            this.traceableConfigurationGridConfig = this.getGridConfig(this.sfeOrderStatusService.getTraceableConfigurationColumns(this.vari[0]), row => this.clickTraceableConfiguration(row));
        } else if(this.traceableConfigurationListExpanded) {
            this.traceableConfigurationGridConfig = this.getExpandedGridConfig(this.sfeOrderStatusService.getTraceableConfigurationColumns(this.vari[0]), row => this.clickTraceableConfiguration(row));
        }
    }

    toggleShowCurrentOperation() {
        this.showCurrentOperationSelected = !this.showCurrentOperationSelected;
        this.updateData();
    }

    expandIPInspectRecordDetailList() {
        this.noListExpanded = false;
        this.ipInspectRecordDetailListExpanded = true;
        this.testInspectRecordDetailListExpanded = false;
        this.nonconformanceListExpanded = false;
        this.traceableConfigurationListExpanded = false;
        this.formatGrids();
    }

    expandTestInspectRecordDetailList() {
        this.noListExpanded = false;
        this.ipInspectRecordDetailListExpanded = false;
        this.testInspectRecordDetailListExpanded = true;
        this.nonconformanceListExpanded = false;
        this.traceableConfigurationListExpanded = false;
        this.formatGrids();
    }

    expandNonconformanceList() {
        this.noListExpanded = false;
        this.ipInspectRecordDetailListExpanded = false;
        this.testInspectRecordDetailListExpanded = false;
        this.nonconformanceListExpanded = true;
        this.traceableConfigurationListExpanded = false;
        this.formatGrids();
    }

    expandTraceableConfigurationList() {
        this.noListExpanded = false;
        this.ipInspectRecordDetailListExpanded = false;
        this.testInspectRecordDetailListExpanded = false;
        this.nonconformanceListExpanded = false;
        this.traceableConfigurationListExpanded = true;
        this.formatGrids();
    }

    showAllLists() {
        this.noListExpanded = true;
        this.ipInspectRecordDetailListExpanded = false;
        this.testInspectRecordDetailListExpanded = false;
        this.nonconformanceListExpanded = false;
        this.traceableConfigurationListExpanded = false;
        this.formatGrids();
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

    getGridConfig(columns, clickHandler) {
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
        gridConfig.onRowClick = (e) => clickHandler(e.data);

        return gridConfig;
    }

    getExpandedGridConfig(columns, clickHandler) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = columns;
        gridConfig.columnAutoWidth = true;
        gridConfig.height = 1000;
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onRowClick = (e) => clickHandler(e.data);

        return gridConfig;
    }

    setQueryParms(data) {
        return angular.merge( {}, super.getUser().getUserData(), data );
    }

    clickIPInspectRecordDetail(row) {
        this.$state.go('app.shopfloorexecution.sfeipinspect.sfeipinspectinspect', { ipSelectRow: { ipRecordPk: row.ipRecordPk } }); 
    }

    clickTestInspectRecordDetail(row) {
        // ADD MORE HERE
    }

    clickNonconformance(row) {
        this.$state.go('app.shopfloorexecution.sfenonconformance.sfencidentification', { ncsn: row.ncsn });
    }

    clickTraceableConfiguration(row) {
        this.warningMessage = this.vari[0].TRACEABLE_CONFIGURATION_DISPLAY_IS_NOT_IMPLEMENTED;
        angular.element("#warningMess").modal("show");
//        let params = {
//            ulSerialNumber: row.ulSerialNumber,
//            ulPartNumber: row.ulPartNumber
//        }
//        params = this.setQueryParms(params);
//        $log.info('navigateToTCDetail', params);        
//        this.$state.go('app.traceableconfiguration.tcdetail', { data: params });
    }
}

export default SfeOrderStatusController;