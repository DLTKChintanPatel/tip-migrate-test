// LINT_TAG A189235BEE13C561951E526DE7BEF07DE63198A63ED2E939DB51C4462C339790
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
    updatePivotGridConfig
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
            self.changeSelectedRow(true);
        });
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.riMaintenanceListData.slice(),
            "paginate": false
        });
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
            if ( data.message ) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.clear();
                self.domain.riMaintenanceListData = data.riRecords;
                self.mapSource = new DevExpress.data.DataSource({
                    "store":    self.domain.riMaintenanceListData,
                    "paginate": false
                });
            }
        });
    }

    warningClickOk() {
        // nothing at the moment
    }

    changeSelectedRow(scroll) {
        let dataGrid = getGridInstance(this.riMaintenanceGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRI, false);
        if (scroll) {
            this.scrollToSelectedListRow(dataGrid, this.domain.riMaintenanceListData.indexOf(this.domain.currentSelectedRI));
        }
    }

    // www.devexpress.com/Support/Center/Question/Details/T501746/dxdatagrid-how-to-scroll-to-the-selected-row-on-another-page
    scrollToSelectedListRow(dataGrid, rowIndex) {
        if (rowIndex >= 0) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor(rowIndex / pgSize);
            if (pageIndex !== dataGrid.pageIndex()) {
                dataGrid.pageIndex(pageIndex);
            }
        }
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.riMaintenanceListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        // gridConfig.scrolling = {
        //     "mode": 'infinite'
        // };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.scrolling.columnRenderingMode = 'virtual';
        gridConfig.scrolling.rowRenderingMode = 'virtual';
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
            let dataGrid = getGridInstance(self.riMaintenanceGridContainer);

            if (this.domain.riMaintenanceListData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRI;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    let riMaintenanceRowData = e.component.getSelectedRowsData(0)[0];
                    if (riMaintenanceRowData) {
                        this.domain.currentSelectedRI = riMaintenanceRowData;
                        super.initializeRiRecord();
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentRiMaintenanceGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentRiMaintenanceGridResults = items;
                            const newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRI);
                            // if (!self.domain.firstRILoad) {
                            if (newCurrentRecordIndex == -1) {
                                self.domain.currentRIIndex = 0;
                                self.domain.currentSelectedRI = self.domain.currentRiMaintenanceGridResults[self.domain.currentRIIndex];
                                super.initializeRiRecord();
                                self.changeSelectedRow();
                            } else {
                                self.domain.currentRIIndex = newCurrentRecordIndex;
                            }
                            // } else {
                            self.domain.firstRILoad = false;
                            // }
                        });
                }
            }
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
                    this.domain.currentRIIndex = this.domain.riMaintenanceListData.indexOf(e.data);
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
                                this.domain.currentRIIndex = this.domain.riMaintenanceListData.indexOf(e.data);
                                this.domain.modifiedRiIdentRec = {};
                                super.initializeRiRecord();
                                this.changeSelectedRow();
                            }
                        }, 305);
                    }
                }
            }
        };

        return gridConfig;
    }
}

export default ReceivingInspectionListController;
