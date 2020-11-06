// LINT_TAG E767417F7DB66790E1E249691800F33EC855C3B227F5965BC4EB5A3EE9C289FF
'use strict';
import $log from 'hlog';
import IpSkipLotController from '../IpSkipLot.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class IpSkipLotListController extends IpSkipLotController {
    constructor(ipSkipLotFormViewService, dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, ipSkipLotService, messageDialogBoxService, ipSkipLotListService) {
        super("ipSkipLotFormView", ipSkipLotService, dataService, $state, ipSkipLotDomain, $q, $scope, $timeout, messageDialogBoxService, ipSkipLotListService);
        this.scope = $scope;
        this.ipSkipLotFormViewService = ipSkipLotFormViewService;
        this.ipSkipLotListService = ipSkipLotListService;

        this.scope.$on('tip:logout', (event) => {
            this.removeOrAddListeners(false);
            var doLogout = this.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                this.logout(true);
            } else {
                this.springlogout();
            }
        });

        this.domain.createMapSource();
        this.gridListContainer = this.enums.IP_SKIP_LOT_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.IP_SKIP_LOT_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        $scope.$on('CANCEL_CHANGES', function () {
            self.record = self.updateGridRow();
        });

        $scope.$on('RECORD_CHANGED', function () {
            self.record = self.updateGridRow();
        });
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.ipSkipLotService.getListGridColumns(this.vari[0]);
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
            superOnContentReady(e);
            // TODO: change to e.component
            let dataGrid = getGridInstance(self.gridListContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    let skipLotRowData = e.component.getSelectedRowsData(0)[0];
                    if (skipLotRowData) {
                        self.domain.currentSelectedRecord = skipLotRowData;
                        self.domain.currentRecordIndex = self.domain.gridVisibleItems.indexOf(skipLotRowData);
                    }
                } else if (lastSelectedRow) {
                    self.domain.currentRecordIndex = self.domain.gridVisibleItems.indexOf(lastSelectedRow);
                    self.updateGridRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.gridVisibleItems = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load().done(function (items) {
                        self.domain.gridVisibleItems = items;
                        if (self.domain.firstLoad) {
                            self.domain.firstLoad = false;
                            self.domain.currentRecordIndex = 0;
                            self.setRecord(self.domain.gridVisibleItems[self.domain.currentRecordIndex]);
                            self.updateGridRow();
                        } else if (self.domain.currentSelectedRecord) {
                            self.domain.currentRecordIndex = self.domain.gridVisibleItems.indexOf(self.domain.currentSelectedRecord);
                            self.updateGridRow();
                        }
                    });
                }
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            superOnRowScroll(e);
        };

        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                self.navToFormViewTab();
            } else {
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.gridVisibleItems.indexOf(e.data);
                this.updateGridRow();
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };

        return gridConfig;
    }
}

export default IpSkipLotListController;
