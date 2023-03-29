// LINT_TAG 56F895D0C10F39D85413AA223048B8B531A32E1237520D525B3108D7E4AC02E6
'use strict';
import $log from 'hlog';
import GridController from '../../../grid/grid.controller';
import {
    getGridInstance,
    getToolBarConfig,
    initGridStateStoring
} from '../../../grid/grid.controller';
var childScope = {};
var parentScope = {};

class MaintenanceDetailsController {
    constructor(dataService) {
        this.name = 'maintenanceDetails';
        this.dataService = dataService;
        this.maintenanceDetailsUpperGridContainer = 'maintenanceDetailsUpperGridContainer';
        this.maintenanceDetailsMiddleGridContainer = 'maintenanceDetailsMiddleGridContainer';
        this.maintenanceDetailsLowerGridContainer = 'maintenanceDetailsLowerGridContainer';
        this.maintenanceDetailsLowerGridGenericName = 'maintenanceDetailsLowerGridGenericName';
        this.selectedRelationLower = {};
        this.selectedRelationMiddle = {};
        this.selectedRelationUpper = {};
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        childScope = this;
    }

    initialize() {
        this.maintenanceDetailsUpperGridConfig = this.getUpperGridConfig();
        this.maintenanceDetailsMiddleGridConfig = this.getMiddleGridConfig();
        this.maintenanceDetailsLowerGridConfig = this.getLowerGridConfig();
        this.maintenanceDetailsLowerGridData = [];
        this.maintenanceDetailsMiddleGridData = childScope.selectedRecordList ? childScope.selectedRecordList : [];
        this.maintenanceDetailsUpperGridData = angular.copy(childScope.selectedRecordList);
        this.maintenanceDetailsUpperGridData.forEach(row => {
            row.intervalsQtyToDate = "";
        });

        this.getMaintenanceDetailsList();
    }

    getMaintenanceDetailsList() {
        let params = {
            "toolNum":      childScope.selectedRecord.toolNum,
            "intervalType": childScope.selectedRecord.intervalType,
            "businessUnit": childScope.selectedRecord.businessUnit
        };

        this.dataService.getMaintenanceDetailsHistoryList(params).then(data =>{
            if (data.data.message) {
                this.warningMessage = data.data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.maintenanceDetailsLowerGridData = data.data.intervalResultList;
            }
        });
    }

    saveData() {
        if (this.curInterval) {
            if (!childScope.selectedRecord.gtPreventMaintenancePk) {
                this.warningMessage = "DANGER DANGER WILL ROBINSON";
                angular.element("#warningMess").modal('show');
            }
            let params = {
                "gtIntervalResult":          childScope.selectedRecord,
                "currentInterval":           this.curInterval,
                "gtPreventMaintenancePk":    childScope.selectedRecord.gtPreventMaintenancePk,
                "fromPreventiveMaintenance": childScope.fromPreventiveMaintenance ? true : false
            };
            this.dataService.saveOrUpdateGtIntervalResult(params).then(data =>{
                $log.info("saveOrUpdateGtIntervalResult results: ", data);
                if (data.data.message) {
                    this.warningMessage = data.data.message;
                    angular.element('#warningMess').modal('show');
                } else {
                    angular.element('#maintenanceDetails').modal('hide');
                    if (parentScope.maintenanceDetailCallback) {
                        parentScope.maintenanceDetailCallback(this.curInterval);
                    }
                }
            });
        } else {
            angular.element('#maintenanceDetails').modal('hide');
        }
    }

    getUpperGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.getMaintenanceDetailsUpperGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 200;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let self = this;
            if (self.maintenanceDetailsUpperGridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.selectedRelationUpper;
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    $log.info("Selecting First Row");
                    e.component.selectRowsByIndexes(0);
                    self.selectedRelationUpper = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows(self.selectedRelationUpper, false);
                }
            }
        };

        gridConfig.onEditorPreparing = (e) => {
            $log.info('onEditorPreparing', e);

            if (e.dataField == "intervalsQtyToDate") {
                e.editorOptions.onValueChanged = (args) => {
                    $log.info('onValueChanged', args);
                    this.curInterval = args.value;
                    e.row.data.intervalsQtyToDate = this.curInterval;
                };
            }
        };

        return gridConfig;
    }

    getMiddleGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.getMaintenanceDetailsMiddleGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 200;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            let self = this;
            if (self.maintenanceDetailsMiddleGridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.selectedRelationMiddle;
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    $log.info("Selecting First Row");
                    e.component.selectRowsByIndexes(0);
                    self.selectedRelationMiddle = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows(self.selectedRelationMiddle, false);
                }
            }
        };

        return gridConfig;
    }

    getLowerGridConfig() {
        let gridConfig = new GridController().getGridDefaultConfig();
        gridConfig['columns'] = this.getMaintenanceDetailsLowerGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['bindingOptions'] =  {
            "dataSource": 'vm.results'
        };
        gridConfig['height'] = 200;
        let self = this;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            if (self.maintenanceDetailsLowerGridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = self.selectedRelationLower;
                if (keys.length == 0 && (lastSelectedRow == null || angular.equals(lastSelectedRow, {}))) {
                    $log.info("Selecting First Row");
                    e.component.selectRowsByIndexes(0);
                    self.selectedRelationLower = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows(self.selectedRelationLower, false);
                }
            }
        };

        return gridConfig;
    }

    getMaintenanceDetailsUpperGridColumns(lang) {
        let columns = [
            {
                "alignment":    'center',
                "dataField":    'intervalType',
                "caption":      lang.INTERVAL_TYPE,
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'intervalsQtyToDate',
                "dataType":  'number',
                "caption":   lang.CURRENT_INTERVAL
            }
        ];

        return columns;
    }

    getMaintenanceDetailsMiddleGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'intervalType',
                "caption":   lang.INTERVAL_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'intervalsQtyToDate',
                "caption":   lang.CURRENT_INTERVAL
            },
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   lang.PROCEDURE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'pmDueDate',
                "dataType":  'date',
                "caption":   lang.DATE_NEXT_PM_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'pmLastIntervalCompleted',
                "caption":   lang.LAST_INTERVAL_COMPLETED
            },
            {
                "alignment": 'center',
                "dataField": 'pmIntervalFrequency',
                "caption":   lang.INTERVAL_FREQUENCY
            },
            {
                "alignment": 'center',
                "dataField": 'pmIntervalsDue',
                "caption":   lang.INTERVAL_DUE
            }
        ];

        return columns;
    }

    getMaintenanceDetailsLowerGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'intervalType',
                "caption":   lang.INTERVAL_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'intervalsQtyToDate',
                "caption":   lang.CURRENT_INTERVAL
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_MODIFIED
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.WHO_MODIFIED
            }
        ];

        return columns;
    }
}

export function openMaintenanceDetails(pScope, selectedRecord, fromPreventiveMaintenance) {
    angular.element('#maintenanceDetails').modal('show');
    parentScope = pScope;
    childScope.selectedRecordList = [];
    childScope.selectedRecord = selectedRecord ? selectedRecord : {};
    childScope.selectedRecordList.push(selectedRecord ? selectedRecord : {});
    childScope.fromPreventiveMaintenance = fromPreventiveMaintenance;
    childScope.initialize();
}

export default MaintenanceDetailsController;