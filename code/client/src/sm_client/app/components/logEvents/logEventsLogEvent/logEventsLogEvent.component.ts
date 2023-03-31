
'use strict';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import { CodeMaintenanceGridInfo } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
import { gridDoubleClick } from '../../grid/grid.controller';
import { TipGridConfig} from '../../tipBasicComponents/grid/grid.types';
import { LogEventsDomain } from '../logEvents.domain';
import { LogEventsLogEventService } from './logEventsLogEvent.service';
import {LogEventsCommonController} from "../logEventsCommon.controller";
import {GridHelper} from "../../tipBasicComponents/grid/gridHelper.util";
import {TipGridDataSource} from "../../tipBasicComponents/grid/gridDataSource.util";
import {GridComponent} from "../../tipBasicComponents/grid/grid.component";
import {LogEventListRequestDTO} from "../../../common/dataservice/dto/logEventListRequestDTO.model";
import {firstValueFrom} from "../../../utils/observableUtils";
import {SnLogEventDTO} from "../../../common/dataservice/dto/snLogEventDTO.model";
import {MemoRequestDTO} from "../../../common/dataservice/dto/memoRequestDTO.model";
import {GUiElementsDTO} from "../../../common/dataservice/dto/gUiElementsDTO.model";
import {SnLogEventWithSegmentsDTO} from "../../../common/dataservice/dto/snLogEventWithSegmentsDTO.model";
import {Column} from "devextreme/ui/data_grid";

@Component({
	selector: 'log-events-log-event',
	templateUrl: './logEventsLogEvent.html'
  })

export class LogEventsLogEvent extends LogEventsCommonController implements OnInit, OnDestroy, AfterViewInit  {
    logEventsLogEventService : LogEventsLogEventService;
    domain : LogEventsDomain;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<SnLogEventDTO> = {};
    logEventsGridSettings: any;

    // infoDrillDown = new LazyLoadedChildHelper<TipInfoDrilldownComponent>();
    // @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(e: TipInfoDrilldownComponent) {
    //     this.infoDrillDown.componentSetter(e);
    // }
    @ViewChild(GridComponent) dataGrid: GridComponent;

    constructor(logEventsLogEventService : LogEventsLogEventService,
        logEventsDomain : LogEventsDomain,tipSharedService: TipSharedService) {
        super("listEventslogEvents", logEventsDomain, tipSharedService )

        this.logEventsLogEventService = logEventsLogEventService;
        this.domain = logEventsDomain;
        this.vari = this.dataService.languageObject;

        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOG_EVENTS_LOG_EVENT_LIST_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOG_EVENTS_LOG_EVENT_LIST_GENERIC_NAME;

    }

