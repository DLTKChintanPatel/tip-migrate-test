import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from "@angular/core";
import lodash from "lodash";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";
import { GtIntervalResultRequestDTO } from "src/sm_client/app/common/dataservice/dto/gtIntervalResultRequestDTO.model";
import { SaveGtIntervalResultRequestDTO } from "src/sm_client/app/common/dataservice/dto/saveGtIntervalResultRequestDTO.model";
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import { MESSAGE_DIALOG_BOX } from "../../../common/enums-angular";
import { MessageDialogBoxAngularService } from "../../../messageDialogBoxAngular/messageDialogBoxAngular.service";
import { GridComponent } from "../../../tipBasicComponents/grid/grid.component";
import { TipGridColumn, TipGridConfig } from "../../../tipBasicComponents/grid/grid.types";
import $log from 'hlog';
import { hideModal, showModal } from "src/sm_client/app/utils/htmlComponentUtils";
import { GtIntervalResult } from "src/sm_client/app/common/dataservice/domain/gtIntervalResult.model";

@Component({
    selector: 'tip-maintenance-details',
    templateUrl: './maintenanceDetails.html'
  })
export class MaintenanceDetailsComponent implements OnInit {
    @Input() lang: Map<string, string>;
    @Output() onSaveClicked = new EventEmitter<number>();
    @ViewChild('maintenanceDetails', { static: false }) maintenanceDetails: ElementRef;


    maintenanceDetailsUpperGridContainer: string;
    maintenanceDetailsMiddleGridContainer: string;
    maintenanceDetailsLowerGridContainer: string;
    maintenanceDetailsLowerGridGenericName: string;
    selectedRelationLower: GtIntervalResult;
    selectedRelationMiddle: any;
    selectedRelationUpper: any;
    userData: any;
    vari: any;
    maintenanceDetailsUpperGridConfig: TipGridConfig<any>;
    maintenanceDetailsMiddleGridConfig: TipGridConfig<any>;
    maintenanceDetailsLowerGridConfig: TipGridConfig<GtIntervalResult>;
    maintenanceDetailsMiddleGridData: any;
    selectedRecordList: any;
    maintenanceDetailsUpperGridData: any;
    selectedRecord: any;
    warningMessage: any;
    curInterval: number;
    fromPreventiveMaintenance: any;
    angularDataService: AngularDataService;
    messageDialogBoxService: MessageDialogBoxAngularService;
    maintenanceDetailsLowerGridData: GtIntervalResult[];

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
        this.maintenanceDetailsUpperGridData = lodash.cloneDeep(this.selectedRecordList);
        this.maintenanceDetailsUpperGridData.forEach(row => {
            row.intervalsQtyToDate = "";
        });

