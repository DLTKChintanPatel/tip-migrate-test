// LINT_TAG 497106D9FCD610100698A4B12B76C4E874D0FAEC5E81D4CD677D18D734D81FF1
'use strict';
import $log from 'hlog';
import TraceableBOMController from '../traceableBOM.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../grid/grid.controller';

class TraceableBOMUpperListController extends TraceableBOMController {
    constructor ( traceableBOMUpperListService, traceableBOMService, dataService, $state, traceablebomdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super( 'traceableBOMUpperList', traceableBOMService, dataService, traceablebomdomain, $state, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService );
        let self = this;
        this.scope = $scope;
        this.parentScope = $scope.$parent.$parent;
        this.domain = traceablebomdomain;
        this.stateName = $state.current.name;
        this.dataService = dataService;
        this.state = $state;
        this.stateParams = $stateParams;
        this.location = $location;
        this.traceableBOMService = traceableBOMService;
        this.traceableBOMUpperListService = traceableBOMUpperListService;
        this.traceableBOMUpperListGridContainer = this.enums.TRACEABLE_BOM_UPPER_LIST_GRID_CONTAINER;
        this.traceableBOMUpperListGenericName = this.enums.TRACEABLE_BOM_UPPER_LIST_GRID_GENERIC_NAME;
        this.userData = this.dataService.getUser().getUserData();
        this.firstLoad = true;

        this.loadBomUpperMapSource();
        super.activate();

        // $('#ulCommentsMemo').attr('contenteditable', this.domain.newRecord);

        $scope.$on( 'tip:logout', () => {
            $log.info( "traceableBOMUpperList tip:logout" );
            this.removeOrAddListeners( false );
            var doLogout = this.cleanup( "tip:logout" );
            if ( angular.isUndefined( doLogout ) ) {
                doLogout = true;
            }
            if ( doLogout ) {
                this.logout( true );
            } else {
                this.springlogout();
            }
        } );

        $scope.$on('TRACEABLE_BOM_RECORD_CHANGED', this.changeSelectedRow.bind(this));

        $scope.$on( 'DELETE_DATA', function ( ) {
            self.updateGridRow();
        } );

        this.loadData();
    }

    loadData() {
        this.traceableBOMUpperListGridConfig = this.getTraceableBOMUpperListGridConfig(this);
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.traceableBOMUpperListGridContainer );
        dataGrid.selectRows(this.domain.currentSelectedRecord, false );
    }

    getTraceableBOMUpperListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.traceableBOMUpperListService.getTraceableBOMUpperListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.editing = {
            "mode":          'cell',
            "allowAdding":   false,
            "allowDeleting": false,
            "allowUpdating": false
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 10
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.traceableBOMUpperListGridContainer);

            if (self.domain.traceableBOMUpperListGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.traceableBOMUpperRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.traceableBOMUpperRowData) {
                        self.domain.currentSelectedRecord = self.traceableBOMUpperRowData;
                        self.domain.currentSelectedRecordOriginalData = angular.copy(self.domain.currentSelectedRecord);
                    }
                } else {
                    e.component.selectRows(self.domain.currentSelectedRecord, false);
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.traceableBOMUpperGridResults = self.domain.mapSource.store()._array.slice();

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.traceableBOMUpperGridResults = items;
                            self.domain.currentRecordIndex = self.domain.traceableBOMUpperGridResults.findIndex(item => item.snBomUpperPk == self.domain.currentSelectedRecord.snBomUpperPk);
                        });
                } else {
                    self.domain.currentRecordIndex = self.domain.traceableBOMUpperGridResults.findIndex(item => item.snBomUpperPk == self.domain.currentSelectedRecord.snBomUpperPk);
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.traceableBOMUpperListGridContainer, self.traceableBOMUpperListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.traceableBOMUpperListGridContainer, self.traceableBOMUpperListGenericName, self.traceableBOMUpperListGridConfig, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.$state.go('app.traceablebom.traceablebomlowerrel');
            } else {
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                this.domain.currentRecordIndex = this.domain.traceableBOMUpperGridResults.indexOf(e.data);
                this.changeSelectedRow();
                setTimeout(this.loadTraceableConfiguration.bind(this), 350);
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.traceableBOMUpperListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
        this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex );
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
}

export default TraceableBOMUpperListController;
