import { OnInit } from "@angular/core";
import angular from "angular";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import GridController from "../../../grid/grid.controller";
import { MessageDialogBoxAngularService } from "../../../messageDialogBoxAngular/messageDialogBoxAngular.service";


export class MaintenanceDetailsComponent implements OnInit {

    maintenanceDetailsUpperGridContainer: string;
    maintenanceDetailsMiddleGridContainer: string;
    maintenanceDetailsLowerGridContainer: string;
    maintenanceDetailsLowerGridGenericName: string;
    selectedRelationLower: {};
    selectedRelationMiddle: {};
    selectedRelationUpper: {};
    userData: any;
    vari: any;
    maintenanceDetailsUpperGridConfig: any;
    maintenanceDetailsMiddleGridConfig: any;
    maintenanceDetailsLowerGridConfig: any;
    maintenanceDetailsLowerGridData: any[];
    maintenanceDetailsMiddleGridData: any;
    selectedRecordList: any;
    maintenanceDetailsUpperGridData: any;
    selectedRecord: any;
    warningMessage: any;
    curInterval: any;
    fromPreventiveMaintenance: any;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxAngularService;

    constructor( tipSharedService: TipSharedService) {
        this.angularDataService = tipSharedService.angularDataService;
        this.messageDialogBoxService = tipSharedService.messageDialogBoxAngularService

    }

    ngOnInit(): void {
        this.maintenanceDetailsUpperGridContainer = 'maintenanceDetailsUpperGridContainer';
        this.maintenanceDetailsMiddleGridContainer = 'maintenanceDetailsMiddleGridContainer';
        this.maintenanceDetailsLowerGridContainer = 'maintenanceDetailsLowerGridContainer';
        this.maintenanceDetailsLowerGridGenericName = 'maintenanceDetailsLowerGridGenericName';
        this.selectedRelationLower = {};
        this.selectedRelationMiddle = {};
        this.selectedRelationUpper = {};
        this.userData = this.angularDataService.getUser().getUserData();
        this.vari = this.angularDataService.returnLanguage();
    }

    initialize() {
        this.maintenanceDetailsUpperGridConfig = this.getUpperGridConfig();
        this.maintenanceDetailsMiddleGridConfig = this.getMiddleGridConfig();
        this.maintenanceDetailsLowerGridConfig = this.getLowerGridConfig();
        this.maintenanceDetailsLowerGridData = [];
        this.maintenanceDetailsMiddleGridData = this.selectedRecordList ? this.selectedRecordList : [];
        this.maintenanceDetailsUpperGridData = angular.copy(this.selectedRecordList);
        this.maintenanceDetailsUpperGridData.forEach(row => {
            row.intervalsQtyToDate = "";
        });

        this.getMaintenanceDetailsList();
    }

    getMaintenanceDetailsList() {
        let params = {
            "toolNum":      this.selectedRecord.toolNum,
            "intervalType": this.selectedRecord.intervalType,
            "businessUnit": this.selectedRecord.businessUnit
        };

        this.angularDataService.getMaintenanceDetailsHistoryList(params).subscribe(data =>{
            if (data.message) {
                this.warningMessage = data.message;
                angular.element('#warningMess').modal('show');
            } else {
                this.maintenanceDetailsLowerGridData = data.gtIntervalResultList;
            }
        });
    }

    saveData() {
        if (this.curInterval) {
            if (!this.selectedRecord.gtPreventMaintenancePk) {
                this.warningMessage = "DANGER DANGER WILL ROBINSON";
                angular.element("#warningMess").modal('show');
            }
            let params = {
                "gtIntervalResult":          this.selectedRecord,
                "currentInterval":           this.curInterval,
                "gtPreventMaintenancePk":    this.selectedRecord.gtPreventMaintenancePk,
                "fromPreventiveMaintenance": this.fromPreventiveMaintenance ? true : false
            };
            this.angularDataService.saveOrUpdateGtIntervalResult(params).then(data =>{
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
    this.selectedRecordList = [];
    this.selectedRecord = selectedRecord ? selectedRecord : {};
    this.selectedRecordList.push(selectedRecord ? selectedRecord : {});
    this.fromPreventiveMaintenance = fromPreventiveMaintenance;
    this.initialize();
}
