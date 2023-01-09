// LINT_TAG B411E19B79D4F218D199BF94A5045A2593D9707D07018F2E631A6993908A6A8
'use strict';
import $log from 'hlog';
import RiClauseController from '../riClause.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../grid/grid.controller';

class RiClauseListController extends RiClauseController {
    constructor(riClauseListService, dataService, $state, riClauseDomain, $stateParams, $q, $scope, $location, $timeout, riClauseService, messageDialogBoxService) {
        super("riClauseList", riClauseService, dataService, $state, riClauseDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.riClauseListService = riClauseListService;
        this.parentScope = $scope.$parent.$parent;

        this.riClauseGridContainer = this.enums.RI_CLAUSE_LIST_GRID_CONTAINER;
        this.riClauseListGridGenericName = this.enums.RI_CLAUSE_LIST_GRID_GENERIC_NAME;
        let self = this;
        this.riClauseListData = [];

        $scope.$on('RI_CLAUSE_RECORD_CHANGED', function () {
            self.changeSelectedRow();
        });
        this.domain.createMapSource();
        this.loadData();

        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData,
            "paginate": false
        });
    }

    loadData() {
        this.riClauseGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.riClauseGridContainer);
        let key = [ this.domain.currentSelectedRecord.clauseCode, this.domain.currentSelectedRecord.businessUnit ];
        dataGrid.selectRows([ key ], false);
        dataGrid.option("focusedRowIndex", this.domain.currentRecordIndex);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.riClauseListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.keyExpr = [ 'clauseCode', 'businessUnit' ];
        gridConfig.focusedRowEnabled = true;
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = e.component;

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    dataGrid.selectRowsByIndexes(0);
                    self.riClauseRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.riClauseRowData) {
                        this.domain.currentSelectedRecord = self.riClauseRowData;
                        dataGrid.option("focusedRowIndex", this.domain.currentRecordIndex);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.originalGridDataResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.originalGridDataResults = items;
                            const newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                            if (newCurrentRecordIndex === -1) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(self.domain.originalGridDataResults[self.domain.currentRecordIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.currentRecordIndex = newCurrentRecordIndex;
                            }
                        });
                }
            }
            this.setAccess();
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.riClauseGridContainer, self.riClauseListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.riClauseGridContainer, self.riClauseListGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            $log.info("onRowClick: ", e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.riclause.riclauseformview');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.setAccess();
                    this.domain.currentRecordIndex = this.domain.originalGridDataResults.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info("onSelectionChanged", e);
        };

        return gridConfig;
    }
}

export default RiClauseListController;
