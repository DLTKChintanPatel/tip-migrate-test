// LINT_TAG BB2396C8B6CDB743BEC6A1DE9AE5C9BDE1B2C8966BF482F721583657B5E36019
'use strict';
import $log from 'hlog';
import ChTypeController from '../chType.controller';
import GridController from '../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from '../../../../../grid/grid.controller';

class ChTypeListController extends ChTypeController {
    constructor(chTypeListService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $location, $timeout, chTypeService, messageDialogBoxService) {
        super("chTypeList", chTypeService, dataService, $state, chTypeDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.chTypeListService = chTypeListService;
        this.parentScope = $scope.$parent.$parent;
        this.chTypeService = chTypeService;
        this.chTypeListGridContainer = this.enums.CH_TYPE_LIST_GRID_CONTAINER;
        this.chTypeListGenericName = this.enums.CH_TYPE_LIST_GRID_GENERIC_NAME;
        let self = this;

        this.scope.$on('CH_TYPE_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        this.scope.$on('CH_SHOW_HISTORY_CHANGED', (event, arg) => {
            this.chTypeFilter();
            getGridInstance(this.chTypeListGridContainer).refresh();
        });

        this.domain.createMapSource();
        this.loadData();
    }

    loadData() {
        this.chTypeListCurrentGridConfig = this.getChTypeListCurrentGridConfig(this);
        if (!this.domain.chTypeGridOriginalData || this.domain.chTypeGridOriginalData.length < 1) {
            let params = {
                "queryLbu":     this.showChildBUCheckBox(),
                "businessUnit": this.userData.businessUnit
            };
            this.chTypeListService.getChTypeCurrentList(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.chTypeList) {
                        let dateModifiedData = data.chTypeList.map(row => {
                            this.domain.convertDataForUi(row);
                            return row;
                        });
                        this.domain.chTypeGridOriginalData = dateModifiedData;
                    } else {
                        this.domain.chTypeGridData = [];
                    }
                    this.chTypeFilter();
                    this.domain.firstLoad = true;
                }
            });
        } else {
            this.chTypeFilter();
        }
    }

    getChTypeListCurrentGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.chTypeListService.getChTypeListCurrentGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.chTypeListGridContainer);

            if (this.domain.chTypeGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.chTypeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.chTypeRowData) {
                        this.domain.currentSelectedRecord = self.chTypeRowData;
                        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                        this.setAccess();
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.chTypeGridResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.chTypeGridResults = items;
                            if (!self.domain.firstLoad) {
                                let newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.chTypeGridResults[self.domain.currentRecordIndex]);
                                    self.changeSelectedRow();
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.chTypeListGridContainer, self.chTypeListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.chTypeListGridContainer, self.chTypeListGenericName, self.chTypeListCurrentGridConfig, self.vari[0], false, gridConfig.columns);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.chtype.chactivation');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    this.domain.currentRecordIndex = this.domain.chTypeGridResults.indexOf(e.data);
                    this.changeSelectedRow();
                    this.setAccess();
                }
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.chTypeListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    chTypeFilter() {
        let previousLength = this.domain.chTypeGridData.length;
        this.domain.chTypeGridData = this.domain.chTypeGridOriginalData.filter(item => item.chType.startsWith(this.domain.chTypeFilterValue));
        if (previousLength != this.domain.chTypeGridData.length) {
            let dataGrid = getGridInstance(this.chTypeListGridContainer);
            dataGrid.clearSelection();
            this.domain.currentSelectedRecord = {};
        }
        this.domain.createMapSource();
    }
}

export default ChTypeListController;