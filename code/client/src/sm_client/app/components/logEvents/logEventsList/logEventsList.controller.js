// LINT_TAG 87BFB7AB65FCF5E0CDB65D902C935F72DCA7B0F170BECEB2565E4CF137FEEC79
'use strict';
import $log from 'hlog';
import LogEventsController from '../logEvents.controller';
import GridController from '../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../grid/grid.controller';

class LogEventsListController extends LogEventsController {
    constructor(logEventsListService, dataService, $state, logEventsDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile) {
        super(logEventsListService, dataService, $state, logEventsDomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.logEventsListService = logEventsListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = logEventsDomain;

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
        $scope.$on('RELOAD_EVENT_HISTORY', (event, arg) => {
            this.loadLogEventSummaries();
        });
    }

    loadLogEventSummaries () {
        let params = {
            "partNumber":    this.domain.queryData.partNumber,
            "serialNumber":  this.domain.queryData.serialNumber,
            "workOrder":     this.domain.queryData.workOrder,
            "eventType":     this.domain.queryData.eventType,
            "segment":       this.domain.queryData.segment,
            "segmentResult": this.domain.queryData.segmentResult,
            "rStatus":       this.domain.active == true ? "A" : "I",
            "businessUnit":  this.userData.businessUnit
        };
        return this.dataService.getLogEventSummaryList(params).then(result => result.data).then(data => {
            if (data.message) {
                this.messageDialogBoxService.show(this.getVariMessage(data.data.message), this.enums.MESSAGE_DIALOG_BOX.OK);
            } else {
                this.domain.originalGridData = data.data.logEventList;
                this.domain.currentRecordIndex = null;
                this.domain.currentSelectedRecord = null;
                this.scope.$emit('UPDATE_INTERVAL_CONTROL_GRID');
                getGridInstance(this.gridListContainer).refresh();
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

    drilldownPlanner(index) {
        let datagrid = getGridInstance(this.gridListContainer);
        let key = datagrid.getKeyByRowIndex(index);
        if (key) {
            datagrid.byKey(key).then(data => {
                this.viewInfoDrilldown(data.partPlanner, this.vari[0].PLANNER, this.enums.INFO_DRILLDOWN_TYPE.PLANNER);
            });
        }
    }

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
                        container.append(this.$compile(`<i class="glyphicon glyphicon-info-sign" ng-click="vm.drilldownPlanner(${options.rowIndex})"></i>`)(this.scope));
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
}

export default LogEventsListController;
