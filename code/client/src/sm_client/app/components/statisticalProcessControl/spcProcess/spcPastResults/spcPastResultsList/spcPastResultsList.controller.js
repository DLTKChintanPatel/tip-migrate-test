// LINT_TAG 72DAFB99EE5D6968980B5F46495EEDC4A26E34C44E1C47A50852D9F9AD11430C
'use strict';
import $log from 'hlog';
import SpcPastResultsController from '../spcPastResults.controller';
import GridController from '../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from '../../../../grid/grid.controller';

class SpcPastResultsListController extends SpcPastResultsController {
    constructor(spcPastResultsListService, dataService, $state, spcPastResultsDomain, $stateParams, $q, $scope, $location, $timeout, spcPastResultsService, messageDialogBoxService) {
        super("spcPastResultsList", spcPastResultsService, dataService, $state, spcPastResultsDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.spcPastResultsListService = spcPastResultsListService;
        this.parentScope = $scope.$parent.$parent;
        let self = this;
        this.spcPastResultsGridContainer = 'spcPastResultsGridContainer';
        this.spcPastResultsGridGenericName = 'spcPastResultsGridGenericName';
        this.domain.createMapSource();
        this.loadData();
        $scope.$on('SPC_PAST_RESULTS_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
    }

    loadData() {
        this.spcPastResultsGridConfig = this.getGridConfig();
    }

    getGridConfig() {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.spcPastResultsListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'virtual'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.keyExpr = [ 'sessionSn', 'businessUnit' ];
        gridConfig.focusedRowEnabled = true;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.spcPastResultsGridContainer);

            if (this.domain.gridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.spcPastResultsRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.spcPastResultsRowData) {
                        this.domain.currentSelectedRecord = self.spcPastResultsRowData;
                        this.domain.sessionAvailable = true;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.gridDataResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.gridDataResults = items;
                            self.domain.currentRecordIndex = self.domain.gridDataResults.indexOf(this.domain.currentSelectedRecord);
                        });
                }
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.spcPastResultsGridContainer, self.spcPastResultsGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.spcPastResultsGridContainer, self.spcPastResultsGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.$state.go('app.statisticalprocesscontrol.spcpastresults.spcpastresultsdetails');
            } else {
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(e.data);
                this.domain.sessionAvailable = true;
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.spcPastResultsGridContainer);
        let key = {
            'sessionSn':    this.domain.currentSelectedRecord.sessionSn,
            'businessUnit': this.domain.currentSelectedRecord.businessUnit
        };
        dataGrid.selectRows(key, false);
        dataGrid.option('focusedRowIndex', this.domain.currentRecordIndex);
    }
}

export default SpcPastResultsListController;