        this.getMaintenanceDetailsList();
    }

    getMaintenanceDetailsList(): void {
        let params: GtIntervalResultRequestDTO = {
            "toolNum":      this.selectedRecord.toolNum,
            "intervalType": this.selectedRecord.intervalType,
            "businessUnit": this.selectedRecord.businessUnit
        };

        this.angularDataService.getMaintenanceDetailsHistoryList(params).subscribe(data =>{
            if (data.message) {
                this.showOkWarningMessage(data.message);
            } else {
                this.maintenanceDetailsLowerGridData = data.gtIntervalResultList;
            }
        });
    }

    saveData(): void {
        if (this.curInterval) {
            if (!this.selectedRecord.gtPreventMaintenancePk) {
                this.showOkWarningMessage("DANGER DANGER WILL ROBINSON");
            }
            let params: SaveGtIntervalResultRequestDTO = {
                "gtIntervalResult":          this.selectedRecord,
                "currentInterval":           this.curInterval,
                "gtPreventMaintenancePk":    this.selectedRecord.gtPreventMaintenancePk,
                "fromPreventiveMaintenance": this.fromPreventiveMaintenance ? true : false
            };
            this.angularDataService.saveOrUpdateGtIntervalResult(params).subscribe(data =>{
                $log.info("saveOrUpdateGtIntervalResult results: ", data);
                if (data.message) {
                    this.showOkWarningMessage(data.message);
                } else {
                    hideModal(this.maintenanceDetails.nativeElement);
                    this.onSaveClicked.emit(this.curInterval);
                }
            });
        } else {
            hideModal(this.maintenanceDetails.nativeElement);
            this.onSaveClicked.emit(null);
        }
    }

    getUpperGridConfig(): TipGridConfig<any> {
        let gridConfig =  GridComponent.getGridDefaultConfig(this.maintenanceDetailsUpperGridContainer);
        gridConfig['columns'] = this.getMaintenanceDetailsUpperGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig.editing = {
            "mode":          'cell',
            "allowUpdating": true
        };
        gridConfig['height'] = 200;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            if (this.maintenanceDetailsUpperGridData.length > 0) {
                let keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = this.selectedRelationUpper;
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    $log.info("Selecting First Row");
                    e.component.selectRowsByIndexes([0]);
                    this.selectedRelationUpper = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows([this.selectedRelationUpper], false);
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

    getMiddleGridConfig(): TipGridConfig<any> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.maintenanceDetailsMiddleGridContainer);
        gridConfig['columns'] = this.getMaintenanceDetailsMiddleGridColumns(this.vari[0]);
        gridConfig['columnAutoWidth'] = true;
        gridConfig['wordWrapEnabled'] = true;
        gridConfig['height'] = 200;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            superOnContentReady(e);
            if (this.maintenanceDetailsMiddleGridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = this.selectedRelationMiddle;
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    $log.info("Selecting First Row");
                    e.component.selectRowsByIndexes([0]);
                    this.selectedRelationMiddle = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows([this.selectedRelationMiddle], false);
                }
            }
        };

        return gridConfig;
    }

    getLowerGridConfig(): TipGridConfig<any> {
        let gridConfig = GridComponent.getGridDefaultConfig(this.maintenanceDetailsLowerGridContainer);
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
            if (this.maintenanceDetailsLowerGridData.length > 0) {
                var keys = e.component.getSelectedRowKeys();
                let lastSelectedRow = this.selectedRelationLower;
                if (keys.length == 0 && (lastSelectedRow == null || lodash.isEqual(lastSelectedRow, {}))) {
                    $log.info("Selecting First Row");
                    e.component.selectRowsByIndexes([0]);
                    this.selectedRelationLower = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows([this.selectedRelationLower], false);
                }
            }
        };

        return gridConfig;
    }

    getMaintenanceDetailsUpperGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment":    'center',
                "dataField":    'intervalType',
                "caption":      lang['INTERVAL_TYPE'],
                "allowEditing": false,
                "cssClass":     'readonly'
            },
            {
                "alignment": 'center',
                "dataField": 'intervalsQtyToDate',
                "dataType":  'number',
                "caption":   lang['CURRENT_INTERVAL']
            }
        ];

        return columns;
    }

    getMaintenanceDetailsMiddleGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'intervalType',
                "caption":   lang['INTERVAL_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'intervalsQtyToDate',
                "caption":   lang['CURRENT_INTERVAL']
            },
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "caption":   lang['PROCEDURE_CODE']
            },
            {
                "alignment": 'center',
                "dataField": 'pmDueDate',
                "dataType":  'date',
                "caption":   lang['DATE_NEXT_PM_DUE']
            },
            {
                "alignment": 'center',
                "dataField": 'pmLastIntervalCompleted',
                "caption":   lang['LAST_INTERVAL_COMPLETED']
            },
            {
                "alignment": 'center',
                "dataField": 'pmIntervalFrequency',
                "caption":   lang['INTERVAL_FREQUENCY']
            },
            {
                "alignment": 'center',
                "dataField": 'pmIntervalsDue',
                "caption":   lang['INTERVAL_DUE']
            }
        ];

        return columns;
    }

    getMaintenanceDetailsLowerGridColumns(lang: Map<string, string>): TipGridColumn[] {
        let columns: TipGridColumn[] = [
            {
                "alignment": 'center',
                "dataField": 'intervalType',
                "caption":   lang['INTERVAL_TYPE']
            },
            {
                "alignment": 'center',
                "dataField": 'intervalsQtyToDate',
                "caption":   lang['CURRENT_INTERVAL']
            },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang['DATE_MODIFIED']
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang['WHO_MODIFIED']
            }
        ];

        return columns;
    }

    showOkWarningMessage(message): Promise<string> {
        let warningMessage = this.lang[message] ? this.lang[message] : message;
        return this.messageDialogBoxService.show(warningMessage, MESSAGE_DIALOG_BOX.OK);
    }

    showMaintenanceDetails( selectedRecord, fromPreventiveMaintenance?): void {
        hideModal(this.maintenanceDetails.nativeElement);
        this.selectedRecordList = [];
        this.selectedRecord = selectedRecord ? selectedRecord : {};
        this.selectedRecordList.push(selectedRecord ? selectedRecord : {});
        this.fromPreventiveMaintenance = fromPreventiveMaintenance;
        this.initialize();
    }
}