    ngOnInit(): void {
        super.onInit();
        this.domain.originalLogEventGridData = [];
        this.subscribeToEventQueueService(this.domain, "RECORD_CHANGED", () => {
            this.loadLogEvents();
        });
        this.subscribeToEventQueueService(this.domain, "RELOAD_EVENT_HISTORY", () => {
            this.loadLogEvents();
        });
        this.loadLogEvents ();
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    ngAfterViewInit() {
        this.setupGrid();
    }

    setupGrid(): void {
        this.gridInfo.gridHelper = new GridHelper(this.dataService, this.gridInfo.gridContainer, this.gridInfo.gridGenericName, this.dataGrid.getGridInstance());
        this.gridInfo.gridDataSource = new TipGridDataSource(
            this.domain.getOriginalLogEventGridData.bind(this.domain),
            this.domain.getCurrentLogEventGridResults.bind(this.domain),
            this.domain.getCurrentSelectedLogEvent.bind(this.domain),
            this.domain.getCurrentLogEventIndex.bind(this.domain),
            this.domain.setCurrentLogEventGridResults.bind(this.domain),
            this.domain.setCurrentSelectedLogEvent.bind(this.domain),
            this.domain.setCurrentLogEventIndex.bind(this.domain),
        );
        this.loadGridData();
    }

    loadGridData(): void {
        if (this.domain.originalLogEventGridData && this.domain.originalLogEventGridData.length == 0) {
            this.domain.originalLogEventGridData = [];
        }
        this.gridInfo.gridConfig = this.getListGridConfigs();
    }

    loadLogEvents () {
        let promise : void | any = Promise.resolve([]);
        if (this.domain.currentSelectedRecord) {
            let params : LogEventListRequestDTO = {
                "partNumber":    this.domain.currentSelectedRecord.partNumber,
                "serialNumber":  this.domain.currentSelectedRecord.serialNumber,
                "workOrder":     this.domain.queryData.workOrder,
                "eventType":     this.domain.queryData.eventType,
                "segment":       this.domain.queryData.segment,
                "segmentResult": this.domain.queryData.segmentResult,
                "rStatus":       'A',
                "businessUnit":  this.domain.currentSelectedRecord.businessUnit
            };
            promise = firstValueFrom(this.logEventsLogEventService.getLogEventList(params)).then(data => {
                if (data.message) {
                    this.showWarningMessage(data.message);
                } else {
                    this.domain.originalLogEventGridData = data.logEventList;
                    this.populateGridWithCustomDataSegments(data.logEventWithSegmentsList, data.gUiElementsList);
                    //this.dataGrid.getGridInstance().refresh();
                }
            });
        } else {
            this.domain.originalLogEventGridData = [];
            //this.dataGrid.getGridInstance().refresh();
        }
        promise.then(() => {
            //this.domain.currentSelectedLogEvent = null;
            //.domain.currentLogEventIndex = -1;
            //this.dataGrid.getGridInstance().refresh();
        });
    }

    populateGridWithCustomDataSegments(logEventWithSegmentsList : SnLogEventWithSegmentsDTO[], gUiElementsList : GUiElementsDTO[]) : void {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.beginUpdate();
        let gUiElementsMap = new Map();
        gUiElementsList.sort((a, b) => a.elementId - b.elementId);
        gUiElementsList.forEach(gUiElement => gUiElementsMap.set(`${gUiElement.elementId}`, gUiElement));
        this.domain.originalLogEventGridData.forEach(row => {
            let row1 = logEventWithSegmentsList.find(row1 => row.snLogEventPk == row1.logEvent.snLogEventPk);
            if (row1) {
                row1.customDataSegments.forEach(customDataSegment => {
                    this.createCustomDataSegmentEntry(customDataSegment, gUiElementsMap.get(`${customDataSegment.elementId}`)).then(data => {
                        row[`${customDataSegment.elementId}`] = data;
                    });
                });
            }
        });
        let columns = this.logEventsLogEventService.getListGridColumns(this.vari[0]);
        gUiElementsList.forEach(gUiElement => columns.push(this.createCustomDataSegmentColumn(gUiElement)));
        columns = columns.filter(column => column);
        dataGrid.option('columns', columns as Column[]); /// search datagrid column
        dataGrid.refresh();
        dataGrid.endUpdate();
    }

    createCustomDataSegmentEntry (customDataSegment, gUiElement) {
        switch (gUiElement.elementType) {
            case 'date':
            case 'datetime':
            case 'datetimewithtimestamp': {
                return Promise.resolve(customDataSegment.dateValue);
            }
            case 'input':
            case 'dropdown':
            case 'checkbox':
            case 'radiogroup': {
                return Promise.resolve(customDataSegment.textValue);
            }
            case 'number': {
                return Promise.resolve(customDataSegment.numberValue);
            }
            case 'textarea':
            case 'attachmentbarWithTextarea': {
                return this.getMemoTextByMtsn(customDataSegment.textMtsn).then(data => data.text);
            }
            default: {
                return Promise.resolve(null);
            }
        }
    }

    createCustomDataSegmentColumn (gUiElement) {
        let field = null;
        // The below is structured as it is because in the future, 'dropdown', 'checkbox', and 'radiogroup' will need
        // to set more fields than just 'dataType'. This is the way it is just for the time being.
        switch (gUiElement.elementType) {
            case 'date': {
                field = {
                    "dataType": 'date'
                };
                break;
            }
            case 'datetime':
            case 'datetimewithtimestamp': {
                field = {
                    "dataType": 'datetime'
                };
                break;
            }
            case 'input':
            case 'dropdown': // Fix later
            case 'checkbox': // Fix later
            case 'radiogroup': { // Fix later
                field = {
                    "dataType": 'string'
                };
                break;
            }
            case 'number': {
                field = {
                    "dataType": 'number'
                };
                break;
            }
            case 'textarea':
            case 'attachmentbarWithTextarea': {
                field = {
                    "dataType": 'string'
                };
                break;
            }
        }
        if (field) {
            field.alignment = 'center';
            field.dataField = `${gUiElement.elementId}`;
            field.caption = gUiElement.label;
        }
        return field;
    }

    getMemoTextByMtsn( mtsn ) {
        let params : MemoRequestDTO= {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'SN',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return firstValueFrom(this.logEventsLogEventService.getMemoText(params)).then(data => {
            if (data) {
                return data;
            }
        });
    }

    getListGridConfigs () : TipGridConfig<SnLogEventDTO>{
        let gridConfig =  GridComponent.getGridDefaultConfig(this.gridInfo.gridContainer);
        gridConfig.columns = this.logEventsLogEventService.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode":          'row',
            "allowUpdating": false,
            "allowDeleting": false,
            "allowAdding":   false
        };
        gridConfig.paging = {
            "enabled":  false,
            "pageSize": 8
        };
        gridConfig.height = 500;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            e.component.beginUpdate();
            superOnContentReady(e);
            if (this.domain.originalLogEventGridData.length > 0) {
                this.gridInfo.gridDataSource.initializeSelectionOnContentReady(e.component, {
                    forceSelection: true,
                    changeRecordSelection: this.changeSelectedRow.bind(this),
                })
                this.gridInfo.gridDataSource.applyFilterAndSortingChanges(e.component, {
                    changeRecordSelection: this.changeSelectedRow.bind(this),
                });
            }
            e.component.endUpdate();
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    this.viewEvent(e.rowIndex);
                } else {
                    this.domain.currentLogEventIndex = this.domain.currentLogEventGridResults.indexOf(e.data);
                    this.domain.currentSelectedLogEvent = this.domain.currentLogEventGridResults[this.domain.currentLogEventIndex];
                }
            }
        };

        gridConfig.stateStoring = this.gridInfo.gridHelper.initGridStateStoring(this.getLogEventsGridSetting());
        gridConfig.toolbar = this.gridInfo.gridHelper.getToolBarConfig(gridConfig.columns);
        return gridConfig;
    }

    getLogEventsGridSetting() {
        return this.logEventsGridSettings;
    }

    changeSelectedRow() : void {
        let dataGrid = this.dataGrid.getGridInstance();
        dataGrid.selectRows([this.domain.currentSelectedLogEvent], false);
        GridHelper.scrollToSelectedListRowAndPage(dataGrid, this.domain.currentLogEventIndex, this.domain.currentSelectedLogEvent);
    }

    // drilldownPlanner(index) : void {
    //     let datagrid = this.dataGrid.getGridInstance();
    //     let key = datagrid.getKeyByRowIndex(index);
    //     if (key) {
    //         datagrid.byKey(key).then(data => {
    //             this.showInfoDrilldownFrom(data.partPlanner, this.vari[0].PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
    //         });
    //     }
    // }
    //
    // showInfoDrilldownFrom(fieldData, caption, type): void {
    //     if (!isNullOrEmpty(fieldData) && type != null) {
    //         let params = {
    //             "drilldownValue": fieldData,
    //             "businessUnit": this.domain.currentSelectedRecord.businessUnit,
    //             "drilldownType": type
    //         };
    //         this.infoDrillDown.loadComponent().then(component => {
    //             component.showInfoDrilldown(caption, params);
    //         });
    //     }
    // }

    viewEvent (rowIndex) : void {
        let dataGrid = this.dataGrid.getGridInstance();
        let key = dataGrid.getKeyByRowIndex(rowIndex);
        if (key) {
            dataGrid.byKey(key).then(data => {
                this.domain.dispatchEvent('OPEN_VIEW_EVENT', data);
            });
        }
    }

    allowPrevLogEvent () : boolean {
        return ( this.domain.currentLogEventGridResults && this.domain.currentLogEventIndex > 0 ) ? true : false;
    }

    allowNextLogEvent () : boolean {
        return ( this.domain.currentLogEventGridResults && this.domain.currentLogEventIndex < ( this.domain.currentLogEventGridResults.length - 1 ) ) ? true : false;
    }

    prevLogEvent() : void {
        if (this.domain.currentLogEventGridResults && this.domain.currentLogEventGridResults.length > 1 && this.domain.currentLogEventIndex > 0) {
            this.domain.currentLogEventIndex--;
            this.setLogEvent(this.domain.currentLogEventGridResults[this.domain.currentLogEventIndex]);
        }
    }

    nextLogEvent() : void {
        if (this.domain.currentLogEventGridResults && this.domain.currentLogEventGridResults.length > 1 && this.domain.currentLogEventIndex < this.domain.currentLogEventGridResults.length - 1) {
            this.domain.currentLogEventIndex++;
            this.setLogEvent(this.domain.currentLogEventGridResults[this.domain.currentLogEventIndex]);
        }
    }

    firstLogEvent() : void {
        if (this.domain.currentLogEventGridResults && this.domain.currentLogEventGridResults.length > 1) {
            this.domain.currentLogEventIndex = 0;
            this.setLogEvent(this.domain.currentLogEventGridResults[this.domain.currentLogEventIndex]);
        }
    }

    lastLogEvent() : void {
        if (this.domain.currentLogEventGridResults && this.domain.currentLogEventGridResults.length > 1) {
            this.domain.currentLogEventIndex = this.domain.currentLogEventGridResults.length - 1;
            this.setLogEvent(this.domain.currentLogEventGridResults[this.domain.currentLogEventIndex]);
        }
    }

    setLogEvent(logEvent) : void {
        this.domain.currentSelectedLogEvent = logEvent;
        this.dataGrid.getGridInstance().selectRows([ logEvent ], false);
    }
}

