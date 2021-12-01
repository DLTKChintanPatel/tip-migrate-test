// LINT_TAG E593B7BCFF3106234A1AB0EF2AA690EBA6AC19D52A202DCAE2DF9F5E48C1BB84
'use strict';
import $log from 'hlog';
import AmTypeController from '../amType.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../grid/grid.controller';

class AmTypeListController extends AmTypeController {
    constructor(amTypeListService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $location, $timeout, amTypeService, messageDialogBoxService) {
        super("amTypeList", amTypeService, dataService, $state, amTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.amTypeListService = amTypeListService;
        this.parentScope = $scope.$parent.$parent;
        this.amTypeService = amTypeService;
        this.amTypeListGridContainer = this.enums.AM_TYPE_LIST_GRID_CONTAINER;
        this.amTypeListGenericName = this.enums.AM_TYPE_LIST_GRID_GENERIC_NAME;
        this.amTypeHistoryGridContainer = this.enums.AM_TYPE_HISTORY_GRID_CONTAINER;
        this.amTypeHistoryGenericName = this.enums.AM_TYPE_HISTORY_GRID_GENERIC_NAME;
        this.domain.amTypeGridData = [];
        let self = this;

        // if(!this.$state.previousState.name.includes("app.amtype")) {
        //     this.loadAuditTypeListGridData();
        // }
        this.loadAuditTypeListGridData().then(() => {
            this.loadData();
            this.domain.mapSource = new DevExpress.data.DataSource({
                "store":    this.domain.amTypeGridData.slice(),
                "paginate": false
            });
        });

        $scope.$on( 'tip:logout', () => {
            $log.info( "amTypeList tip:logout" );
            self.removeOrAddListeners( false );
            var doLogout = self.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                self.logout( true );
            } else {
                self.springlogout();
            }
        } );
        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.amTypeGridData.slice(),
            "paginate": false
        });

        this.scope.$on('AM_TYPE_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        this.scope.$on('AM_SHOW_HISTORY_CHANGED', (event, arg) => {
            this.loadData();
            this.domain.mapSource = new DevExpress.data.DataSource({
                "store":    this.domain.amTypeGridData.slice(),
                "paginate": false
            });
        });

        this.domain.createMapSource();
        // this.loadData();
    }

    loadData() {
        this.amTypeListCurrentGridConfig = this.getAmTypeListCurrentGridConfig(this);
    }

    getAmTypeListCurrentGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.amTypeListService.getAmTypeListCurrentGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.keyExpr = [ 'auditTypeCode', 'businessUnit' ];
        gridConfig.focusedRowEnabled = true;
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.amTypeListGridContainer);

            if (this.domain.amTypeGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.amTypeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.amTypeRowData) {
                        this.domain.currentSelectedRecord = self.amTypeRowData;
                        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.amTypeGridResults = self.domain.mapSource.store()._array.slice();

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.amTypeGridResults = items;
                            if (!self.domain.firstLoad) {
                                let newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.amTypeGridResults[self.domain.currentRecordIndex]);
                                    self.changeSelectedRow();
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.amTypeListGridContainer, self.amTypeListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.amTypeListGridContainer, self.amTypeListGenericName, self.amTypeListCurrentGridConfig, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.amtype.amtypeactivation');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    this.domain.currentRecordIndex = this.domain.amTypeGridResults.indexOf(e.data);
                    this.setScreenAccess();
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.amTypeListGridContainer);
        // dataGrid.selectRows(this.domain.currentSelectedRecord, false);

        let key = [ this.domain.currentSelectedRecord.auditTypeCode, this.domain.currentSelectedRecord.businessUnit ];
        dataGrid.selectRows([ key ], false);
        dataGrid.option("focusedRowIndex", this.domain.currentRecordIndex);
    }
}

export default AmTypeListController;
