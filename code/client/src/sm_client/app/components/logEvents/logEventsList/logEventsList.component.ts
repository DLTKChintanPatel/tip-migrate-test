// LINT_TAG 914BF7B959D5DC06AFD6B1D6EFCE57E1754B669D1709B98C27DB3C209F83967C
'use strict';
import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { UIRouter } from '@uirouter/core';
import $log from 'hlog';
import DataService from 'src/sm_client/app/common/dataservice/dataService';
import { TempEmptyModel } from 'src/sm_client/app/common/dataservice/domain/tempEmptyModel.model';
import { TipSharedService } from 'src/sm_client/app/sharedTools/tipSharedService.service';
import BaseComponentController from '../../baseComponent.controller';
import dataSegment from '../../codeMaintenance/dataSegment/dataSegment';
import { CodeMaintenanceGridInfo } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.types';
import { GenericCodeMaintenanceUtils } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenance.utils';
import { GenericCodeMaintenanceListComponent } from '../../codeMaintenance/genericCodeMaintenance/genericCodeMaintenanceList/genericCodeMaintenanceList.component';
import { GRID_CONTAINERS_GENERIC_NAMES } from '../../common/enums-angular';
import { TipInfoDrilldownComponent } from '../../common/tipInfoDrilldown/tipInfoDrilldown.component';
import GridController, { gridDoubleClick, initGridStateStoring, getToolBarConfig, getGridInstance } from '../../grid/grid.controller';
import { TipGridColumn } from '../../tipBasicComponents/grid/grid.types';
import { LogEventsDomain, LogEventsDomainEventTypes } from '../logEvents.domain';
import { LogEventsListService } from './logEventsList.service';

@Component({
	selector: 'log-events-list',
	templateUrl: './logEventsList.html'
  })


export class LogEventsList extends BaseComponentController implements OnInit, OnDestroy, AfterViewInit  {
    
    logEventsListService : LogEventsListService;
    domain : LogEventsDomain;
    dataService : DataService;
    vari: any[];
    gridInfo: CodeMaintenanceGridInfo<TempEmptyModel> = {};
    
    @ViewChild(GenericCodeMaintenanceListComponent) codeMaintenanceListComponent: GenericCodeMaintenanceListComponent;

    @ViewChild(TipInfoDrilldownComponent) set infoDrillDownInit(element: TipInfoDrilldownComponent) {
        this.domain.infoDrillDown.componentSetter(element);
    }

