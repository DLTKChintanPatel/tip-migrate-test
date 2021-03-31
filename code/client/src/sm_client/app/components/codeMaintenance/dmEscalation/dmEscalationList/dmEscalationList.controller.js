// LINT_TAG 172E0C3C169BB88BC667364220B65FF8ACC6164029AED74F2CB2637549EF0641
'use strict';
import $log from 'hlog';
import dmEscalationController from '../dmEscalation.controller';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
} from '../../../grid/grid.controller';

class dmEscalationListController extends dmEscalationController {
    constructor(dmEscalationListService, dataService, $state, dmescalationdomain, $stateParams, $q, $scope, $location, $timeout, dmescalationservice, messageDialogBoxService) {
        super("dmEscalationList", dmescalationservice, dataService, $state, dmescalationdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.dmEscalationListService = dmEscalationListService;
        this.parentScope = $scope.$parent.$parent.vm;

        this.gridContainer = this.enums.DM_ESCALATION_LIST_GRID_CONTAINER;
        this.genericName = this.enums.DM_ESCALATION_LIST_GENERIC_NAME;

        let self = this;

        this.gridListData = [];

        $scope.$on('DM_ESCALATION_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.gridListData = this.domain.originalGridData;
        } else {
            this.gridListData = [];
        }
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.gridListData.slice(),
            "paginate": false
        });
        this.gridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.gridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.dmEscalationListService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.gridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.dmEscalationRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.dmEscalationRowData) {
                        this.domain.currentSelectedRecord = self.dmEscalationRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentGridDataResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentGridDataResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(self.domain.currentGridDataResults[self.domain.currentRecordIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            superOnRowScroll(e);
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridContainer, self.genericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridContainer, self.genericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.dmescalation.dmescalationresult');
                }
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.currentGridDataResults.indexOf(e.data);
                this.changeSelectedRow();
            }
        };
        return gridConfig;
    }
}

export default dmEscalationListController;
