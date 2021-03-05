// LINT_TAG 2A28FFB29770069E28BF595545AC00F6CC4A6E30AF79359EC9BA108998BD48E2
'use strict';
import $log from 'hlog';
import ComponentController from '../components.controller';
import GridController from '../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridGetRowIndexByKey, gridDeleteRow } from '../grid/grid.controller';
import controller from '../../app.controller';
import lodash from 'lodash';
import moment from 'moment';

class SfeDashboardController extends ComponentController {
    constructor(dataService, SfeDashboardService, SfeDashboardDomain, $state, $stateParams, $q, $scope, $localStorage, $sessionStorage, $timeout, $element, $compile, messageDialogBoxService) {
        super('sfedashboard', dataService, $state, $q, $scope);
        $log.info("SfeDashboardController");
        this.sfedashboardService = SfeDashboardService;
        this.domain = SfeDashboardDomain;
        this.$localStorage = $localStorage;
        this.dataService = dataService;
        this.$compile = $compile;
        this.$scope = $scope;
        super.activate();
        $("#dashboard").addClass("active");
        this.userData = this.dataService.getUser().getUserData();
        this.domain.allowDashboardConfig = (this.userData.consolidatedSecurityGroup.allowDashboardConfig == "T");
        $log.info("LoggedIn UserId", this.userData.loginId);
        this.setLanguage();
        this.messageDialogBoxService = messageDialogBoxService;

        var self = this;
        if (!this.vari) {
            this.initLanguage($timeout);
        }
        this.timeout = $timeout;

        // this.actionCountGridContainter = this.enums.DASHBOARD_CNT_GRID_CONTAINER;
        // this.actionCountGridGenericName = this.enums.DASHBOARD_CNT_GRID_GENERIC_NAME;
        // this.actionCountGridCanEdit = false;
        this.trendGridContainter = this.enums.DASHBOARD_TREND_GRID_CONTAINER;
        this.trendGridGenericName = this.enums.DASHBOARD_TREND_GRID_GENERIC_NAME;
        this.trendGridCanEdit = false;
        this.trendGridCanDelete = true;

        this.sfeDashboardGridContainer = 'sfeDashboardGridContainer';
        this.sfeDashboardGridGenericName = 'sfeDashboardGrid';
        this.sfeDashboardGridCanEdit = false;
        this.sfeDashboardGridCanDelete = true;
        //this.changeLabelOfuserSupervisedBy(this.userData.loginId);
        this.currentSelectedActionCountGridRow = null;
        this.reqLoginId = this.userData.loginId;
        this.viewSupervised = false;
        this.approvalGroupAssginedGridData = [];
        this.totalDashboardAssingedRecord = [];
        //this.columnsForCountTotalAssigned = this.dashboardService.getColumnsForCountAssignedRecords();

        $scope.$on('LANGUAGE_READY', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
           // self.sfeDashboardGridConfig = self.opListGetGridConfig();
            self.getOperatorStatusGridConfig = self.getOperatorStatusGridConfig();
            //self.approvalGroupAssginedGridConfig = self.getApprovalGroupAssginedGridConfig();
            self.trendGridConfig = self.trendGetGridConfig();
        });

        if (self.vari) {
            //self.sfeDashboardGridConfig = self.opListGetGridConfig();
            self.getOperatorStatusGridConfig = self.getOperatorStatusGridConfig();
            //self.approvalGroupAssginedGridConfig = self.getApprovalGroupAssginedGridConfig();
            self.trendGridConfig = self.trendGetGridConfig();
        }

        $scope.$on('UPDATE_LANG', function(event, arg) {
            self.vari = self.dataService.returnLanguage();
        });

