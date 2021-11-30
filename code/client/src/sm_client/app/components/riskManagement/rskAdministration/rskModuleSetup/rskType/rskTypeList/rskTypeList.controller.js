// LINT_TAG C956AC11B556DE25D4477365D675DD7F8ED19AE132937E41674735A3A2DF21C5
'use strict';
import $log from 'hlog';
import RskTypeController from '../rskType.controller';
import GridController from '../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick,
    getAllSortOptions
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
            self.updateGridRow();
        });

        this.scope.$on('RSK_SHOW_HISTORY_CHANGED', (event, arg) => {
            self.domain.createMapSource();
            this.handleGridColumnOnRskShowHistoryChanged();
            $timeout(() => {
                getGridInstance(this.rskTypeListGridContainer).refresh();
            }, 10);
        });

        this.scope.$on('RSK_TYPE_RECORD_DELETED', function (event, arg) {
            self.domain.createMapSource();
            self.updateGridRow();
        });

        this.loadData();
    }

    activate() {
        this.domain.createMapSource();
    }

    handleGridColumnOnRskShowHistoryChanged () {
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
                    this.activate();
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
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.paging = {
            "pageSize": 8
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);
            if (self.domain.rskTypeGridData.length > 0) {
                let selectedKeys = e.component.getSelectedRowKeys();
                if (selectedKeys.length == 0 && (self.domain.currentSelectedRecord == null || angular.equals(self.domain.currentSelectedRecord, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = self.domain.gridDataResults[0];
                } else if ( self.domain.currentSelectedRecord ) {
                    self.updateGridRow();
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);
                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.domain.mapSource.load().done((items) => {
                        $log.info('My filtered datasource', items);
                        self.domain.gridDataResults = items;
                        self.setRecordAfterSortOrFilterChanged();
                    });
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.currentSelectedRecord = e.selectedRowsData[0];
                self.domain.currentRecordIndex = self.domain.gridDataResults.findIndex((gridData) => {
                    return gridData.businessUnit == e.selectedRowsData[0].businessUnit
                            && gridData.type == e.selectedRowsData[0].type && gridData.typeRev == e.selectedRowsData[0].typeRev;
                });
                self.isFieldReadOnly();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.rsktype.rsktypeactivation');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentSelectedRecordOriginalData = angular.copy(this.domain.currentSelectedRecord);
                    this.domain.currentRecordIndex = this.domain.gridDataResults.findIndex(( rskType ) => {
                        return rskType.businessUnit == e.data.businessUnit
                                    && rskType.type == e.data.type && rskType.typeRev == e.data.typeRev;
                    });
                    this.updateGridRow();
                }
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.rskTypeListGridContainer, self.rskTypeListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.rskTypeListGridContainer, self.rskTypeListGenericName, self.rskTypeListCurrentGridConfig, self.vari[0]);
        };

        return gridConfig;
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.gridDataResults.findIndex( (gridData) => {
            return gridData.businessUnit == this.domain.currentSelectedRecord.businessUnit
                    && gridData.type == this.domain.currentSelectedRecord.type
                    && gridData.typeRev == this.domain.currentSelectedRecord.typeRev;
        });

        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.gridDataResults.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = this.domain.gridDataResults[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.rskTypeListGridContainer );
        dataGrid.selectRows(this.domain.currentSelectedRecord, false).then(() => {
            this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
        });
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
}

export default RskTypeListController;