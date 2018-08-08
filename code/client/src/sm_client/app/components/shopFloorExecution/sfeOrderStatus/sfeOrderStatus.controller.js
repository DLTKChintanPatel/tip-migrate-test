// LINT_TAG EAFDC3FDDB4763F999BA5524055951571A34FA2694DBA146405957E2D4486C7F
'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, initGridStateStoring } from '../../grid/grid.controller';
import { showFirstPane } from '../../splitter/splitter'

class SfeOrderStatusController extends ShopFloorExecutionController {
    constructor ( sfeOrderStatusService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout, tcDetailService ) {
        super( 'sfeOrderStatus', dataService, shopfloorexecutiondomain, sfeOrderStatusService, $state, $stateParams, $q, $scope, $timeout, tcDetailService );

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
        this.initializeGrids = true;
        this.ipInspectRecordDetailListExpanded = false;
        this.testInspectRecordDetailListExpanded = false;
        this.nonconformanceListExpanded = false;
        this.traceableConfigurationListExpanded = false;
        showFirstPane("ShopFloorSplitter");

        this.domain.tab = 'OS';
        let self1 = this
        this.activate();

        $scope.$on( 'OPERATION_CHANGED', () => {
            self1.activate();
        } );

        $scope.$on( 'tip:logout', () => {
            $log.info( "sfeOrderStatus tip:logout" );
            self1.removeOrAddListeners( false );
            var doLogout = self1.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self1.logout( true );
            } else {
                self1.springlogout();
            }
        } );
    }

    activate () {
        let allowViewNonconformTab = this.domain.getSfePwadmin().allowViewNonconformTab === 'T';
        this.displayIPInspectRecordDetailList = this.userData.menuAccessMap.IPfrmIpInspect4 && this.userData.menuAccessMap.IPfrmIpInspect4.accessType !== 'N';
        this.displayTestInspectRecordDetailList = this.userData.menuAccessMap.SNfrmSnTestInsp5 && this.userData.menuAccessMap.SNfrmSnTestInsp5.accessType !== 'N';
        this.displayNonconformanceList = allowViewNonconformTab && this.userData.menuAccessMap.NCfrmNcProcess65 && this.userData.menuAccessMap.NCfrmNcProcess65.accessType !== 'N';
        this.displayTraceableConfigurationList = this.userData.menuAccessMap.SNfrmSnConfiguration20 && this.userData.menuAccessMap.SNfrmSnConfiguration20.accessType !== 'N';
        this.ipInspectRecordDetailGridConfig = this.getGridConfig(this.sfeOrderStatusService.getIPInspectRecordDetailColumns(this.vari[0]), row => this.clickIPInspectRecordDetail(row));
        this.testInspectRecordDetailGridConfig = this.getGridConfig(this.sfeOrderStatusService.getTestInspectRecordDetailColumns(this.vari[0]), row => this.clickTestInspectRecordDetail(row));
        this.nonconformanceGridConfig = this.getGridConfig(this.sfeOrderStatusService.getNonconformanceColumns(this.vari[0]), row => this.clickNonconformance(row));
        this.traceableConfigurationGridConfig = this.getGridConfig(this.sfeOrderStatusService.getTraceableConfigurationColumns(this.vari[0]), row => this.clickTraceableConfiguration(row));
        this.updateData();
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
        getGridInstance(this.ipInspectRecordDetailGridContainer).option('height', 750);
    }

    expandTestInspectRecordDetailList() {
        this.noListExpanded = false;
        this.ipInspectRecordDetailListExpanded = false;
        this.testInspectRecordDetailListExpanded = true;
        this.nonconformanceListExpanded = false;
        this.traceableConfigurationListExpanded = false;
        getGridInstance(this.testInspectRecordDetailGridContainer).option('height', 750);
    }

    expandNonconformanceList() {
        this.noListExpanded = false;
        this.ipInspectRecordDetailListExpanded = false;
        this.testInspectRecordDetailListExpanded = false;
        this.nonconformanceListExpanded = true;
        this.traceableConfigurationListExpanded = false;
        getGridInstance(this.nonconformanceGridContainer).option('height', 750);
    }

    expandTraceableConfigurationList() {
        this.noListExpanded = false;
        this.ipInspectRecordDetailListExpanded = false;
        this.testInspectRecordDetailListExpanded = false;
        this.nonconformanceListExpanded = false;
        this.traceableConfigurationListExpanded = true;
        getGridInstance(this.traceableConfigurationGridContainer).option('height', 750);
    }

    showAllLists() {
        this.noListExpanded = true;
        let ipInspectRecordDetailListWasExpanded = this.ipInspectRecordDetailListExpanded;
        let testInspectRecordDetailListWasExpanded = this.testInspectRecordDetailListExpanded;
        let nonconformanceListWasExpanded = this.nonconformanceListExpanded;
        let traceableConfigurationListWasExpanded = this.traceableConfigurationListExpanded;
        this.ipInspectRecordDetailListExpanded = false;
        this.testInspectRecordDetailListExpanded = false;
        this.nonconformanceListExpanded = false;
        this.traceableConfigurationListExpanded = false;
        if(ipInspectRecordDetailListWasExpanded) {
            getGridInstance(this.ipInspectRecordDetailGridContainer).option('height', 250);
        }
        if(testInspectRecordDetailListWasExpanded) {
            getGridInstance(this.testInspectRecordDetailGridContainer).option('height', 250);
        }
        if(nonconformanceListWasExpanded) {
            getGridInstance(this.nonconformanceGridContainer).option('height', 250);
        }
        if(traceableConfigurationListWasExpanded) {
            getGridInstance(this.traceableConfigurationGridContainer).option('height', 250);
        }
    }

    updateData () {
        const workOrder = this.domain.currentOperationInfo.woOperationStepRecord.workOrder;
        const partNumber = this.domain.selectedWorkOrderData.partNumber;
        let isSerialized = (this.domain.selectedWorkOrderData.woSerialCount && this.domain.selectedWorkOrderData.woSerialCount > 0) ? true : false;
        if(!this.showCurrentOperationSelected) {
            this.dataService.getSpecificWOStatus(workOrder, null, null, null, null, partNumber, isSerialized).then(data => {
                this.updateDataWithWOStatus(data.data);
            });
        } else {
            const operation = this.domain.currentOperationInfo.woOperationStepRecord.operationCode;
            const stepOrder = this.domain.currentOperationInfo.woOperationStepRecord.stepOrder;
            const subStepOrder = this.domain.currentOperationInfo.woOperationStepRecord.stepOrderSub;
            this.dataService.getSpecificWOStatus(workOrder, operation, stepOrder, subStepOrder, null, partNumber, isSerialized).then(data => {
                this.updateDataWithWOStatus(data.data);
            });
        }
    }

    updateDataWithWOStatus(data) {
        this.ipInspectRecordDetailGridData = data.ip;
        if(this.ipInspectRecordDetailGridData) {
            for(let entry of this.ipInspectRecordDetailGridData) {
                entry.linkedNC = entry.ncNumber != null && entry.ncNumber != "";    
            }
        }
        this.testInspectRecordDetailGridData = data.ti;
        if(this.testInspectRecordDetailGridData) {
            for(let entry of this.testInspectRecordDetailGridData) {
                entry.linkedNC = entry.defectnum != null && entry.defectnum != "";
            }
        }
        this.nonconformanceGridData = data.nc;
        this.traceableConfigurationGridData = data.tc;
        if(this.traceableConfigurationGridData) {
            // for(let entry of this.traceableConfigurationGridData) {
            //     entry.completed = entry.isConfigComplete === 'T';
            //     entry.approved = entry.deviceApproved === 'T';
            // }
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

    clickIPInspectRecordDetail(row) {
        this.$state.go('app.shopfloorexecution.sfeipinspect.sfeipinspectinspect', { ipSelectRow: { ipRecordPk: row.ipRecordPk } }); 
    }

    clickTestInspectRecordDetail(row) {
        this.warningMessage = "Test/Inspection display is not implemented.";
        angular.element("#warningMessWOStatus").modal("show");
    }

    clickNonconformance(row) {
        this.$state.go('app.shopfloorexecution.sfenonconformance.sfencidentification', { ncsn: row.ncsn });
    }

    clickTraceableConfiguration(row) {
        this.warningMessage = "Traceable Configuration display is not implemented.";
        angular.element("#warningMessWOStatus").modal("show");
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