    constructor(
        logEventsListService : LogEventsListService,
        dataService : DataService,
        logEventsDomain : LogEventsDomain,
        uiRouter : UIRouter, tipSharedService: TipSharedService

    ){
        super("listEventsList", dataService, uiRouter,logEventsDomain,tipSharedService )
        
        this.logEventsListService = logEventsListService;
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
    constructor(logEventsListService, dataService, $state, logeventsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile, eventsdomain) {
        super(logEventsListService, dataService, $state, logeventsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile, eventsdomain);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.logEventsListService = logEventsListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = logeventsdomain;

        this.isFilteredOrSorted = false;

        this.gridListContainer = this.enums.LOG_EVENTS_LIST_GRID_CONTAINER;
        this.genericName = this.enums.LOG_EVENTS_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.changeSelectedRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.changeSelectedRow();
        } );
    }
    */

    /*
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
            if (self.domain.originalGridData.length > 0) {
                let filter = e.component.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = e.component.getDataSource() ? e.component.getDataSource().sort() : null;

                if (!self.domain.currentRecordIndex || self.domain.currentRecordIndex < 0) {
                    e.component.selectRowsByIndexes([ 0 ]);
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = e.component.getSelectedRowsData()[0];
                    self.scope.$emit('UPDATE_HEADER');
                } else {
                    e.component.selectRows([ self.domain.currentSelectedRecord ], false);
                }

                self.domain.mapSource.filter(filter ? filter : null);
                self.domain.mapSource.sort(sortOptions ? sortOptions : null);
                self.domain.currentGridResults = self.domain.mapSource.store()._array.slice();

                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
                    self.domain.mapSource.load().done(items => {
                        self.domain.currentGridResults = items;
                        let oldCurrentRecordIndex = self.domain.currentRecordIndex;
                        let oldCurrentSelectedRecord = self.domain.currentSelectedRecord;
                        self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(self.domain.currentSelectedRecord);
                        if (self.domain.currentRecordIndex < 0) {
                            self.domain.currentRecordIndex = 0;
                            self.domain.currentSelectedRecord = null;
                        } else {
                            self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentRecordIndex];
                            if (self.domain.currentRecordIndex != oldCurrentRecordIndex
                                    || self.domain.currentSelectedRecord != oldCurrentSelectedRecord) {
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
                    self.navToFormViewTab(e);
                } else {
                    self.domain.currentRecordIndex = self.domain.currentGridResults.indexOf(e.data);
                    self.domain.currentSelectedRecord = self.domain.currentGridResults[self.domain.currentRecordIndex];
                    self.scope.$emit('UPDATE_HEADER');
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
        dataGrid.selectRows([ this.domain.currentSelectedRecord ]);
        this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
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

    */

    drilldownPlanner(partPlanner) {
        this.domain.findFormLoaded.infoDrillDown = true;
        setTimeout(() => { //Timeout will push the execution until find form is loaded in DOM
            this.viewInfoDrilldown(partPlanner, this.vari[0].PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
        }, 100);
    }

    getListGridColumns(lang: Map<string, string>) {
        let columns : Array<TipGridColumn> = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "dataType":  'string',
                "caption":   lang["PART_NUMBER"]
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "dataType":  'string',
                "caption":   lang["DESCRIPTION"]
            },
            {
                "alignment":          'center',
                "dataField":          'traceBySerialNumber',
                "dataType":           'boolean',
                "caption":            lang["TRACE_BY_SERIAL_NUMBER"],
                "calculateCellValue": (data) => {
                    return (data.traceBySerialNumber == 'T' || data.traceBySerialNumber == true) ? true : false;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "dataType":  'string',
                "caption":   lang["SERIAL_NUMBER"]
            },
            {
                "alignment":    'center',
                "dataField":    'partPlanner',
                "dataType":     'string',
                "caption":      lang["PLANNER"],
                "cellTemplate": (container, options) => {
                    if (options.data.partPlanner) {
                        container.append(`${options.data.partPlanner} `);
                         container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign" (click)="drilldownPlanner('${options.data.partPlanner}')"></i>`)(this.scope));
                        // todo: check $compile 
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "dataType":  'string',
                "caption":   lang["COMMODITY_CODE"]
            },
            {
                "alignment": 'center',
                "dataField": 'prodGroup',
                "dataType":  'string',
                "caption":   lang["PRODUCT_GROUP"]
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang["REVISED_BY"]
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateModified',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang["DATE_REVISED"]
            }
        ];
        return columns;
    }

    /*
    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "dataType":  'string',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partDesc',
                "dataType":  'string',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":          'center',
                "dataField":          'traceBySerialNumber',
                "dataType":           'boolean',
                "caption":            lang.TRACE_BY_SERIAL_NUMBER,
                "calculateCellValue": (data) => {
                    return (data.traceBySerialNumber == 'T' || data.traceBySerialNumber == true) ? true : false;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "dataType":  'string',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment":    'center',
                "dataField":    'partPlanner',
                "dataType":     'string',
                "caption":      lang.PLANNER,
                "cellTemplate": (container, options) => {
                    if (options.data.partPlanner) {
                        container.append(`${options.data.partPlanner} `);
                        container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownPlanner('${options.data.partPlanner}')"></i>`)(this.scope));
                    }
                }
            },
            {
                "alignment": 'center',
                "dataField": 'commRefNum',
                "dataType":  'string',
                "caption":   lang.COMMODITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'prodGroup',
                "dataType":  'string',
                "caption":   lang.PRODUCT_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateModified',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            }
        ];
        return columns;
    }
    */
}

