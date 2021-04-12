// LINT_TAG 14419D371015AED69AFE06F95E1359A0D9232632E713B8DBE7FC4F6A7A004F0C
'use strict';
import $log from 'hlog';
import AcWorkDayController from '../acWorkDay.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../../../grid/grid.controller';

class AcWorkDayListController extends AcWorkDayController {
    constructor ( acWorkDayListService, dataService, $state, acworkdaydomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService) {
        super( 'acWorkDayList', dataService, acworkdaydomain, acWorkDayListService, $state, $stateParams, $q, $scope, $timeout, $location, messageDialogBoxService);

        this.service = acWorkDayListService;

        this.acwdGridData = this.domain.getGridData();
        this.acwdGridContainer = "acWorkDaysGridContainer";
        this.acwdGridConfig = this.getListGridConfig(this);

        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.acwdGridData,
            "paginate": false
        });

        var self = this;
        $scope.$on('tip:logout', () => {
            $log.info("acWorkDays tip:logout");
            self.removeOrAddListeners(false);
            var doLogout = self.cleanup("tip:logout");
            if (angular.isUndefined(doLogout)) {
                doLogout = true;
            }
            if (doLogout) {
                self.logout(true);
            } else {
                self.springlogout();
            }
        });

        $scope.$on('WORK_DAY_RECORD_CHANGE', () => {
            self.changeSelectedRow(self);
            let dataGrid = getGridInstance(self.acwdGridContainer);
            self.gridScrollToRow(dataGrid, self.domain.currentRecordIndex);
        });

        $scope.$on('WORK_DAY_RECORD_CREATED', () => {
            self.acwdGridData = self.domain.getGridData();
            self.domain.mapSource = new DevExpress.data.DataSource( {
                "store":    self.acwdGridData,
                "paginate": false
            } );
            self.changeSelectedRow(self);
            let dataGrid = getGridInstance(self.acwdGridContainer);
            self.gridScrollToRow(dataGrid, self.domain.currentRecordIndex);
        });
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.service.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            "enabled": true
        };
        gridConfig.paging = {
            "enabled": false
        };
        gridConfig.scrolling = {
            "mode": "virtual"
        };
        gridConfig.height = 500;
        gridConfig.bindingOptions = {
            "dataSource": 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.acwdGridContainer);

            if (self.domain.getGridData().length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.wdRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.wdRowData) {
                        self.domain.currentSelectedRecord = self.wdRowData;
                    }
                } else if (lastSelectedRow) {
                    self.changeSelectedRow(self);
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentGridResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentGridResults = items;
                            if (!self.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                } else {
                                    self.domain.currentRecordIndex = newCurrentRecordIndex;
                                }
                                self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentRecordIndex];
                                self.changeSelectedRow(self);
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };

        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.$state.go('app.accesscontrol.acworkday.acworkdayform');
                } else {
                    self.domain.currentSelectedRecord = e.data;
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.data);
                    self.changeSelectedRow(self);
                }
            }
        };

        return gridConfig;
    }

    changeSelectedRow(self) {
        let dataGrid = getGridInstance(self.acwdGridContainer);
        dataGrid.selectRows(self.domain.currentSelectedRecord, false);
    }

    gridScrollToRow ( dataGrid, rowIndex ) {
        if (rowIndex >= 0) {
            let scrollable = dataGrid.getScrollable();
            let selectedRowElements = dataGrid.getCellElement(rowIndex, 0);
            if (selectedRowElements) {
                setTimeout(() => {
                    scrollable.scrollToElement(selectedRowElements.parent());
                }, 0);
            }
        }
    }

    runQuery() {
        let params = {};
        params.businessUnit = this.userData.businessUnit;
        if (this.dateStart) {
            params.rangeStart = this.dateToFrmtDate(this.dateStart);
        }
        if (this.dateEnd) {
            params.rangeEnd = this.dateToFrmtDate(this.dateEnd);
        }
        var self = this;
        this.service.getAcWorkDays(params).then( data => {
            $log.info("getWorkDays: ", data);
            if (data.message) {
                let warningMessage = self.getVariMessage(data.message);
                self.messageDialogBoxService.show(warningMessage, self.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                self.domain.acwdGridData = data.records;
                self.acwdGridData = self.domain.getGridData();
                self.domain.mapSource = new DevExpress.data.DataSource( {
                    "store":    self.acwdGridData,
                    "paginate": false
                } );
                // let dataGrid = getGridInstance(self.acwdGridContainer);
                // dataGrid.refresh();
                self.domain.currentRecordIndex = 0;
                if (data.records && data.records.length > 0) {
                    self.domain.currentSelectedRecord = data.records[0];
                } else {
                    self.domain.currentSelectedRecord = null;
                }
                // self.changeSelectedRow(self);
                // self.gridScrollToRow(dataGrid, self.domain.currentRecordIndex);
            }
        });
    }
}

export default AcWorkDayListController;
