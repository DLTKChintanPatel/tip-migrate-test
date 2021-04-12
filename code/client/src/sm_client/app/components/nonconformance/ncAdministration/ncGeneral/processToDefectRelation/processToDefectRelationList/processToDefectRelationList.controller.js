// LINT_TAG 73245736D18EFF02E4C9761A796CBCEB53160590E1C441D0EA4179C4D9C96C2A
'use strict';
import $log from 'hlog';
import processToDefectRelationController from '../processToDefectRelation.controller';
import GridController from '../../../../../grid/grid.controller';
import { getGridInstance, gridDoubleClick } from '../../../../../grid/grid.controller';

class processToDefectRelationListController extends processToDefectRelationController {
    constructor(processToDefectRelationListService, dataService, $state, peocesstodefectrelationdomain, $stateParams, $q, $scope, $timeout) {
        super('processToDefectRelationList', dataService, peocesstodefectrelationdomain, processToDefectRelationListService, $state, $stateParams, $q, $scope, $timeout);
        // super.activate();
        this.dataService = dataService;
        this.scope = $scope;
        this.domain = peocesstodefectrelationdomain;
        this.processToDefectRelationListService = processToDefectRelationListService;
        this.userData = this.dataService.getUser().getUserData();

        this.processListGridData = [];
        this.gridListContainer = 'gridListContainer';
        this.gridListConfig = this.getListGridConfigs(this);

        var self = this;
        $scope.$on('PROCESS_CODE_CHANGED', function (event, arg) {
            self.updateGridRow();
        });

        $scope.$on('tip:logout', () => {
            $log.info("processToDefectRelationList tip:logout");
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

        this.activate();
    }

    activate() {
        if (this.domain.processList) {
            this.processListGridData = this.domain.processList;
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.selectedProcess, false);
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            var keys = e.component.getSelectedRowKeys();
            if (keys.length == 0 && self.domain.selectedProcess == null) {
                e.component.selectRowsByIndexes(0);
                self.domain.selectedProcessIndex = 0;
                self.domain.selectedProcess = (self.domain.processList && self.domain.processList.length > 0) ? self.domain.processList[0] : {};
                self.getProcessData(self.domain.selectedProcess, false);
            } else {
                // if (self.domain.processList.length > 0) {
                e.component.selectRowsByIndexes(self.domain.processList.indexOf(self.domain.selectedProcess));
                self.domain.selectedProcessIndex = self.domain.processList.indexOf(self.domain.selectedProcess);
                self.domain.selectedProcess = self.domain.processList[self.domain.processList.indexOf(self.domain.selectedProcess)];
                //}
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.selectedProcessIndex = self.domain.processList.indexOf(e.selectedRowsData[0]);
            self.domain.selectedProcess = self.domain.processList[self.domain.processList.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.getProcessData(self.domain.selectedProcess, true);
                } else {
                    self.domain.selectedProcessIndex = self.domain.processList.indexOf(e.data);
                    self.domain.selectedProcess = e.data;
                }
            }
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'processCode',
                "caption":   lang.PROCESS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'processDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }
}

export default processToDefectRelationListController;