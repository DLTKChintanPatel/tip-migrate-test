// LINT_TAG 2CD8E1634F4E863EB8B14E0C7D5FA44624431D0ACE7C5C71CE3DE7B05118D06B
'use strict';
import $log from 'hlog';
import RskTypeController from '../rskType.controller';
import GridController from '../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from '../../../../../grid/grid.controller';

class RskTypeListController extends RskTypeController {
    constructor(rskTypeListService, dataService, $state, rskTypeDomain,  $q, $scope,  $timeout, rskTypeService, messageDialogBoxService) {
        super("rskTypeList", rskTypeService, dataService, $state, rskTypeDomain,  $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.$state = $state;
        this.rskTypeListService = rskTypeListService;
        this.parentScope = $scope.$parent.$parent;
        this.rskTypeService = rskTypeService;
        this.rskTypeListGridContainer = this.enums.RSK_TYPE_LIST_GRID_CONTAINER;
        this.rskTypeListGenericName = this.enums.RSK_TYPE_LIST_GRID_GENERIC_NAME;
        let self = this;

        this.scope.$on('RSK_TYPE_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });

        this.scope.$on('CA_SHOW_HISTORY_CHANGED', (event, arg) => {
            this.handleGridColumnOnCaShowHistoryChanged();
            this.rskTypeFilter();
            $timeout(() => {
                getGridInstance(this.rskTypeListGridContainer).refresh();
            }, 10);
        });

        this.domain.createMapSource();
        this.loadData();
    }

    handleGridColumnOnCaShowHistoryChanged () {
        let gridInstance = getGridInstance(this.rskTypeListGridContainer);
        let state = gridInstance.state();
        let columns = this.rskTypeListService.getRskTypeListCurrentGridColumns(this.vari[0]);
        if (this.domain.showHistory) {
            let additionalColumns = this.rskTypeListService.getAdditionalGridColumnsForHistory(this.vari[0]);
            gridInstance.option("columns", [ ...columns, ...additionalColumns ]);
        } else {
            gridInstance.option("columns", columns);
        }
        gridInstance.state(state);
    }

    loadData() {
        this.rskTypeListCurrentGridConfig = this.getRskTypeListCurrentGridConfig(this);
        if (this.domain.showHistory) {
            return;
        }
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.rskTypeListService.getRskTypeCurrentList(params).then(data => {
            if (data.message) {
                let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.rskTypeList) {
                    let dateModifiedData = data.rskTypeList.map(row => {
                        this.prepareDataForUi(row);
                        return row;
                    });
                    this.domain.rskTypeGridOriginalData = angular.copy(dateModifiedData);
                    this.domain.rskTypeGridData = angular.copy(dateModifiedData);
                    this.domain.createMapSource();
                } else {
                    this.domain.rskTypeGridData = [];
                }
                this.domain.firstLoad = true;
            }
        });
    }

    getRskTypeListCurrentGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.rskTypeListService.getRskTypeListCurrentGridColumns(this.vari[0]);
        if (this.domain.showHistory) {
            let additionalColumns = this.rskTypeListService.getAdditionalGridColumnsForHistory(this.vari[0]);
            gridConfig.columns.push(...additionalColumns);
        }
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
            let dataGrid = getGridInstance(self.rskTypeListGridContainer);

            if (this.domain.rskTypeGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.rskTypeRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.rskTypeRowData) {
                        this.domain.currentSelectedRecord = self.rskTypeRowData;
                        this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.rskTypeGridResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.rskTypeGridResults = items;
                            if (!self.domain.firstLoad) {
                                let newCurrentRecordIndex = items.findIndex((item) => {
                                    return item.businessUnit == self.domain.currentSelectedRecord.businessUnit
                                            && item.type == self.domain.currentSelectedRecord.type;
                                });
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.rskTypeGridResults[self.domain.currentRecordIndex]);
                                    self.changeSelectedRow();
                                } else {
                                    self.domain.currentRecordIndex = newCurrentRecordIndex;
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.rskTypeListGridContainer, self.rskTypeListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.rskTypeListGridContainer, self.rskTypeListGenericName, self.rskTypeListCurrentGridConfig, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (gridDoubleClick(e)) {
                this.$state.go('app.rsktype.rsktypeactivation');
            } else {
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                this.domain.currentRecordIndex = this.domain.rskTypeGridResults.findIndex(( rskType ) => {
                    return rskType.businessUnit == e.data.businessUnit && rskType.type == e.data.type;
                });
                this.changeSelectedRow();
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.rskTypeListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    prepareDataForUi(record) {
        // record.dateModified = this.dateToFrmtDateDetailed(record.dateModified);
        this.convertDataForUi(record);
        record.nextRunDate = this.frmtDateToDate(record.nextRunDate);
    }

    convertDataForUi(item) {
        this.domain.dataToConvert.forEach(x => item[x] = item[x] == "T");
    }

    rskTypeFilter() {
        let previousLength = this.domain.rskTypeGridData.length;
        this.domain.rskTypeGridData = this.domain.rskTypeGridOriginalData.filter(item => item.type.startsWith(this.domain.rskTypeFilterValue));
        if (previousLength != this.domain.rskTypeGridData.length) {
            let dataGrid = getGridInstance(this.rskTypeListGridContainer);
            dataGrid.clearSelection();
            this.domain.currentSelectedRecord = {};
        }
        this.domain.createMapSource();
    }
}

export default RskTypeListController;