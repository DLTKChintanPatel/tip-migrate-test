// LINT_TAG 72E56C2EC98100DFEAC47B7D5C51E92A215A863E4A235C000F2B3A855581859C
'use strict';
import $log from 'hlog';
import RecordLockController from '../recordLock.controller';
import GridController from './../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    activatePivotGrid,
    updatePivotGridConfig,
    gridDoubleClick
} from './../../../grid/grid.controller';

class RecordLockListController extends RecordLockController {
    constructor(recordLockListService, dataService, $state, recordLockDomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super("recordLocklList", recordLockListService, dataService, $state, recordLockDomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.recordLockListService = recordLockListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.recordLockListGridContainer = this.enums.RECORD_LOCK_LIST_GRID_CONTAINER;
        this.recordLockListGridGenericName = this.enums.RECORD_LOCK_LIST_GRID_GENERIC_NAME;
        let self = this;

        this.recordLockGridData = [];

        $scope.$on('RECORD_LOCK_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        $scope.$on('DELETE_DATA', function (event, arg) {
            self.loadData();
            self.changeSelectedRow();
        });
        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
        this.loadData();
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.recordLockGridData = this.domain.originalGridData;
        } else {
            this.recordLockGridData = [];
        }
        this.recordLockGridConfig = this.getListGridConfig(this);
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.recordLockListGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.recordLockListService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.recordLockListGridContainer);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.recordLockRowData = e.component.getSelectedRowsData()[0];
                    if (self.recordLockRowData) {
                        this.domain.currentSelectedRecord = self.recordLockRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentRecordLockGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentRecordLockGridResults = items;
                            if (!self.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.currentRecordLockGridResults[self.domain.currentRecordIndex]);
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

        gridConfig.stateStoring = initGridStateStoring(self, self.recordLockListGridContainer, self.recordLockListGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.recordLockListGridContainer, self.recordLockListGridGenericName, self.gridConfigList, self.vari[0]);
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.codemaintenance.recordlock.recordlockformview');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }

    openUnlockAllWarningModal() {
        let warningMessage = this.vari[0]['UNLOCK_ALL_RECORD_LOCK_WARNING'];
        this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.YESNO)
            .then(response => {
                if (response == this.enums.MESSAGE_DIALOG_BOX.YES) {
                    this.unlockAll();
                }
            });
    }

    unlockAll() {
        let gLockFilePkList = this.domain.originalGridData.filter(item => item.businessUnit == this.userData.businessUnit).map(item => item.glockFilePk);
        let params = {
            "gLockFilePkList": gLockFilePkList
        };

        this.recordLockListService.unlockRecordLocks(params).then(data => {
            if (data.success) {
                this.recordLockGridData = [];
                this.domain.originalGridData = [];
            } else {
                let warningMessage = data.message;
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            }
        });
    }
}

export default RecordLockListController;
