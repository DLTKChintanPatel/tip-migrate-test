'use strict';

import $log from 'hlog';
import tcmWorkOrderController from '../tcmWorkOrder.controller';
import GridController from '../../grid/grid.controller';
import {
    gridGetSelectedRowKeys,
    getGridInstance,
    gridDoubleClick,
    getQueryConfig,
    getToolBarConfig,
    initGridStateStoring
} from '../../grid/grid.controller';

class tcmWorkOrderListController extends tcmWorkOrderController {
    constructor(tcmWorkOrderListService, dataService, tcmWorkOrderDomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile) {
        super('tcmWorkOrderList', dataService, tcmWorkOrderDomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile);

        this.tcmWorkOrderListService = tcmWorkOrderListService;
        this.dataService = dataService;
        this.domain = tcmWorkOrderDomain;
        this.Scope = $scope;
        this.tcmWorkOrderGridData = [];
        this.firstLoad = true;
        this.domain.mode = this.enums.FROM_MODE_BROWSE;

        // CLEAR UNSAVED CHANGES ON PAGE CHANGE
        this.domain.currentInputField = {
            'parentWorkOrder': "",
            'childWorkOrder': ""
        }
        this.domain.currentBuffer = [];

        let self = this;

        this.Scope.$on('TCM_WORK_ORDER_RECORD_CHANGED', function(evt, arg) {
            self.reLoadData();
            self.changeSelectedRow();
        });
        this.Scope.$on('NEW_QUERY', function(evt, arg) {
            self.loadData();
        });

        this.loadData();
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.tcmWorkOrderGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    loadData() {
        let params = {
            parentWorkOrder: this.domain.currentInputField.parentWorkOrder
        };
        this.tcmWorkOrderListService.getTcmWorkOrderList(params)
            .then(data => {
                this.domain.originalGridData = data;
                // check if there is any data in buffer
                // if there is then add to originalGridData
                if (this.domain.currentBuffer.length > 0) {
                    this.domain.originalGridData = this.domain.originalGridData.concat(this.domain.currentBuffer);
                }
                this.tcmWorkOrderGridData = this.domain.originalGridData;

                this.reLoadData();
            });
    }

    reLoadData() {
        if (this.domain.originalGridData) {
            this.tcmWorkOrderGridData = this.domain.originalGridData;
        } else {
            this.tcmWorkOrderGridData = this.domain.originalGridData;
        }
        // this.domain.firstLoad = true;
        this.tcmWorkOrderGridConfig = this.listGetGridConfig(this);
        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.originalGridData.slice(),
            paginate: false
        });
        if (this.domain.mode == this.enums.FROM_MODE_BROWSE) {
            this.domain.setBrowseModeButtonState();
        }
    }

    listGetGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = [{
                                alignment: 'center',
                                dataField: 'parentWorkOrder',
                                caption: 'Parent Work Order',
                                allowEditing: false
                            },
                            {
                                alignment: 'center',
                                dataField: 'childWorkOrder',
                                caption: 'Child Work Order'
                            },
                            {
                                alignment: 'center',
                                dataField: 'desc',
                                caption: 'Description'
                            },
                            {
                                alignment: 'center',
                                dataField: 'partNumber',
                                caption: 'Part Number'
                            },
                            {
                                alignment: 'center',
                                dataField: 'orderQuantity',
                                caption: 'Order Quantity'
                            },
                            {
                                alignment: 'center',
                                dataField: 'dateReleased',
                                caption: 'Date Released'
                            },
                            {
                                alignment: 'center',
                                dataField: 'dateScheduled',
                                caption: 'Date Scheduled'
                            }
                            ];
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.export = {
            enabled: true
        }
        gridConfig.scrolling = {
            mode: 'infinite'
        }
        gridConfig.height = 500
        gridConfig.bindingOptions = {
            dataSource: 'vm.results',
        }

        // Editable grid configuration
        // gridConfig.editing = {
        //     mode: 'row'
        // }

        // // Row removed
        // gridConfig.onRowRemoved = (e) => {
        //     this.deleteRowFromDB(e.data);
        // }

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.tcmWorkOrderGridContainer);
            //$log.info('tcm datagrid', dataGrid);

            if (this.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                //$log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.tcmWorkOrderRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.tcmWorkOrderRowData) {
                        this.domain.currentSelectedRecord = self.tcmWorkOrderRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentTcmWorkOrderGridResults = self.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            //$log.info('My filtered datasource', items);
                            self.domain.currentTcmWorkOrderGridResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord((self.domain.currentTcmWorkOrderGridResults[self.domain.currentRecordIndex]));
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        }

        gridConfig.onSelectionChanged = (e) => {
            console.log('onSelectionChanged', e);
            if (this.domain.mode == this.enums.FROM_MODE_NEW || this.domain.mode == this.enums.FROM_MODE_EDIT) {
                let selectedRows = e.selectedRowKeys;
                e.component.deselectRows(selectedRows);
            }
        }

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (this.domain.mode == this.enums.FROM_MODE_NEW) {
                return;
            }
            this.domain.currentSelectedRecord = e.data
            this.domain.currentRecordIndex = this.domain.currentTcmWorkOrderGridResults.indexOf(e.data);

            console.log(this.domain);
            // update input field here because onSelectionChanged is fired before onRowClick.
            this.updateInputField();
            // selection change. So, update browse mode button state
            if (this.domain.mode == this.enums.FROM_MODE_BROWSE) {
                this.domain.setBrowseModeButtonState();
            }

            if (gridDoubleClick(e)) {
                // On Double click, Make the row editable
                //self.customEditField.approvalGroup = e.data.approvalGroup;
                //self.oldDataForCancel = angular.copy(e.data);
                console.log(e);
                //e.component.editRow(e.rowIndex);
            }
        }

        gridConfig.onRowInserted = (e) => {
            console.log("Row inserted", e);
            let newRowData = e.data;
            this.insertRowToDB(newRowData);
        }
        gridConfig.onRowUpdated = (e) => {
            console.log("Row Updated", e);
        }
        gridConfig.onRowRemoved = (e) => {
            console.log("Row Deleted", e);
        }
        gridConfig.onInitNewRow = (e) => {
            e.data.parentWorkOrder = this.domain.currentInputField.parentWorkOrder;
            e.data.dateReleased = new Date();
        }

        gridConfig.stateStoring = initGridStateStoring(self, self.tcmWorkOrderGridContainer, self.tcmWorkOrderGridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.tcmWorkOrderGridContainer, self.tcmWorkOrderGridListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };

        return gridConfig;
    }

    // deleteRowFromDB(row) {
    //     console.log('deleted row', row);
    //     this.dataService.deleteTcmWorkOrderRecord(row);
    // }
}

export default tcmWorkOrderListController;