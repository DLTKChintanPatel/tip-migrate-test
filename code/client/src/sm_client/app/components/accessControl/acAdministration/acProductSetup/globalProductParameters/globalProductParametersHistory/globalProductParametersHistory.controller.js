// LINT_TAG 95C9E12199D0756B3DC457B34E5D0C556D4F30A46C43AE47E354D0753BB2F172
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

        $scope.$on('$stateChangeStart', function (event, toState, toParams, fromState, fromParams) {
            if (self.domain.recordEdited) {
                event.preventDefault();
                self.scope.$emit("SET_WARNING_MESS", self.vari[0].SAVE_DATA_WARNING);
                angular.element('#warningMess').modal('show');
            }
        });

        if ($stateParams && $stateParams.accessType) {
            this.domain.viewOnly = $stateParams.accessType != "E";
        }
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
            }
        };

        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
        };

        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            this.domain.setCurrentSelected(e.data);
            this.domain.currentRecordIndex = this.domain.historyGridData.indexOf(e.data);
            console.log(this.domain);
        };

        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.historyGridContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }
}

export default globalProductParametersHistoryController;