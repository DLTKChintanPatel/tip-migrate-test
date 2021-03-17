// LINT_TAG 24BCA1D6D208CF4D7D57C6F751145967320756403A40A4F625A68F99E2854E99
'use strict';
import $log from 'hlog';
import DispositionCodeController from '../dispositionCode.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, activatePivotGrid, updatePivotGridConfig, gridDoubleClick, getAllSortOptions } from './../../../grid/grid.controller';

class DispositionCodeListController extends DispositionCodeController {
    constructor(dispositionCodeListService, dataService, $state, dispositioncodedomain, $stateParams, $q, $scope, $location, $timeout, dispositioncodeservice) {
        super(dispositionCodeListService, dataService, $state, dispositioncodedomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.dispositionCodeListService = dispositionCodeListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.dispositionCodeService = dispositioncodeservice;
        this.domain = dispositioncodedomain;

        this.gridListContainer = this.enums.NC_DISPOSITION_CODE_GRID_CONTAINER;
        this.gridListGenericName = this.enums.NC_DISPOSITION_CODE_GRID_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.routingListGridData = [];
        this.loadData();

        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.loadData();
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.loadData();
            self.updateGridRow();
        } );

        this.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
    }

    loadData() {
        if (this.domain.originalGridData) {
            this.routingListGridData = this.domain.originalGridData;
        }
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows(this.domain.currentSelectedRecord, false );
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.scrolling = {
            "mode": 'standard'
        };

        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady(e);
            let dataGrid = getGridInstance(self.gridListContainer);
            if (self.domain.originalGridData.length > 0) {
                let filter = dataGrid.getCombinedFilter();
                $log.info('filter', filter);
                let sortOptions = getAllSortOptions(dataGrid);

                let lastSelectedRow = self.domain.currentSelectedRecord;
                let keys = dataGrid.getSelectedRowKeys();
                if ( keys.length == 0 && self.objectIsEmpty(lastSelectedRow)) {
                    e.component.selectRowsByIndexes( 0 );
                    self.dispositionRowData = e.component.getSelectedRowsData(0)[0];
                    if (self.dispositionRowData) {
                        self.domain.currentRecordIndex = 0;
                        self.domain.currentSelectedRecord = self.dispositionRowData;
                    }
                } else if (lastSelectedRow) {
                    self.updateGridRow();
                }

                self.mapSource.filter(filter ? filter : null);
                self.mapSource.sort(sortOptions ? sortOptions : null);

                self.domain.currentDispositionCodeGridResults = self.mapSource.store()._array;

                if (filter || sortOptions || self.isFilteredOrSorted) {
                    self.isFilteredOrSorted = filter || sortOptions;
                    self.mapSource.load()
                        .done(function (items) {
                            $log.info('My filtered datasource', items);
                            self.domain.currentDispositionCodeGridResults = items;
                            if (!self.domain.firstLoad) {
                                const newCurrentRecordIndex = items.indexOf(self.domain.currentSelectedRecord);
                                if (newCurrentRecordIndex === -1) {
                                    self.domain.currentRecordIndex = 0;
                                    self.setRecord(self.domain.currentDispositionCodeGridResults[self.domain.currentRecordIndex]);
                                } else {
                                    self.domain.currentRecordIndex = newCurrentRecordIndex;
                                }
                            } else {
                                self.domain.firstLoad = false;
                            }
                        });
                }
            }
        };

        let superOnRowScroll = gridConfig.onRowScroll;
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            superOnRowScroll(e);
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    self.domain.currentRecordIndex = self.domain.currentDispositionCodeGridResults.indexOf(e.data);
                    self.domain.currentSelectedRecord = e.data;
                    self.updateGridRow();
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'disCode',
                "caption":   lang.DISPOSITION_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'disLongDesc',
                "caption":   lang.DESCRIPTION,
            },
            {
                "alignment": 'center',
                "dataField": 'mrpDisCode',
                "caption":   lang.MRP_DISPOSITION_CODE,
            },
            {
                "alignment":          'center',
                "dataField":          'forceFailChain',
                "caption":            lang.FORCE_FAILURE_CHAIN,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.forceFailChain == 'T' || data.forceFailChain == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'forcePopupComplete',
                "caption":            lang.FORCE_POPUP_COMPLETE,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.forcePopupComplete == 'T' || data.forcePopupComplete == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'promptForConfigUpdate',
                "caption":            lang.PROMPT_USER_FOR_TRACEABLE_CONFIGURATION_UPDATE,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.promptForConfigUpdate == 'T' || data.promptForConfigUpdate == true) ? true : false;
                    return cellvalue;
                },
                "dataType": 'date'
            },
            {
                "alignment":          'center',
                "dataField":          'deviceHistoryCheck',
                "caption":            lang.DEVICE_HISTORY_EXCEPTION_CHECKING,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.deviceHistoryCheck == 'T' || data.deviceHistoryCheck == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'useForRework',
                "caption":            lang.USED_FOR_QUALIFYING_EXCESSIVE_REWORK,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.useForRework == 'T' || data.useForRework == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'markNoNaAppr',
                "caption":            lang.DO_NOT_ALLOW_NC_APPROVAL_TO_BE_MARKED_NA,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.markNoNaAppr == 'T' || data.markNoNaAppr == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT,
            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
                "caption":   lang.DATE_REVISED
            }
        ];
        return columns;
    }
}

export default DispositionCodeListController;
