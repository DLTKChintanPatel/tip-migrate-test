// LINT_TAG D81DF441B1B2E865EF409FD816B4043F53D4C70167DE212AD15C3AB465917A65
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../../grid/grid.controller';

class RevisionHistoryController extends RiParametersController {
    constructor(revisionHistoryService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService, messageDialogBoxService) {
        super("revisionHistory", riParametersService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.revisionHistoryService = revisionHistoryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.riParametersService = riParametersService;
        this.revisionHistoryGridContainer = this.enums.RI_PARAMS_REVISION_HISTORY_GRID_CONTAINER;
        this.revisionHistoryGenericName = this.enums.RI_PARAMS_REVISION_HISTORY_GENERIC_NAME;

        let self = this;

        $scope.$on('RI_REVISION_HISTORY_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        $scope.$on('RI_SETUP_LOADED', function (event, arg) {
            self.changeSelectedRow();
        });

        self.domain.loadRevisionHistoryGrid();
        this.revisionHistoryGridConfig = this.getListGridConfig(this);
    }

    warningClickOk() {
        // TODO:
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.revisionHistoryGridContainer);
        let currentRow = this.domain.revisionHistoryData.findIndex(revision => revision.risetupSn == this.domain.currentSelectedRevision.risetupSn);
        if (currentRow > -1) {
            dataGrid.selectRows(this.domain.revisionHistoryData[currentRow], false);
        }
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.revisionHistoryService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.revisionHistoryGridContainer);

            if (this.domain.revisionHistoryData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRevision;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.receivingInspectionRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.receivingInspectionRowData) {
                        this.domain.currentSelectedRevision = self.receivingInspectionRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentRevisionHistoryGridResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentRevisionHistoryGridResults = items;
                            if (!self.domain.firstRILoad) {
                                self.domain.currentRevisionHistoryIndex = 0;
                                self.domain.currentSelectedRevision = self.domain.currentRevisionHistoryGridResults[self.domain.currentRevisionHistoryIndex];
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstRILoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.riparameters.activation');
                } else {
                    if (this.domain.currentSelectedRevision.risetupSn != e.data.risetupSn) {
                        this.domain.currentSelectedRevision = e.data;
                        this.domain.currentRiSetupSn = this.domain.currentSelectedRevision.risetupSn;
                        this.domain.loadRiSetupByRevision = true;
                    }
                    this.domain.currentRevisionHistoryIndex = this.domain.revisionHistoryData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
        };
        return gridConfig;
    }
}

export default RevisionHistoryController;
