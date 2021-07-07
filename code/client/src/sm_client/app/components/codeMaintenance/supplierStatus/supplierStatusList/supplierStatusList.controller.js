// LINT_TAG 419F91DA2F57F8668BAF678F850D5A73978B287F1C1128AC3D3BA9CA95690775
'use strict';
import $log from 'hlog';
import SupplierStatusController from '../supplierStatus.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, getAllSortOptions, activatePivotGrid, updatePivotGridConfig, gridDoubleClick } from './../../../grid/grid.controller';

class SupplierStatusListController extends SupplierStatusController {
    constructor(supplierStatusListService, dataService, $state, supplierstatusdomain, $stateParams, $q, $scope, $location, $timeout, supplierstatusservice) {
        super(supplierStatusListService, dataService, $state, supplierstatusdomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.supplierStatusListService = supplierStatusListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.supplierStatusService = supplierstatusservice;
        this.domain = supplierstatusdomain;

        this.gridListGenericName = this.enums.SUPPLIER_STATUS_LIST_GENERIC_NAME;
        this.gridListContainer = this.enums.SUPPLIER_STATUS_LIST_GRID_CONTAINER;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.activate();
        $scope.$on( 'RECORD_CHANGED', function ( event, arg ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( event, arg ) {
            self.createMapSource();
            self.updateGridRow();
        } );
    }

    activate() {
        this.firstLoad = true;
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
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'statusCode',
                "caption":      lang.MRP_STATUS,
                "cellTemplate": function (container, options) {
                    container.addClass('tip-blue-background');
                    container[0].innerText = options.data.statusCode ? options.data.statusCode : '';
                }
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'supplierStatus',
                "caption":      lang.STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'statusDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToSupplier',
                "caption":            lang.APPLIES_TO_SUPPLIER,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToSupplier == 'T' || data.appliesToSupplier == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToPart',
                "caption":            lang.APPLIES_TO_PART,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToPart == 'T' || data.appliesToPart == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "alignment":          'center',
                "dataField":          'appliesToCommodity',
                "caption":            lang.APPLIES_TO_COMMODITY,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.appliesToCommodity == 'T' || data.appliesToCommodity == true) ? true : false;
                    return cellvalue;
                },
                "setCellValue": function (rowData, value) {
                    var newValue = (value == true ? 'T' : 'F') ;
                    this.defaultSetCellValue(rowData, newValue);
                }
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'revisedBy',
                "caption":      lang.REVISED_BY,
                // "cellTemplate": (container, options) => {
                //     if (options.data.revisedBy) {
                //         container.append(`${options.data.revisedBy} `);
                //         container.append($compile(`<i class="glyphicon glyphicon-info-sign show-pointer" ng-click="vm.drilldownRevisedBy(${options.rowIndex})"></i>`)($scope));
                //     }
                // }
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'dateRevised',
                "dataType":     'date',
                "caption":      lang.DATE_REVISED
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'businessUnit',
                "caption":      lang.BUSINESS_UNIT
            },
            {
                "allowEditing": false,
                "alignment":    'center',
                "dataField":    'pnAslStatus',
                "caption":      lang.PN_ASL_STATUS
            }
        ];

        // if (isPnlAslStatusVisible) {
        //     columns.push({
        //         "allowEditing": true,
        //         "alignment":    'center',
        //         "dataField":    'pnAslStatus',
        //         "caption":      lang.PN_ASL_STATUS,
        //         "lookup":       {
        //             "dataSource": function(options) {
        //                 return {
        //                     "store": [ " ", "Y", "N", "P" ]
        //                 };
        //             },
        //         }
        //     });
        // }
        return columns;
    }
}

export default SupplierStatusListController;
