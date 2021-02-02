// LINT_TAG 10D9F1A7C1A795F8151FACD6CE78D4CF27F5E672389CF993C18A623C704D8944
'use strict';
import $log from 'hlog';
import globalProductParametersController from '../globalProductParameters.controller';
import GridController from '../../../../../grid/grid.controller';
import { gridGetSelectedRowKeys, getGridInstance, gridDoubleClick } from '../../../../../grid/grid.controller';

class globalProductParametersHistoryController extends globalProductParametersController {
    constructor(globalProductParametersHistoryService, dataService, $state, globalproductparametersdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService) {
        super('globalProductParametersHistory', dataService, globalproductparametersdomain, globalProductParametersHistoryService, $state, $stateParams, $q, $scope, $timeout);
        this.scope = $scope;
        this.gppHistService = globalProductParametersHistoryService;
        this.messageDialogBoxService = messageDialogBoxService;
        this.historyGridContainer = 'globalProductParametersHistoryContainer';
        this.gridCanEdit = false;
        this.historyGridConfig = this.getGridConfig(this);

        this.getHistoryGridData();

        let self = this;

        if (!this.domain.currentSelectedRecord || !this.domain.currentSelectedRecord.gsetupSn) {
            this.getGSetup();
        }

        $scope.$on('HISTORY_RECORD_CHANGED', () => {
            self.changeSelectedRow();
        });

        $scope.$on('SAVE_DATA', function (event, arg) {
            // if(self.record.securityGroup && self.record.securityGroup != ""){
            //     self.saveSecurityGroup(self.record);
            // }else{
            //     self.scope.$emit("SET_WARNING_MESS",self.vari[0].ENTER_SECURITY_GROUP);
            //     angular.element('#warningMess').modal('show');
            // }
        });

        // $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
        //     if (self.domain.recordEdited) {
        //         event.preventDefault();
        //         self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
        //         angular.element('#warningMess').modal('show');
        //     }
        // });
    }

    getHistoryGridData() {
        this.gppHistService.getGSetupHist().then(data => {
            $log.info("getGSetupHist results: ", data);
            if (data.message) {
                let warningMessage = this.getVariMessage(data.message);
                this.messageDialogBoxService.show(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                if (data.gSetupHist) {
                    this.domain.historyGridData = data.gSetupHist;
                } else {
                    this.domain.historyGridData = [];
                }
                this.domain.currentSelectedRecordOriginal = angular.copy(this.domain.currentSelectedRecord);
                this.domain.mapSource = new DevExpress.data.DataSource({
                    "store":    this.domain.historyGridData,
                    "paginate": false
                });
            }
        });
    }

    getGridConfig(self) {
        //Load default config from Grid Component
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.gppHistService.getListGridColumns(this.vari[0]);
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
            "dataSource": 'vm.results',
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady');
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.historyGridContainer);

            let filter = dataGrid.getCombinedFilter();
            $log.info( 'filter', filter );
            let sortOptions = dataGrid.getDataSource() ? dataGrid.getDataSource().sort() : null;

            //this.domain.historyGridData
            if (this.domain.historyGridData.length > 0) {
                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.historyRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.historyRowData) {
                        this.domain.setCurrentSelected(self.historyRowData);
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                    this.domain.currentRecordIndex = this.domain.historyGridData.indexOf(lastSelectedRow);
                    if (this.domain.currentRecordIndex < 0) {
                        this.domain.currentRecordIndex = 0;
                    }
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentGridResults = self.domain.mapSource.store()._array.slice();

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
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                this.domain.setCurrentSelected(e.data);
                this.domain.currentRecordIndex = this.domain.historyGridData.indexOf(e.data);
                console.log(this.domain);
            }
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.historyGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }
}

export default globalProductParametersHistoryController;