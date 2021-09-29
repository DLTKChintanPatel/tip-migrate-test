// LINT_TAG 6C87521D5A7EBC6AEF28A744878FC27F2AB4F1B11B75FBBFDF21650CA1C95D95
'use strict';
import $log from 'hlog';
import LogEventsController from '../logEvents.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../../grid/grid.controller';

class LogEventsListController extends LogEventsController {
    constructor(logEventsListService, dataService, $state, logEventsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile) {
        super(logEventsListService, dataService, $state, logEventsdomain, $stateParams, $q, $scope, $timeout, messageDialogBoxService, $compile);
        this.scope = $scope;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.logEventsListService = logEventsListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = logEventsdomain;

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

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'eventType',
                "dataType":  'string',
                "caption":   lang.EVENT_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'description',
                "dataType":  'string',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":          'center',
                "dataField":          'cascadeEvent',
                "dataType":           'boolean',
                "caption":            lang.CASCADE_EVENT,
                "calculateCellValue": (data) => {
                    return (data.cascadeEvent == 'T' || data.cascadeEvent == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'incrIntervalItems',
                "dataType":           'boolean',
                "caption":            lang.INCREMENT_INTERVAL_ITEMS,
                "calculateCellValue": (data) => {
                    return (data.incrIntervalItems == 'T' || data.incrIntervalItems == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'incrIntItemHours',
                "dataType":           'boolean',
                "caption":            `${lang.INCREMENT_INTERVAL_ITEMS} - ${lang.HOURS}`,
                "calculateCellValue": (data) => {
                    return (data.incrIntItemHours == 'T' || data.incrIntItemHours == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'incrIntItemUse',
                "dataType":           'boolean',
                "caption":            `${lang.INCREMENT_INTERVAL_ITEMS} - ${lang.USE}`,
                "calculateCellValue": (data) => {
                    return (data.incrIntItemUse == 'T' || data.incrIntItemUse == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'resetIntervalItems',
                "dataType":           'boolean',
                "caption":            lang.RESET_INTERVAL,
                "calculateCellValue": (data) => {
                    return (data.resetIntervalItems == 'T' || data.resetIntervalItems == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'resetIntItemHours',
                "dataType":           'boolean',
                "caption":            `${lang.RESET_INTERVAL} - ${lang.HOURS}`,
                "calculateCellValue": (data) => {
                    return (data.resetIntItemHours == 'T' || data.resetIntItemHours == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'resetIntItemUse',
                "dataType":           'boolean',
                "caption":            `${lang.RESET_INTERVAL} - ${lang.USE}`,
                "calculateCellValue": (data) => {
                    return (data.resetIntItemUse == 'T' || data.resetIntItemUse == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'incrUseSegAdvInterval',
                "dataType":           'boolean',
                "caption":            `${lang.INCREMENT_USE_SEGMENTS} - ${lang.ADVANCE_INTERVAL}`,
                "calculateCellValue": (data) => {
                    return (data.incrUseSegAdvInterval == 'T' || data.incrUseSegAdvInterval == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'incrUseSegResetInterval',
                "dataType":           'boolean',
                "caption":            `${lang.INCREMENT_USE_SEGMENTS} - ${lang.RESET_INTERVAL}`,
                "calculateCellValue": (data) => {
                    return (data.incrUseSegResetInterval == 'T' || data.incrUseSegResetInterval == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'incrHoursSegAdvInterval',
                "dataType":           'boolean',
                "caption":            `${lang.INCREMENT_HOURS_SEGMENTS} - ${lang.ADVANCE_INTERVAL}`,
                "calculateCellValue": (data) => {
                    return (data.incrHoursSegAdvInterval == 'T' || data.incrHoursSegAdvInterval == true) ? true : false;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'incrHoursSegResetInterval',
                "dataType":           'boolean',
                "caption":            `${lang.INCREMENT_HOURS_SEGMENTS} - ${lang.RESET_INTERVAL}`,
                "calculateCellValue": (data) => {
                    return (data.incrHoursSegResetInterval == 'T' || data.incrHoursSegResetInterval == true) ? true : false;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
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
            },
            {
                "alignment": 'center',
                "dataField": 'revision',
                "dataType":  'number',
                "caption":   lang.REVISION
            }
        ];
        return columns;
    }
}

export default LogEventsListController;
