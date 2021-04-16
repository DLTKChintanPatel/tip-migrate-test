// LINT_TAG 6417B456BF3F8B2367F5C152773428BFF31439C610ACEAE7827D4E5A0E938F0D
'use strict';
import $log from 'hlog';
import ChVoidComplaintController from '../chVoidComplaint.controller';
import GridController from '../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    activatePivotGrid,
    updatePivotGridConfig
} from '../../../../../grid/grid.controller';

class ChVoidComplaintListController extends ChVoidComplaintController {
    constructor(chVoidComplaintListService, dataService, $state, chVoidComplaintDomain, $stateParams, $q, $scope, $location, $timeout, chVoidComplaintService) {
        super("chVoidComplaintList", chVoidComplaintService, dataService, $state, chVoidComplaintDomain, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.chVoidComplaintListService = chVoidComplaintListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.chVoidComplaintService = chVoidComplaintService;

        this.chVoidComplaintGridContainer = this.enums.CH_VOID_COMPLAINT_LIST_GRID_CONTAINER;
        this.chVoidComplaintGenericName = this.enums.CH_VOID_COMPLAINT_LIST_GENERIC_NAME;

        let self = this;

        this.chVoidComplaintListData = [];

        $scope.$on('CH_VOID_COMPLAINT_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.chVoidComplaintListData = this.domain.originalGridData;
        } else {
            this.chVoidComplaintListData = [];
        }
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.chVoidComplaintListData.slice(),
            "paginate": false
        });
        this.chVoidComplaintGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.chVoidComplaintGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.chVoidComplaintListService.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 16
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            superOnRowScroll(e);
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.chVoidComplaintGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.chVoidComplaintRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.chVoidComplaintRowData) {
                        this.domain.currentSelectedRecord = self.chVoidComplaintRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentChVoidComplaintGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentChVoidComplaintGridResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(self.domain.currentChVoidComplaintGridResults[self.domain.currentRecordIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.chVoidComplaintGridContainer, self.chVoidComplaintGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.chVoidComplaintGridContainer, self.chVoidComplaintGenericName, self.gridConfigList, self.vari[0], false, gridConfig.columns);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.chvoidcomplaint.chvoidcomplaintformview');
                }
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.currentChVoidComplaintGridResults.indexOf(e.data);
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }
}

export default ChVoidComplaintListController;
