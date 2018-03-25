'use strict';
import $log from 'hlog';
import ShopFloorExecutionController from '../shopFloorExecution.controller';
import GridController from '../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick, getQueryConfig, getToolBarConfig, initGridStateStoring } from '../../grid/grid.controller';
import SFEQueryPopupController from '../../common/sfeQueryPopup/sfeQueryPopup.controller';
import WorkOrderFindForm from '../../common/workOrderFindForm/workOrderFindForm';
import PartNumberFindForm from '../../common/partNumberFindForm/partNumberFindForm';
import { defaultSFEQueryPopup, openSFEQueryPopup } from '../../common/sfeQueryPopup/sfeQueryPopup.controller';

class SfeListController extends ShopFloorExecutionController {
    constructor(sfeListService, dataService, $state, shopfloorexecutiondomain, $stateParams, $q, $scope, $location, $timeout) {
        super('sfeList', dataService, shopfloorexecutiondomain, sfeListService, $state, $stateParams, $q, $scope, $timeout, $location);
        this.hideSideBar();
        this.location = $location;
        this.fromState = $stateParams.fromState;
        this.sfeListService = sfeListService;

        this.sfeListGenericName = this.enums.SFE_LIST_GENERIC_NAME;
        this.parentScope = $scope.$parent.$parent.vm;
        super.disableSubMenu(this.parentScope);

        this.sfeListgridCanEdit = false;

        this.loadFunction = this.executeQuery;

        this.domain.listQuery = {
            "loadFunction": this.executeQuery,
            "refreshFunction": this.refreshData,
            "context": this
        }

        let self = this;
        $scope.$on('tip:logout', (event) => {
            $log.info("sfeList tip:logout");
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

        if (this.vari) {
            this.domain.infoWO.gridConfig = this.listGetGridConfig(this, "SFE_WO");
            this.domain.infoTI.gridConfig = this.listGetGridConfig(this, "SFE_TI");
        } else {
            $scope.$on('LANGUAGE_READY', function (event, arg) {
                self.vari = self.dataService.returnLanguage();
                self.domain.infoWO.gridConfig = self.listGetGridConfig(self, "SFE_WO");
                self.domain.infoTI.gridConfig = self.listGetGridConfig(self, "SFE_TI");
            });
        }

        super.subMenuDisableAll(this.parentScope);

        $scope.$on('QUERYPOP_READY', function (event, val) {
            $log.info("QUERYPOP_READY: " + val);
            let runDefault = 'F';
            //TODO
            self.parentScope.sfSessionVarsPromise.then(data => {
                self.clockStatePromise.then(data => {
                    $log.info("QUERYPOP_READY: inside thens");
                    let clock = self.domain.clockState;
                    if (clock && clock.transactType === "O") {
                        runDefault = 'T'
                    }
                    defaultSFEQueryPopup(self, runDefault);
                });
            });

        });

        this.mapSource = new DevExpress.data.DataSource({
            store: this.domain.current.gridData,
            paginate: false
        });
    }

    listGetGridConfig(self, queryType) {
        let gridConfig = new GridController().getGridDefaultConfig();   //Load default config from Grid Component
        if (queryType === 'SFE_TI') {
            gridConfig['columns'] = self.sfeListService.getListGridColumnsTI(self.vari[0]);
        } else {
            gridConfig['columns'] = self.sfeListService.getListGridColumnsWO(self.vari[0]);
        }
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['editing'] = {
            mode: 'row'
        }
        gridConfig['export'] = {
            enabled: true
        }
        gridConfig['paging'] = {
            pageSize: 10
        }
        gridConfig['height'] = 500
        gridConfig['bindingOptions'] = {
            dataSource: 'vm.results',
        }
        gridConfig['onContentReady'] = (e) => {
            $log.info('onContentReady', e);
            let gridContainer = (queryType === 'SFE_TI' ? self.domain.infoTI.gridController : self.domain.infoWO.gridController);
            $log.info("gridContainer: " + gridContainer);
            var dataGrid = getGridInstance(gridContainer);

            if (self.domain.current.gridData.length > 0) {
                super.enableSerialNumbers(self.parentScope);
                super.enableViewTime(self.parentScope);

                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                var lastSelectedRow = self.domain.current.recordIndex;
                var keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && lastSelectedRow == null) {
                    e.component.selectRowsByIndexes(0);
                    self.sfeRowData = e.component.getSelectedRowsData(0)[0];
                    super.setSelectedWorkOrderData(self.sfeRowData, self.parentScope);
                } else if (lastSelectedRow >= 0) {
                    e.component.selectRowsByIndexes(lastSelectedRow);
                    self.sfeRowData = e.component.getSelectedRowsData(0)[0];
                    super.setSelectedWorkOrderData(self.sfeRowData, self.parentScope);
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.setCurrentGridResults(self.mapSource.store()._array);

                if (filter || sortOptions) {
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.setCurrentGridResults(items);
                            if (!self.firstLoad) {
                                self.domain.current.recordIndex = 0;
                                // self.setRecord((self.domain.getCurrentGridResults()[self.domain.current.recordIndex]), self.parentScope);
                                self.changeSelectedRow();
                            }
                            else {
                                self.firstLoad = false;
                            }
                        });
                }
            }
        }

        gridConfig['onSelectionChanged'] = (e) => {
            $log.info('onSelectionChanged', e);
            // if (e.key) {
            //     var rowData = e.key;
            //     super.setSelectedWorkOrderData(rowData, self.parentScope);
            // }
            // self.domain.selectedWorkOrderData = rowData;
            // self.domain.currentOperationInfo = {};
            // self.domain.current.recordIndex = self.domain.current.gridData.indexOf(e.data);
            // super.setHeaderInfo(rowData, self.parentScope);
        }

        gridConfig['onRowClick'] = (e) => {
            $log.info('sfeList.onRowClick', e);

            if (e.key) {
                let rowData = e.key;

                super.setSelectedWorkOrderData(rowData, self.parentScope);
                self.navigateToInstructionTab(rowData);

                // super.setSelectedWorkOrderData(rowData, self.parentScope).then(result =>{
                //     self.navigateToInstructionTab(rowData);
                // });

                // var deferred = super.setSelectedWorkOrderData(rowData, self.parentScope);
                // deferred.done( function (result) {
                //     self.navigateToInstructionTab(rowData);
                // });

                // self.domain.selectedWorkOrderData = rowData;
                // self.domain.currentOperationInfo = {};
                // self.domain.current.recordIndex = self.domain.current.gridData.indexOf(e.data);
                // super.setHeaderInfo(rowData, self.parentScope);
            }
            $log.info("sfeList.onRowClick exit");
        }

        gridConfig['onRowRemoving'] = (e) => {
            $log.info('onRowRemoving', e);
        }

        gridConfig['onInitNewRow'] = (e) => {
            $log.info('onInitNewRow', e);
        }
        gridConfig['stateStoring'] = initGridStateStoring(self, self.sfeListGridContainer, self.sfeListGenericName);
        gridConfig['onToolbarPreparing'] = (e) => {
            getToolBarConfig(e, self, self.sfeListGridContainer, self.sfeListGenericName, self.gridConfigList, self.vari[0], self.qyeryButton);
            if (!self.internalUserOrAdmin) {
                let mr = {
                    location: "before",
                    widget: "dxButton",
                    options: {
                        hint: self.vari[0].QUERY,
                        icon: "search",
                        onClick: function (e) {
                            self.openQueryPopup();
                        }
                    }
                };
                e.toolbarOptions.items.unshift(mr);
            }
        }
        gridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
            if (e.rowType == 'data') {
                if (e.data.partIsOnHold == 'T') {
                    $log.info('partIsOnHold', e);
                    e.rowElement.css('background', 'red');
                }

            }
        }
        gridConfig['onRowPrepared'] = (e) => {
            $log.info('onRowPrepared', e);
            if (e.rowType == 'data') {
                if (e.data.partIsOnHold == 'T') {
                    $log.info('partIsOnHold', e);
                    e.rowElement.css('background', 'red');
                }

            }
        }
        return gridConfig;
    }

    openQueryPopup() {
        openSFEQueryPopup();
    }

    executeQuery(params) {
        this.domain.current.lastQuery = params;
        this.domain.current.recordIndex = 0;
        let queryType = this.domain.getQueryType();
        super.subMenuDisableAll(this.parentScope);
        $log.info("executeQuery: " + queryType);
        let self = this;
        this.dataService[this.domain.current.query](params).then(data => {
            $log.info('Received: ', data);
            if (data.data.message) {
                // self.$state.go('error', { data: data.data.message });
            } else {
                self.domain.current.gridData = data.data.list;
                self.mapSource = new DevExpress.data.DataSource({
                    store: self.domain.current.gridData,
                    paginate: false
                });
                self.domain.current.recordIndex = 0;
            }
        });
    }

    refreshData() {
        if (this.domain.current.lastQuery) {
            this.executeQuery(this.domain.current.lastQuery);
        }
    }

    navigateToInstructionTab(rowData) {
        let params = {
            "rowData": rowData,
            "fromState": this.fromState
        };
        $log.info('navigateToInstructions', params);
        this.navigateToInstruction(params);
    }

    navigateToInstruction(params) {
        this.$state.go('app.shopfloorexecution.sfeinstructions', params);
    }

    changeSelectedRow() {
        let dataGrid;

        dataGrid = getGridInstance(this.domain.current.gridController);
        dataGrid.selectRows(this.domain.selectedWorkOrderData, false);
    }

}

export default SfeListController;
