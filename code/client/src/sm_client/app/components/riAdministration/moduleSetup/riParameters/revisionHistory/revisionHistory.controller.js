// LINT_TAG 6D5C3EC2576CA0B141D6A71A53682226016256DDB1C9DFF571984E0EC1F0F30C
'use strict';
import $log from 'hlog';
import RiParametersController from '../riParameters.controller'
import GridController from '../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../../../grid/grid.controller';

class RevisionHistoryController extends RiParametersController {
    constructor(revisionHistoryService, dataService, $state, riParametersDomain, $stateParams, $q, $scope, $location, $timeout, riParametersService) {
        super("revisionHistory",revisionHistoryService, dataService, $state, riParametersDomain, $stateParams, $q, $scope,$timeout)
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
        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.revisionHistoryData.slice(),
            paginate: false
        });
        this.revisionHistoryGridConfig = this.getListGridConfig(this);
        
    }

    loadRevisionHistoryGrid() {
        let params = {};
        this.revisionHistoryService.getRevisionHistory(params).then(data => {
            $log.info("revision history result: ", data);
            if ( data.message ) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.clear();
                self.domain.revisionHistoryData = data.riRecords;
                self.mapSource = new DevExpress.data.DataSource({
                    store: self.domain.revisionHistoryData.slice(),
                    paginate: false
                });
            }
        });
    }

    warningClickOk() {
        // TODO:
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.revisionHistoryGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRevision, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.revisionHistoryService.getListGridColumns(this.vari[0]);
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
                        this.domain.currentSelectedRevision = self.receivingInspectionRowData
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentRevisionHistoryGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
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
            if (gridDoubleClick(e)) {
                // this.$state.go('app.riparameters.activation');
            } else {
                this.domain.currentSelectedRevision = e.data
                this.domain.currentRevisionHistoryIndex = this.domain.revisionHistoryData.indexOf(e.data);
                this.changeSelectedRow();
            }
        };
        return gridConfig;
    }
}

export default RevisionHistoryController;
