// LINT_TAG F0F1BE5F570C2CC04403AF5BCCC0EDEF24279069BD701417DF630EEABBBC8528
'use strict';
import $log from 'hlog';
import RiSkipLotGeneralController from '../riSkipLotGeneral.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from '../../../grid/grid.controller';

class RiSkipLotGeneralListController extends RiSkipLotGeneralController {
    constructor(riSkipLotGeneralListService, dataService, $state, riSkipLotGeneralDomain, $stateParams, $q, $scope, $location, $timeout, riSkipLotGeneralService, messageDialogBoxService) {
        super("riSkipLotGeneralList", riSkipLotGeneralService, dataService, $state, riSkipLotGeneralDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.riSkipLotGeneralListService = riSkipLotGeneralListService;
        this.parentScope = $scope.$parent.$parent;

        this.riSkipLotGeneralGridContainer = this.enums.RI_SKIP_LOT_GENERAL_LIST_GRID_CONTAINER;
        this.riSkipLotGeneralListGridGenericName = this.enums.RI_SKIP_LOT_GENERAL_LIST_GRID_GENERIC_NAME;
        let self = this;
        this.riSkipLotGeneralListData = [];

        $scope.$on('RI_SKIP_LOT_GENERAL_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.domain.createMapSource();
        this.loadData();
    }

    loadData() {
        this.riSkipLotGeneralGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.riSkipLotGeneralGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.riSkipLotGeneralListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.scrolling = {
            "mode": 'infinite'
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.riSkipLotGeneralGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.riSkipLotGeneralRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.riSkipLotGeneralRowData) {
                        this.domain.currentSelectedRecord = self.riSkipLotGeneralRowData;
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

        gridConfig.stateStoring = initGridStateStoring(self, self.riSkipLotGeneralGridContainer, self.riSkipLotGeneralListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.riSkipLotGeneralGridContainer, self.riSkipLotGeneralListGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.riskiplotgeneral.riskiplotgeneralformview');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.setAccess();
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }
}

export default RiSkipLotGeneralListController;
