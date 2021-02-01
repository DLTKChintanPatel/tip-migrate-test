// LINT_TAG 7046A4AF433BB1492A916E84392811FE1CF642B31599CD9CF3280B2BE36ABDD5
'use strict';
import $log from 'hlog';
import SpcParametersController from '../spcParameters.controller';
import GridController from './../../../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring,
    gridDoubleClick
} from './../../../../../grid/grid.controller';

class SpcParametersRevisionHistoryController extends SpcParametersController {
    constructor(spcParametersRevisionHistoryService, dataService, $state, spcParametersDomain, $stateParams, $q, $scope, $location, $timeout, spcParametersService, messageDialogBoxService) {
        super("spcParametersRevisionHistory", spcParametersService, dataService, $state, spcParametersDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.spcParametersRevisionHistoryService = spcParametersRevisionHistoryService;
        this.parentScope = $scope.$parent.$parent;
        this.spcParametersRevisionHistoryGridContainer = this.enums.SPC_PARAMETERS_REVISION_HISTORY_GRID_CONTAINER;
        this.spcParametersRevisionHistoryGridGenericName = this.enums.SPC_PARAMETERS_REVISION_HISTORY_GRID_GENERIC_NAME;
        let self = this;
        this.spcParametersRevisionHistoryData = [];

        $scope.$on('SPC_PARAMETERS_RECORD_CHANGED', function (event, arg) {
            self.changeSelectedRow();
        });
        this.domain.createMapSource();
        this.loadData();
    }

    loadData() {
        this.spcParametersGridConfig = this.getListGridConfig(this);

        let params = {
            "businessUnit": this.userData.businessUnit
        };
        if (!this.domain.gridData || this.domain.gridData.length < 1) {
            this.spcParametersRevisionHistoryService.listSpcSetups(params).then(data => {
                if (data.message) {
                    let warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    this.messageDialogBoxService(warningMessage, this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    if (data.spcSetupList != null) {
                        let modifiedData = data.spcSetupList.map(item => {
                            this.convertDataForUI(item);
                            return item;
                        });
                        this.domain.gridData = modifiedData;
                    } else {
                        this.domain.gridData = [];
                    }
                    this.domain.createMapSource();
                    this.domain.firstLoad = true;
                }
            });
        }
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.spcParametersRevisionHistoryGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfig(self) {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig.columns = self.spcParametersRevisionHistoryService.getListGridColumns(this.vari[0]);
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
            let dataGrid = getGridInstance(self.spcParametersRevisionHistoryGridContainer);

            if (this.domain.gridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = dataGrid.getDataSource().sort();

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    e.component.selectRowsByIndexes(0);
                    self.spcParametersRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.spcParametersRowData) {
                        this.domain.currentSelectedRecord = self.spcParametersRowData;
                    }
                } else if (lastSelectedRow) {
                    this.changeSelectedRow();
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.gridDataResults = self.domain.mapSource.store()._array;

                if (filter || sortOptions) {
                    self.domain.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.gridDataResults = items;
                            if (!self.domain.firstLoad) {
                                self.domain.currentRecordIndex = 0;
                                self.setRecord(self.domain.gridDataResults[self.domain.currentRecordIndex]);
                                self.changeSelectedRow();
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.spcParametersRevisionHistoryGridContainer, self.spcParametersRevisionHistoryGridGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.spcParametersRevisionHistoryGridContainer, self.spcParametersRevisionHistoryGridGenericName, self.gridConfigList, self.vari[0]);
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.$state.go('app.statisticalprocesscontrol.spcparameters.spcparametersgeneral');
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.gridDataResults.findIndex(item => item.spcSetupPk == e.data.spcSetupPk);
                    this.changeSelectedRow();
                }
            }
        };

        return gridConfig;
    }
}

export default SpcParametersRevisionHistoryController;
