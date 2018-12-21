// LINT_TAG 94F1FE0AD3D5E16BC7B33FBD4A38E19CFE6430E18F934EE0CFE6D967E3EE9744
'use strict';
import $log from 'hlog';
import FindingCodeController from '../findingCode.controller'
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../grid/grid.controller';

class FindingCodeListController extends FindingCodeController {
    constructor(findingCodeListService, dataService, $state, findingCodeDomain, $stateParams, $q, $scope, $location, $timeout, findingCodeService, messageDialogBoxService) {
        super("findingCodeList", findingCodeService, dataService, $state, findingCodeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService)
        this.scope = $scope;
        this.location = $location;
        this.findingCodeListService = findingCodeListService;
        this.parentScope = $scope.$parent.$parent;
        this.findingCodeGridContainer = this.enums.FINDING_CODE_GRID_CONTAINER;
        this.findingCodeGridGenericName = this.enums.FINDING_CODE_GRID_GENERIC_NAME;
        let self = this;
        this.findingCodeListData = [];

        $scope.$on('FINDING_CODE_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.domain.createMapSource();
        this.loadData();
    }

    loadData() {
        this.findingCodeGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.findingCodeGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.findingCodeListService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.findingCodeGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.findingCodeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.findingCodeRowData) {
                        this.domain.currentSelectedRecord = self.findingCodeRowData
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
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(self.domain.originalGridDataResults[self.domain.currentRecordIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
            this.setAccess();
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.findingCodeGridContainer, self.findingCodeGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.findingCodeGridContainer, self.findingCodeGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.$state.go('app.codemaintenance.findingcode.findingcodeformview');
            } else {
                this.domain.currentSelectedRecord = e.data
                this.setAccess();
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }
}

export default FindingCodeListController;
