// LINT_TAG 19642C8E03F75861F8641B29BE2A69DAA79811149443AF0EACDB7A17BF66B0F0
'use strict';
import $log from 'hlog';
import AssetStatusController from '../assetStatus.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class AssetStatusListController extends AssetStatusController {
    constructor(assetStatusListService, dataService, $state, assetstatusdomain, $stateParams, $q, $scope, $location, $timeout, assetstatusservice, messageDialogBoxService) {
        super(assetStatusListService, dataService, $state, assetstatusdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetStatusListService = assetStatusListService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetStatusService = assetstatusservice;
        this.domain = assetstatusdomain;

        this.gridListContainer = this.enums.ASSET_STATUS_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.ASSET_STATUS_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.routingListGridData = [];
        if (this.domain.originalGridData) {
            this.routingListGridData = this.domain.originalGridData;
        }

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.updateGridRow();
        } );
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
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.originalGridData.length > 0) {
                if ( keys.length == 0 && self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = (self.domain.originalGridData && self.domain.originalGridData.length > 0) ? self.domain.originalGridData[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord));
                    self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord);
                    self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (gridDoubleClick(e)) {
                self.navToFormViewTab();
            } else {
                this.domain.currentSelectedRecord = e.data;
                this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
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
                "dataField": 'gtStatusCode',
                "caption":   lang.ASSET_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'statusDesc',
                "caption":   lang.DESCRIPTION

            },
            {
                "alignment":          'center',
                "dataField":          'preventModUsage',
                "caption":            lang.USE_STANDARD_TOOL_ON_INSPECTION,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.preventModUsage == 'T' || data.preventModUsage == true) ? true : false;
                    return cellvalue;
                },

            },
            {
                "alignment":          'center',
                "dataField":          'preventTransChkOut',
                "caption":            lang.PREVENT_TRANSACTION_CHECKOUT,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.preventTransChkOut == 'T' || data.preventTransChkOut == true) ? true : false;
                    return cellvalue;
                },

            },
            {
                "alignment":          'center',
                "dataField":          'preventCalib',
                "caption":            lang.PREVENT_CALIBRATION,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.preventCalib == 'T' || data.preventCalib == true) ? true : false;
                    return cellvalue;
                },

            },
            {
                "alignment":          'center',
                "dataField":          'recalcCalDueChkOutEmp',
                "caption":            lang.OUT_BY_EMPLOYEE_TRANSACTIONS,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.recalcCalDueChkOutEmp == 'T' || data.recalcCalDueChkOutEmp == true) ? true : false;
                    return cellvalue;
                },

            },
            {
                "alignment":          'center',
                "dataField":          'recalcCalDueChkOutSup',
                "caption":            lang.OUT_TO_SUPPLIER_TRANSACTIONS,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.recalcCalDueChkOutSup == 'T' || data.recalcCalDueChkOutSup == true) ? true : false;
                    return cellvalue;
                },

            },
            {
                "alignment":          'center',
                "dataField":          'recalcCalDueTransOut',
                "caption":            lang.TRANSFER_OUT_TRANSACTION,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.recalcCalDueTransOut == 'T' || data.recalcCalDueTransOut == true) ? true : false;
                    return cellvalue;
                },

            },
            {
                "alignment":          'center',
                "dataField":          'preventToolsFromReport',
                "caption":            lang.FILTER_ASSET_WITH_THIS_STATUS,
                "calculateCellValue": function (data) {
                    let cellvalue = (data.preventToolsFromReport == 'T' || data.preventToolsFromReport == true) ? true : false;
                    return cellvalue;
                },

            },
            {
                "alignment": 'center',
                "dataField": 'revisedBy',
                "caption":   lang.REVISED_BY

            },
            {
                "alignment": 'center',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED,
                "dataField": 'dateRevised',
                "format":    'MM/dd/yyyy HH:mm:ss',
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

export default AssetStatusListController;
