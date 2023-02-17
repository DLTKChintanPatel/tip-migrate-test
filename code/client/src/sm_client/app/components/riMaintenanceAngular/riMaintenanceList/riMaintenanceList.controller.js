// LINT_TAG 951031106FA66DF2C6F2C6F66B4FD88EA4BAE2EF60EC27237DE2E2052E97E2E5
'use strict';
import $log from 'hlog';
import RiMaintenanceController from '../riMaintenance.controller';
import GridController from '../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    activatePivotGrid,
    updatePivotGridConfig,
    getAllSortOptions
} from '../../grid/grid.controller';

class ReceivingInspectionListController extends RiMaintenanceController {
    constructor(riMaintenanceListService, dataService, $state, riMaintenanceDomain, $stateParams, $q, $scope, $location, $timeout, riMaintenanceService, messageDialogBoxService) {
        super("riMaintenanceList", riMaintenanceListService, dataService, $state, riMaintenanceDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.timeout = $timeout;
        this.fromState = $stateParams.fromState;
        this.riMaintenanceListService = riMaintenanceListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riMaintenanceService = riMaintenanceService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.riMaintenanceGridContainer = this.enums.RI_MAINTENANCE_LIST_GRID_CONTAINER;
        this.riMaintenanceGenericName = this.enums.RI_MAINTENANCE_LIST_GENERIC_NAME;
        this.savedQuery = null;

        let self = this;

        $scope.$on('RI_MAINTENANCE_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        this.createMapSource();

        this.riMaintenanceGridConfig = this.getListGridConfig(this);
        0;
        this.addCol = {};
        this.addCol.active = {
            "display": 'ACTIVE',
            "val":     true
        };
        this.queryArg = {
            "queryType":    'RI_M',
            "accessName":   '',
            "useDefault":   true,
            "loadFunction": this.handleQuery,
            "autoLoad":     true,
            "ctx":          this,
            "addCol":       this.addCol
        };

        $scope.$on('SEND_QB_PREP', function (event, arg) {
            $log.info("Broadcast for prep_querybuilder");
            $scope.$broadcast("PREP_QUERYBUILDER", self.queryArg);
        });

        $scope.$on('RI_MAINTENANCE_RECORD_DELETED', function (event, arg) {
            self.createMapSource();
        });

        this.domain.firstRILoad = true;
    }

    refreshList() {
        if (this.savedQuery) {
            this.loadRIListGrid(this.savedQuery);
        }
    }

    handleQuery(params) {
        if (params) {
            //params.skippable = "F";
            if (this.domain && this.domain.queryCheckBoxData) {
                params.waitingInspection = this.domain.queryCheckBoxData.waitingInspection;
                params.startedInspection = this.domain.queryCheckBoxData.startedInspection;
                params.completedInspection = this.domain.queryCheckBoxData.completedInspection;
                params.waitingSourceInspection = this.domain.queryCheckBoxData.waitingSourceInspection;
                params.startedSourceInspection = this.domain.queryCheckBoxData.startedSourceInspection;
                params.completedSourceInspection = this.domain.queryCheckBoxData.completedSourceInspection;
                if ( this.domain.queryCheckBoxData.skippable ) {
                    params.skippable = "T";
                } else if ( this.domain.queryCheckBoxData.skippable === false) {
                    params.skippable = "F";
                }
            }
            this.savedQuery = angular.copy(params);
            this.loadRIListGrid(params);
        }
    }

    loadRIListGrid(params) {
        let self = this;
        $log.info(`queryRIList start: ${new Date().getTime() - this.domain.startMs}`);
        this.riMaintenanceListService.queryRIList(params).then( data => {
            $log.info(`queryRIList received: ${new Date().getTime() - this.domain.startMs}`);
            $log.info("queryRIList result: ", data);
            if ( data.message && data.messageType != "INFO") {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.message) {
                    let warningMessage = self.getVariMessage(data.message);
                    self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
                }
                self.domain.clear();
                self.domain.riMaintenanceListData = data.riRecords;
                self.createMapSource();
                self.filter = null;
                self.sortOptions = null;
                self.clearGridSelection();
            }
        });
    }

    createMapSource() {
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.riMaintenanceListData.slice(),
            "paginate": false
        });
        this.domain.currentRiMaintenanceGridResults = this.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    warningClickOk() {
        // nothing at the moment
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.riMaintenanceGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRI, false);
        this.scrollToSelectedListRow(dataGrid, this.domain.currentRIIndex);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.riMaintenanceListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 10
        };
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        // gridConfig.scrolling.rowRenderingMode = 'virtual';
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info(`onContentReady start: ${new Date().getTime() - this.domain.startMs}`);
            e.component.beginUpdate();
            $log.info('onContentReady');
            superOnContentReady(e, true);

            if (self.domain.riMaintenanceListData.length > 0) {
                if (self.domain.firstRILoad) {
                    self.domain.firstRILoad = false;
                    self.domain.currentRiMaintenanceGridResults = self.mapSource.store()._array.slice();

                    if (!angular.equals(self.domain.gridSettings, {})) {
                        self.domain.gridSettings.selectedRowKeys = [];
                        e.component.state(self.domain.gridSettings);
                    }

                    let keys = e.component.getSelectedRowKeys();
                    if (keys.length == 0 && (self.domain.currentSelectedRI == null || angular.equals(self.domain.currentSelectedRI, {}))) {
                        self.domain.currentSelectedRI = self.domain.currentRiMaintenanceGridResults[0];
                    }
                    self.domain.currentRIIndex = self.domain.currentRiMaintenanceGridResults.indexOf(self.domain.currentSelectedRI);
                    if (self.domain.currentRIIndex >= 0) {
                        self.changeSelectedRow();
                        super.initializeRiRecord();
                    }
                }

                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);

                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);

                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.mapSource.filter(self.filter ? self.filter : null);
                    self.mapSource.sort(self.sortOptions ? self.sortOptions : null);

                    self.domain.currentRiMaintenanceGridResults = self.mapSource.store()._array.slice();

                    self.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.domain.currentRiMaintenanceGridResults = items;
                        self.setRecordAfterSortOrFilterChanged();
                    });
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
            $log.info(`onContentReady end: ${new Date().getTime() - this.domain.startMs}`);
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.riMaintenanceGridContainer, self.riMaintenanceGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.riMaintenanceGridContainer, self.riMaintenanceGenericName, self.gridConfigList, self.vari[0]);
            let mr = {
                "location": "before",
                "widget":   "dxButton",
                "options":  {
                    "hint":    self.vari[0].REFRESH,
                    "icon":    "refresh",
                    "onClick": function () {
                        self.refreshList();
                    },
                },
                "style": "padding-bottom: 6px"
            };
            e.toolbarOptions.items.unshift(mr);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && e.key) {
                if (this.doubleClickDelay) {
                    this.doubleClickDelay = false;
                    this.domain.currentSelectedRI = e.data;
                    this.domain.currentRIIndex = this.domain.currentRiMaintenanceGridResults.indexOf(e.data);
                    this.domain.modifiedRiIdentRec = {};
                    super.initializeRiRecord();
                    this.changeSelectedRow();
                    this.timeout(() => {
                        this.$state.go("app.rimaintenance.rimaintenanceidentification");
                    }, 300);
                } else {
                    if (!this.doubleClickDelay) {
                        this.doubleClickDelay = true;
                        this.timeout(() => {
                            if (this.doubleClickDelay) {
                                this.doubleClickDelay = false;
                                this.domain.currentSelectedRI = e.data;
                                this.domain.currentRIIndex = this.domain.currentRiMaintenanceGridResults.indexOf(e.data);
                                this.domain.modifiedRiIdentRec = {};
                                super.initializeRiRecord();
                                this.changeSelectedRow();
                            }
                        }, 305);
                    }
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            if (e.selectedRowsData.length > 0) {
                self.domain.currentSelectedRI = e.selectedRowsData[0];
                self.domain.currentRIIndex = self.domain.currentRiMaintenanceGridResults.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
        };

        return gridConfig;
    }

    clearGridSelection() {
        this.domain.currentRIIndex = -1;
        this.domain.currentSelectedRI = null;
        let dataGrid = getGridInstance(this.riMaintenanceGridContainer);
        if (dataGrid) {
            let keys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(keys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRIIndex = this.domain.currentRiMaintenanceGridResults.indexOf(this.domain.currentSelectedRI);
        if (this.domain.currentRIIndex == -1) {
            if (this.domain.currentRiMaintenanceGridResults.length > 0) {
                this.domain.currentRIIndex = 0;
                this.domain.currentSelectedRI = this.domain.currentRiMaintenanceGridResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        super.initializeRiRecord();
        this.changeSelectedRow();
    }

    isSourceInspActive() {
        return this.domain.riSetup && this.domain.riSetup.activateSrcInsp == 'T';
    }
}

export default ReceivingInspectionListController;
