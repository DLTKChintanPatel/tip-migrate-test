// LINT_TAG E908A3375862C5CB630BEFC95A6BBB37D5607561D15B4F7E63EF9CB6D0AFF407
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
            e.component.beginUpdate();
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.spcPastResultsGridContainer);

            if (this.domain.gridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();
                //Override coloring based on refined sortOptions
                //as sortOptions are getting additional garbage item even when no sorting is applied
                sortOptions = sortOptions.filter(option => typeof (option.selector) === 'string');
                sortOptions = sortOptions.length > 0 ? sortOptions : null;

                var filteredIcons = e.element.find('.dx-header-row .dx-header-filter:not(.dx-header-filter-empty)');
                $.each(filteredIcons, function(ind, item) {
                    //$(item).closest('td').addClass('.filterApplied');
                    $(item).closest('td').css('background-color', '#FAD6D3');   //Change to same color as filter-row
                    $(item).closest('td').css('color', '#000000');  //tipweb-hex-dark-clr
                });
                var notFilteredIcons = e.element.find('.dx-header-row .dx-header-filter.dx-header-filter-empty');
                $.each(notFilteredIcons, function(ind, item) {
                    //$(item).closest('td').removeClass('.filterApplied');
                    if ((filteredIcons && filteredIcons.length > 0) || sortOptions || filter) {
                        $(item).closest('td').css('background-color', '#FAD6D3');   //Change to same color as filter-row
                        $(item).closest('td').css('color', '#000000');  //tipweb-hex-dark-clr
                    } else {
                        $(item).closest('td').css('background-color', '#FFFFFF');   //tipweb-normal-clr
                        $(item).closest('td').css('color', '#3178B9');
                    }
                });

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    e.component.option(0);
                    self.spcPastResultsRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.spcPastResultsRowData) {
                        this.domain.currentSelectedRecord = self.spcPastResultsRowData;
                        this.domain.sessionAvailable = true;
                    }
                    let key = {
                        'sessionSn':    e.component.getSelectedRowsData(0)[0].sessionSn,
                        'businessUnit': e.component.getSelectedRowsData(0)[0].businessUnit
                    };
                    dataGrid.option('focusedRowIndex', dataGrid.getRowIndexByKey(key));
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
                            self.domain.currentRecordIndex = self.domain.gridDataResults.indexOf(self.domain.currentSelectedRecord);
                        });
                }
            }
            e.component.endUpdate();
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.spcPastResultsGridContainer, self.spcPastResultsGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.spcPastResultsGridContainer, self.spcPastResultsGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.statisticalprocesscontrol.spcpastresults.spcpastresultsdetails');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.gridDataResults.indexOf(e.data);
                    this.domain.sessionAvailable = true;
                    this.changeSelectedRow();
                }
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
        dataGrid.option('focusedRowIndex', dataGrid.getRowIndexByKey(key));
    }
}

export default SpcPastResultsListController;