        $scope.$on('tip:logout', (event) => {
            $log.info("dashboard tip:logout", event);
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if ( angular.isUndefined(doLogout) ) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        Globalize.addCultureInfo("en", {
            "messages": {
                "dxList-selectAll":              "Select all",
                "dxDataGrid-headerFilterOK":     "Ok",
                "dxDataGrid-headerFilterCancel": "Cancel",
                "dxDataGrid-noDataText":         "No data"
            }
        });

        // this.currentUserType = this.userData.restrictSupplier === null ? "INTERNAL" : "SUPPLIER";
        this.scope = $scope;

        this.allChartsData = {};
        // this.getAllCharts();
        // this.fetchDashboardPreferences(this.currentUserType);
        this.supplierPerformanceChartDataSource = {};
        this.allSupplierCharts = [];
        // if (this.userData.isSupplier) {
        //     this.loadSupplierPerformanceDashboard();
        // }
        //this.sfeDashboardGridData = this.dashboardService.getDashboardGridData(this.dateToFrmtDateDetailed);
        this.getMdSetup();
        let params = {
            "loginid":      this.userData.loginId,
            "businessUnit": this.userData.businessUnit
        };
        this.loadOperatorStatusGrid(params);
        // this.loadApprovalGroupGirdData();
        // this.loadTrendGrid(params);
        // this.refreshTrendData();
        // this.initUiSortableOptions();
    }

    onWorkOrderClick(data) {
        // if(this.mdSetup.alwEditWorkOrder == 'T'){
        // pwadmin param is not needed, screen should decide if needed based on access params
        this.$state.go('app.workinstruction.workinstructionquery', { "data": data } );
        // }
    }

    getMdSetup() {
        let params = {
            "moduleType":   "MD",
            "businessUnit": this.userData.businessUnit
        };
        return this.dataService.getModuleSetupData(params)
            .then(result => result.data)
            .then(data => {
                this.mdSetup = data.mdPwadmin;
            });
    }

    getOperatorStatusGridConfig() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.sfedashboardService.getOperatorStatusGridColumns(self);

        gridConfig.rowDragging = {
            "allowReordering": true,
            "onReorder":       function(e) {
                self.reorderTrendGrid(e.toIndex, e.fromIndex, self);
            }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
        };
        gridConfig.height = 200;
        gridConfig.stateStoring = initGridStateStoring(self, self.trendGridContainter, self.trendGridGenericName);
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.trendGridContainter, self.trendGridGenericName, self.gridConfigList, self.vari[0] );
        };
        return gridConfig;
    }

    trendGetGridConfig() {
        var self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.sfedashboardService.getTrendGridColumns(self);

        gridConfig.rowDragging = {
            "allowReordering": true,
            "onReorder":       function(e) {
                self.reorderTrendGrid(e.toIndex, e.fromIndex, self);
            }
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
        };
        gridConfig.height = 200;
        gridConfig.stateStoring = initGridStateStoring(self, self.trendGridContainter, self.trendGridGenericName);
        gridConfig.onToolbarPreparing = ( e ) => {
            getToolBarConfig( e, self, self.trendGridContainter, self.trendGridGenericName, self.gridConfigList, self.vari[0] );
        };
        return gridConfig;
    }

    reorderTrendGrid(toIndex, fromIndex, self) {
        let params = {
            "loginId":   self.userData.loginId,
            "toIndex":   toIndex + 1,
            "fromIndex": fromIndex + 1
        };
        self.sfedashboardService.reorderDashboardTrendRows(params).then(data => {
            if (data.message) {
                self.warningMessage = data.message;
                angular.element("#warningMess").modal("show");
            } else if (data.trendDataList && data.trendDataList.length > 0) {
                self.trendGridData = data.trendDataList;
            }
        });
    }

    // opListGetGridConfig () {
    //     let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
    //     gridConfig.columns = this.sfedashboardService.getOpListGridColumns( this.vari[0] );
    //     gridConfig.bindingOptions = {
    //         "dataSource":            'vm.results',
    //         'editing.allowDeleting': 'vm.gridcanedit'
    //     };
    //     gridConfig.editing = {
    //         'texts': {
    //             "confirmDeleteMessage": "Are you sure you want to stop?"
    //         }
    //     };
    //     gridConfig.height = 500;
    //     gridConfig.onCellPrepared = (e) => {
    //         if (e.rowType === "data" && e.column.command === "edit") {
    //             let editLink = e.cellElement.find(".dx-link:contains(Delete)");
    //             if (editLink) {
    //                 editLink.text("Stop");
    //             }
    //         }
    //     };
    //     gridConfig.onRowRemoving = (e) => {
    //         let gridInstance = e.component;
    //         gridInstance.refresh();
    //     };
    //     gridConfig.stateStoring = initGridStateStoring( this, this.sfeDashboardGridContainer, this.sfeDashboardGridGenericName );
    //     // gridConfig.onToolbarPreparing = ( e ) => {
    //     //     getToolBarConfig( e, self, self.domain.opGridController, self.domain.sfeOperationsListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton );
    //     // };
    //     return gridConfig;
    // }

    loadOperatorStatusGrid(params) {
        let self = this;
        this.sfedashboardService.getOperatorStatus(params).then(data => {
            if (data.message) {
                this.warningMessage = data.message;
                angular.element("#warningMess").modal("show");
            } else if (data.dashboardAssignedToCountList) {
                self.operatorGridData = data.dashboardAssignedToCountList;
            }
        });
    }
    setLanguage() {
        this.vari = this.dataService.returnLanguage();
    }
}

export default SfeDashboardController;
