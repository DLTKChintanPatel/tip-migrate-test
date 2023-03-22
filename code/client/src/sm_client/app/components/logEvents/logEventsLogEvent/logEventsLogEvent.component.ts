// LINT_TAG EA75868389FA80B24B22E703418A99F7DA48BAEBEBFB60232D19835CD5DF1659
'use strict';
import { Component, OnInit, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import DevExpress from 'devextreme';
import $log from 'hlog';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController from '../../baseComponent.controller';
import { CodeMaintenanceGridInfo } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
import GridController, { getGridInstance, gridDoubleClick, initGridStateStoring, getToolBarConfig } from '../../grid/grid.controller';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';
import { LogEventsDomain, LogEventsDomainEventTypes } from '../logEvents.domain';
import { LogEventsLogEventService } from './logEventsLogEvent.service';

@Component({
	selector: 'log-events-log-event',
	templateUrl: './logEventsLogEvent.html'
  })

export class LogEventsLogEvent extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit  {
    
    logEventsLogEventService : LogEventsLogEventService;
    domain : LogEventsDomain;
    dataService : DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<TempEmptyModel> = {};
    
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    constructor(
        logEventsLogEventService : LogEventsLogEventService,
        dataService : DataService,
        logEventsDomain : LogEventsDomain,
        uiRouter : UIRouter, tipSharedService: TipSharedService

    ){
        super("listEventsList", dataService, uiRouter,logEventsDomain,tipSharedService )
        
        this.logEventsLogEventService = logEventsLogEventService;
        this.domain = logEventsDomain;
        this.dataService = dataService;
        this.vari = this.dataService.languageObject;
        
        this.gridInfo.gridContainer = GRID_CONTAINERS_GENERIC_NAMES.LOG_EVENTS_GRID_CONTAINER;
        this.gridInfo.gridGenericName = GRID_CONTAINERS_GENERIC_NAMES.LOG_EVENTS_GRID_GENERIC_NAME;

    }

    ngOnInit(): void {
        super.onInit();
    }
    
    ngAfterViewInit() {
        this.gridInfo = GenericCodeMaintenanceUtils.prepareDefaultCodeMaintenanceGrid<TempEmptyModel, LogEventsDomainEventTypes>(this.gridInfo, this.dataService, this.domain,
            this.codeMaintenanceListComponent.changeSelectedRow.bind(this.codeMaintenanceListComponent), 
            this.getListGridColumns(this.vari[0]), 
            this.codeMaintenanceListComponent.navToTab.bind(this.codeMaintenanceListComponent));
    }

    ngOnDestroy(): void {
        super.onDestroy();
    }

    /*

    constructor(logEventsLogEventService, dataService, $state, logeventsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile, eventsdomain) {
        super(logEventsLogEventService, dataService, $state, logeventsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile, eventsdomain);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.logEventsLogEventService = logEventsLogEventService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = logeventsdomain;
        controller = this;

        this.isFilteredOrSorted = false;

        this.gridListContainer = this.enums.LOG_EVENTS_LOG_EVENT_LIST_GRID_CONTAINER;
        this.genericName = this.enums.LOG_EVENTS_LOG_EVENT_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        $scope.$on( 'RECORD_CHANGED', (event, arg) => {
            if (arg) {
                this.domain.currentSelectedRecord = arg;
            }
            this.loadLogEvents();
        } );
        $scope.$on( 'DELETE_DATA', (event, arg) => {
            this.loadLogEvents();
        } );
        $scope.$on('RELOAD_EVENT_HISTORY', (event, arg) => {
            this.loadLogEvents();
        });

        this.domain.originalLogEventGridData = [];
        this.updateMapSource();

        this.timeout(() => {
            this.loadLogEvents ();
        }, 0);
    }

    */

    loadLogEvents () {
        let promise = this.$q.resolve([]);
        if (this.domain.currentSelectedRecord) {
            let params = {
                "partNumber":    this.domain.currentSelectedRecord.partNumber,
                "serialNumber":  this.domain.currentSelectedRecord.serialNumber,
                "workOrder":     this.scope.inTraceableConfiguration ? null : this.domain.queryData.workOrder,
                "eventType":     this.scope.inTraceableConfiguration ? null : this.domain.queryData.eventType,
                "segment":       this.scope.inTraceableConfiguration ? null : this.domain.queryData.segment,
                "segmentResult": this.scope.inTraceableConfiguration ? null : this.domain.queryData.segmentResult,
                "rStatus":       'A',
                "businessUnit":  this.domain.currentSelectedRecord.businessUnit
            };
            promise = this.dataService.getLogEventList(params).then(result => result.data).then(data => {
                if (data.message) {
                    this.messageDialogBoxService.show(this.getVariMessage(data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
                } else {
                    this.domain.originalLogEventGridData = data.logEventList;
                    this.populateGridWithCustomDataSegments(data.logEventWithSegmentsList, data.gUiElementsList);
                    this.updateMapSource();
                }
            });
        } else {
            this.domain.originalLogEventGridData = [];
            this.updateMapSource();
        }
        promise.then(() => {
            this.domain.currentSelectedLogEvent = null;
            this.domain.currentLogEventIndex = null;
            getGridInstance(this.gridListContainer).refresh();
        });
    }

    updateMapSource () {
        this.domain.logEventMapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalLogEventGridData.slice(),
            "paginate": false
        });
    }

    populateGridWithCustomDataSegments(logEventWithSegmentsList, gUiElementsList) {
        let dataGrid = getGridInstance(this.gridListContainer);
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
        let columns = this.getListGridColumns(this.vari[0]);
        gUiElementsList.forEach(gUiElement => columns.push(this.createCustomDataSegmentColumn(gUiElement)));
        columns = columns.filter(column => column);
        dataGrid.option('columns', columns);
        dataGrid.refresh();
        dataGrid.endUpdate();
    }

    createCustomDataSegmentEntry (customDataSegment, gUiElement) {
        switch (gUiElement.elementType) {
            case 'date':
            case 'datetime':
            case 'datetimewithtimestamp': {
                return this.$q.resolve(customDataSegment.dateValue);
            }
            case 'input':
            case 'dropdown':
            case 'checkbox':
            case 'radiogroup': {
                return this.$q.resolve(customDataSegment.textValue);
            }
            case 'number': {
                return this.$q.resolve(customDataSegment.numberValue);
            }
            case 'textarea':
            case 'attachmentbarWithTextarea': {
                return this.getMemoTextByMtsn(customDataSegment.textMtsn).then(data => data.text);
            }
            default: {
                return this.$q.resolve(null);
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
        let params = {
            "businessUnit": this.userData.businessUnit,
            "moduleType":   'SN',
            "rStatus":      'A',
            "mtsn":         mtsn
        };
        return this.dataService.getMemoText(params).then(data => {
            if (data.data) {
                return data.data;
            }
        });
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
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
        gridConfig.bindingOptions = {
            'dataSource': 'vm.results'
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = (e) => {
            superOnContentReady(e);
            if (self.domain.originalLogEventGridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;

                if (!self.domain.currentLogEventIndex || self.domain.currentLogEventIndex < 0) {
                    e.component.selectRowsByIndexes([ 0 ]);
                    self.domain.currentLogEventIndex = 0;
                    self.domain.currentSelectedLogEvent = e.component.getSelectedRowsData()[0];
                } else {
                    e.component.selectRows([ self.domain.currentSelectedLogEvent ], false);
                }

                self.domain.logEventMapSource.filter(filter ? filter : null);
                self.domain.logEventMapSource.sort(sortOptions ? sortOptions : null);
                self.domain.currentLogEventGridResults = self.domain.logEventMapSource.store()._array.slice();

                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
                    self.domain.logEventMapSource.load().done(items => {
                        self.domain.currentLogEventGridResults = items;
                        let oldCurrentRecordIndex = self.domain.currentLogEventIndex;
                        let oldCurrentSelectedRecord = self.domain.currentSelectedLogEvent;
                        self.domain.currentLogEventIndex = self.domain.currentLogEventGridResults.indexOf(self.domain.currentSelectedLogEvent);
                        if (self.domain.currentLogEventIndex < 0) {
                            self.domain.currentLogEventIndex = 0;
                            self.domain.currentSelectedLogEvent = null;
                        } else {
                            self.domain.currentSelectedLogEvent = self.domain.currentLogEventGridResults[self.domain.currentLogEventIndex];
                            if (self.domain.currentLogEventIndex != oldCurrentRecordIndex
                                    || self.domain.currentSelectedLogEvent != oldCurrentSelectedRecord) {
                                self.changeSelectedRow();
                            }
                        }
                    });
                }
            }
        };
        gridConfig.onRowClick = (e) => {
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.viewEvent(e.rowIndex);
                } else {
                    self.domain.currentLogEventIndex = self.domain.currentLogEventGridResults.indexOf(e.data);
                    self.domain.currentSelectedLogEvent = self.domain.currentLogEventGridResults[self.domain.currentLogEventIndex];
                }
            }
        };
        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = (e) => {
            superOnRowScroll(e);
        };

        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.genericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.genericName, self.gridConfigList, self.vari[0], false);
        };
        return gridConfig;
    }

    changeSelectedRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows([ this.domain.currentSelectedLogEvent ]);
        this.scrollToSelectedListRow(dataGrid, this.domain.currentLogEventIndex);
    }

    scrollToSelectedListRow ( dataGrid, rowIndex ) {
        if ( rowIndex >= 0 ) {
            let pgSize = dataGrid.pageSize();
            let pageIndex = Math.floor( rowIndex / pgSize );
            if ( pageIndex !== dataGrid.pageIndex() ) {
                dataGrid.pageIndex( pageIndex );
            }
        }
    }

    drilldownPlanner(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.partPlanner, this.vari[0].PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
            });
        }
    }

    viewEvent (rowIndex) {
        let dataGrid = getGridInstance(this.gridListContainer);
        let key = dataGrid.getKeyByRowIndex(rowIndex);
        if (key) {
            dataGrid.byKey(key).then(data => {
                this.scope.$emit('OPEN_VIEW_EVENT', data);
            });
        }
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment":    'center',
                "dataField":    'unused',
                "dataType":     'string',
                "caption":      lang["VIEW_EVENT"],
                "cellTemplate": (container, options) => {
                    container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.viewEvent(${options.rowIndex})"></i>`)(this.scope));
                }
            },
            {
                "alignment": 'center',
                "dataField": 'eventDate',
                "dataType":  'date',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang["EVENT_DATE"]
            },
            {
                "alignment": 'center',
                "dataField": 'eventType',
                "dataType":  'string',
                "caption":   lang["EVENT_TYPE"]
            },
            {
                "alignment": 'center',
                "dataField": 'eventDescription',
                "dataType":  'string',
                "caption":   lang["EVENT_TYPE_DESCRIPTION"]
            },
            {
                "alignment":          'center',
                "dataField":          'cascadeEvent',
                "dataType":           'boolean',
                "caption":            lang["CASCADE_EVENT"],
                "calculateCellValue": (data) => {
                    return (data.cascadeEvent == 'T' || data.cascadeEvent == true) ? true : false;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'incrIntervalItems',
                "dataType":           'boolean',
                "caption":            lang["INCREMENT_INTERVAL_ITEMS"],
                "calculateCellValue": (data) => {
                    return (data.incrIntervalItems == 'T' || data.incrIntervalItems == true) ? true : false;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'incrIntItemHours',
                "dataType":           'boolean',
                "caption":            lang["INCREMENT_INTERVAL_ITEMS_HOURS"],
                "calculateCellValue": (data) => {
                    return (data.incrIntItemHours == 'T' || data.incrIntItemHours == true) ? true : false;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'incrIntItemUse',
                "dataType":           'boolean',
                "caption":            lang["INCREMENT_INTERVAL_ITEMS_USE"],
                "calculateCellValue": (data) => {
                    return (data.incrIntItemUse == 'T' || data.incrIntItemUse == true) ? true : false;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'resetIntItemHours',
                "dataType":           'boolean',
                "caption":            lang["RESET_INTERVAL_ITEM_HOURS"],
                "calculateCellValue": (data) => {
                    return (data.resetIntItemHours == 'T' || data.resetIntItemHours == true) ? true : false;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'resetIntItemUse',
                "dataType":           'boolean',
                "caption":            lang["RESET_INTERVAL_ITEM_USE"],
                "calculateCellValue": (data) => {
                    return (data.resetIntItemUse == 'T' || data.resetIntItemUse == true) ? true : false;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'incrUseSegAdvInterval',
                "dataType":           'boolean',
                "caption":            lang["ADVANCE_USE_SEGMENT_INTERVAL"],
                "calculateCellValue": (data) => {
                    return (data.incrUseSegAdvInterval == 'T' || data.incrUseSegAdvInterval == true) ? true : false;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'incrHoursSegAdvInterval',
                "dataType":           'boolean',
                "caption":            lang["ADVANCE_HOURS_SEGMENT_INTERVAL"],
                "calculateCellValue": (data) => {
                    return (data.incrHoursSegAdvInterval == 'T' || data.incrHoursSegAdvInterval == true) ? true : false;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'incrUseSegResetInterval',
                "dataType":           'boolean',
                "caption":            lang["RESET_USE_SEGMENT_INTERVAL"],
                "calculateCellValue": (data) => {
                    return (data.incrUseSegResetInterval == 'T' || data.incrUseSegResetInterval == true) ? true : false;
                }
            },
            {
                "alignment":          'center',
                "dataField":          'incrHoursSegResetInterval',
                "dataType":           'boolean',
                "caption":            lang["RESET_HOURS_SEGMENT_INTERVAL"],
                "calculateCellValue": (data) => {
                    return (data.incrHoursSegResetInterval == 'T' || data.incrHoursSegResetInterval == true) ? true : false;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'intervalItemHours',
                "dataType":  'number',
                "caption":   lang["EVENT_INTERVAL_HOURS"]
            },
            {
                "alignment": 'center',
                "dataField": 'currentIntervalHours',
                "dataType":  'number',
                "caption":   lang["CURRENT_INTERVAL_HOURS"]
            },
            {
                "alignment": 'center',
                "dataField": 'totalIntervalHours',
                "dataType":  'number',
                "caption":   lang["TOTAL_INTERVAL_HOURS"]
            },
            {
                "alignment": 'center',
                "dataField": 'currentIntervalUse',
                "dataType":  'number',
                "caption":   lang["CURRENT_INTERVAL_USE"]
            },
            {
                "alignment": 'center',
                "dataField": 'totalIntervalUse',
                "dataType":  'number',
                "caption":   lang["TOTAL_INTERVAL_USE"]
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["REVISED_BY"]
            },
        ];
        return columns;
    }

    allowPrevLogEvent () {
        return ( this.domain.currentLogEventGridResults && this.domain.currentLogEventIndex > 0 ) ? true : false;
    }

    allowNextLogEvent () {
        return ( this.domain.currentLogEventGridResults && this.domain.currentLogEventIndex < ( this.domain.currentLogEventGridResults.length - 1 ) ) ? true : false;
    }

    prevLogEvent() {
        if (this.domain.currentLogEventGridResults && this.domain.currentLogEventGridResults.length > 1 && this.domain.currentLogEventIndex > 0) {
            this.domain.currentLogEventIndex--;
            this.setLogEvent(this.domain.currentLogEventGridResults[this.domain.currentLogEventIndex]);
        }
    }

    nextLogEvent() {
        if (this.domain.currentLogEventGridResults && this.domain.currentLogEventGridResults.length > 1 && this.domain.currentLogEventIndex < this.domain.currentLogEventGridResults.length - 1) {
            this.domain.currentLogEventIndex++;
            this.setLogEvent(this.domain.currentLogEventGridResults[this.domain.currentLogEventIndex]);
        }
    }

    firstLogEvent() {
        if (this.domain.currentLogEventGridResults && this.domain.currentLogEventGridResults.length > 1) {
            this.domain.currentLogEventIndex = 0;
            this.setLogEvent(this.domain.currentLogEventGridResults[this.domain.currentLogEventIndex]);
        }
    }

    lastLogEvent() {
        if (this.domain.currentLogEventGridResults && this.domain.currentLogEventGridResults.length > 1) {
            this.domain.currentLogEventIndex = this.domain.currentLogEventGridResults.length - 1;
            this.setLogEvent(this.domain.currentLogEventGridResults[this.domain.currentLogEventIndex]);
        }
    }

    setLogEvent(logEvent) {
        this.domain.currentSelectedLogEvent = logEvent;
        getGridInstance(this.gridListContainer).selectRows([ logEvent ], false);
    }
}

