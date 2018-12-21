// LINT_TAG FF1AD094C65B7BD014E4A586FB5EACAA2427F2FF4DD6FE67CD026EADBC7ABD33
'use strict';
import $log from 'hlog';
import KeywordController from '../keyword.controller'
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig,
    gridDoubleClick
} from './../../../grid/grid.controller';

class KeywordListController extends KeywordController {
    constructor(keywordListService, dataService, $state, keywordDomain, $stateParams, $q, $scope, $location, $timeout, keywordService) {
        super("keywordlist",keywordListService, dataService, $state, keywordDomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.keywordListService = keywordListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.keywordService = keywordService;
        this.domain = keywordDomain;

        this.keywordGridContainer = this.enums.KEYWORD_LIST_GRID_CONTAINER;
        this.keywordGenericName = this.enums.KEYWORD_LIST_GENERIC_NAME;

        let self = this;

        this.keywordListData = [];

        $scope.$on('DEPARTMENT_RECORD_CHANGED', function (event, arg) {
            self.loadData();
            self.changeSelectedRow();
        });
        $scope.$on('DELETE_DEPARTMENT_RECORD', function (event, arg) {
            self.changeSelectedRow();
        });
        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.originalGridData.slice(),
            paginate: false
        });
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.keywordListData = this.domain.originalGridData;
        } else {
            this.keywordListData = [];
        }
        this.keywordGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.keywordGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.keywordListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        };
        gridConfig.scrolling = {
            mode: 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            dataSource: 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.keywordGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.keywordRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.keywordRowData) {
                        this.domain.currentSelectedRecord = self.keywordRowData
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentKeywordGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentKeywordGridResults = items;
                            if (!self.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.currentKeywordGridResults[self.domain.currentRecordIndex]);
                                    self.changeSelectedRow();
                                } else {
                                    self.domain.currentRecordIndex = newCurrentRecordIndex;
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.keywordGridContainer, self.keywordGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.keywordGridContainer, self.keywordGenericName, self.gridConfigList, self.vari[0]);
        };

        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.$state.go('app.keyword.keywordformview');
            } else {
                this.domain.currentSelectedRecord = e.data
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                this.changeSelectedRow();
            }
        }

        return gridConfig;
    }
}

export default KeywordListController;
