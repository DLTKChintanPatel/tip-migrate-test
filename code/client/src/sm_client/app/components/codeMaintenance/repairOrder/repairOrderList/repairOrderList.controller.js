// LINT_TAG 3C82A09D6C89FFE63AACE25001E8CC40E2CC316AF0B7A7EDBA46BA4DF94C02E4
'use strict';
import $log from 'hlog';
import RepairOrderController from '../repairOrder.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, getAllSortOptions, gridDoubleClick } from './../../../grid/grid.controller';

class RepairOrderListController extends RepairOrderController {
    constructor(repairOrderListService, dataService, $state, repairorderdomain, $stateParams, $q, $scope, $location, $timeout, repairorderservice, messageDialogBoxService) {
        super('RepairOrderListController', repairOrderListService, dataService, $state, repairorderdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.repairOrderListService = repairOrderListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.repairOrderService = repairorderservice;
        this.domain = repairorderdomain;
        this.gridListContainer = this.enums.REPAIR_ORDER_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.REPAIR_ORDER_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);
        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.createMapSource();
            self.updateGridRow();
        } );

        this.activate();
    }

    activate() {
        this.firstLoad = true;
        if (!this.domain.originalGridData) {
            this.domain.originalGridData = [];
        }
        this.createMapSource();
    }

    createMapSource() {
        this.domain.mapSource = new DevExpress.data.DataSource({
            "store":    this.domain.originalGridData.slice(),
            "paginate": false
        });
        this.domain.mapSourceGridData = this.domain.mapSource.store()._array.slice();
        this.sortOptions = null;
        this.filter = null;
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.gridListContainer );
        dataGrid.selectRows(this.domain.currentSelectedRecord, false).then(() => {
            this.scrollToSelectedListRow(dataGrid, this.domain.currentRecordIndex);
        });
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.paging = {
            "pageSize": 8
        };
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            e.component.beginUpdate();
            superOnContentReady(e);
            if (self.domain.originalGridData.length > 0) {
                if (self.firstLoad) {
                    self.firstLoad = false;
                    self.domain.gridSettings.selectedRowKeys = [];
                    e.component.state(self.domain.gridSettings);
                    let selectedKeys = e.component.getSelectedRowKeys();
                    if (selectedKeys.length == 0 && self.domain.currentSelectedRecord == null) {
                        self.domain.currentSelectedRecord = self.domain.mapSourceGridData[0];
                    }
                    self.domain.currentRecordIndex = self.domain.mapSourceGridData.indexOf(self.domain.currentSelectedRecord);
                    if (self.domain.currentRecordIndex >= 0) {
                        self.updateGridRow();
                    }
                }
                let newFilter = e.component.getCombinedFilter();
                let newSortOptions = getAllSortOptions(e.component);
                let isFilterOrSortChanged = self.isNewFilterOrSortApplied(self.filter, newFilter, self.sortOptions, newSortOptions);
                if (isFilterOrSortChanged) {
                    self.filter = newFilter;
                    self.sortOptions = newSortOptions;
                    self.domain.mapSource.filter(self.filter ? self.filter : null);
                    self.domain.mapSource.sort(self.sortOptions ? self.sortOptions : null);
                    self.domain.mapSourceGridData = self.domain.mapSource.store()._array.slice();
                    if (self.filter || self.sortOptions) {
                        self.domain.mapSource.load().done((items) => {
                            $log.info('My filtered datasource', items);
                            self.domain.mapSourceGridData = items;
                            self.setRecordAfterSortOrFilterChanged();
                        });
                    } else {
                        self.setRecordAfterSortOrFilterChanged();
                    }
                }
            }
            self.domain.gridSettings = e.component.state();
            e.component.endUpdate();
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            if (e.selectedRowsData.length > 0) {
                self.domain.currentSelectedRecord = e.selectedRowsData[0];
                self.domain.currentRecordIndex = self.domain.mapSourceGridData.indexOf(e.selectedRowsData[0]);
            } else {
                self.clearGridSelection();
            }
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    self.domain.currentSelectedRecord = e.data;
                    self.domain.currentRecordIndex = self.domain.mapSourceGridData.indexOf(e.data);
                }
            }
        };
        gridConfig.stateStoring = initGridStateStoring(self, self.gridListContainer, self.gridListGenericName);
        gridConfig.onToolbarPreparing = (e) => {
            getToolBarConfig(e, self, self.gridListContainer, self.gridListGenericName, self.gridConfigList, self.vari[0]);
        };
        return gridConfig;
    }

    clearGridSelection() {
        this.domain.currentRecordIndex = -1;
        this.domain.currentSelectedRecord = null;
        let dataGrid = getGridInstance(this.gridListContainer);
        if (dataGrid) {
            let selectedKeys = dataGrid.getSelectedRowKeys();
            dataGrid.deselectRows(selectedKeys);
        }
    }

    setRecordAfterSortOrFilterChanged() {
        this.domain.currentRecordIndex = this.domain.mapSourceGridData.indexOf(this.domain.currentSelectedRecord);
        if (this.domain.currentRecordIndex == -1) {
            if (this.domain.mapSourceGridData.length > 0) {
                this.domain.currentRecordIndex = 0;
                this.domain.currentSelectedRecord = this.domain.mapSourceGridData[0];
            } else {
                this.clearGridSelection();
            }
        }
        this.updateGridRow();
    }

    getListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'repairNumber',
                "caption":   lang.REPAIR_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'serialNumber',
                "caption":   lang.SERIAL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'problemDescription',
                "caption":   lang.PROBLEM_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'customerNumber',
                "caption":   lang.CUSTOMER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'serviceRequestNumber',
                "caption":   lang.SERVICE_REQUEST_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'requestType',
                "caption":   lang.REQUEST_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'dateCreated',
                "dataType":  'date',
                "caption":   lang.DATE_CREATED
            },
            {
                "alignment": 'center',
                "dataField": 'dateClosed',
                "dataType":  'date',
                "caption":   lang.DATE_CLOSED
            },
            {
                "alignment": 'center',
                "dataField": 'resolveByDate',
                "caption":   lang.RESOLVED_BY_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'promiseDate',
                "caption":   lang.PROMISE_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'unitOfMeasure',
                "caption":   lang.UNIT_OF_MEASURE
            },
            {
                "alignment": 'center',
                "dataField": 'quantity',
                "caption":   lang.QUANITY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyReceived',
                "caption":   lang.QUANTITY_RECEIVED
            },
            {
                "alignment": 'center',
                "dataField": 'qtyShipped',
                "caption":   lang.QUANTITY_SHIPPED
            },
            {
                "alignment": 'center',
                "dataField": 'qtyInWip',
                "caption":   lang.QUANTITY_IN_WIP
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
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
        ];
        return columns;
    }
}

export default RepairOrderListController;
