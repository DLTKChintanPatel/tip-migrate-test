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
    constructor(dataService, tcmWorkOrderDomain, $state, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('tcmWorkOrderList', dataService, tcmWorkOrderDomain, $state, $stateParams, $q, $scope, $timeout);

        this.dataService = dataService;
        this.domain = tcmWorkOrderDomain;
        this.Scope = $scope;

        let self = this;

        this.loadData();

        this.Scope.$on('TCM_WORK_ORDER_RECORD_CHANGED', function(evt, arg) {
            self.changeSelectedRow();
        });
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.tcmWorkOrderGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedTcmWorkOrderRecord, false);
    }

    loadData() {
        this.tcmWorkOrderGridData = this.domain.tcmWorkOrderGridData;
        this.domain.firstLoad = true;
        this.tcmWorkOrderGridConfig = this.listGetGridConfig(this);
        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.tcmWorkOrderGridData.slice(),
            paginate: false
        });
    }

    listGetGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = [{
                                alignment: 'center',
                                dataField: 'parent',
                                caption: 'Parent Work Order'
                            },
                            {
                                alignment: 'center',
                                dataField: 'child',
                                caption: 'Child Work Order'
                            },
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
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.tcmWorkOrderGridContainer);
            $log.info('tcm datagrid', dataGrid);

            if (this.domain.tcmWorkOrderGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

                let lastSelectedRow = self.domain.currentSelectedTcmWorkOrderRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.tcmWorkOrderRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.tcmWorkOrderRowData) {
                        this.domain.currentSelectedTcmWorkOrderRecord = self.tcmWorkOrderRowData;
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
                            $log.info('My filtered datasource', items);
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
            $log.info('onSelectionChanged', e);
        }

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            this.domain.currentSelectedTcmWorkOrderRecord = e.data
            this.domain.currentRecordIndex = this.domain.currentTcmWorkOrderGridResults.indexOf(e.data);
            console.log(this.domain);
        }

        gridConfig.stateStoring = initGridStateStoring(self, self.tcmWorkOrderGridContainer, self.tcmWorkOrderGridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.tcmWorkOrderGridContainer, self.tcmWorkOrderGridListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
        };

        return gridConfig;
    }
}

export default tcmWorkOrderListController;