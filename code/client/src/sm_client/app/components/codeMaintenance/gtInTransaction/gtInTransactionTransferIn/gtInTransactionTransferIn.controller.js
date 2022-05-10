// LINT_TAG 971F9A9F96A7402DD2BE13611D40C1B2385D546D2572CAF0DF343EF6708753BB
'use strict';
import $log from 'hlog';
import gtInTransactionController from '../gtInTransaction.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class gtInTransactionTransferInController extends gtInTransactionController {
    constructor(gtInTransactionTransferInService, dataService, $state, gtintransactiondomain, $stateParams, $q, $scope, $location, $timeout, gtintransactionservice) {
        super(gtInTransactionTransferInService, dataService, $state, gtintransactiondomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.gtInTransactionTransferInService = gtInTransactionTransferInService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.validationTypes = [ 'O', 'L', 'V', 'N', 'D' ];
        this.gtintransactionService = gtintransactionservice;
        this.domain = gtintransactiondomain;

        this.gridListContainer = this.enums.GT_MASTER_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.GT_MASTER_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);
        this.TransOut = true;
        let self = this;

        this.routingListGridData = [];
        let params = {
            "businessUnit": this.userData.businessUnit
        };
        this.TransactionInListData(params)
            .then(data=>{
                $log.info( 'listGTTransactionIn: ', data );
                if ( data.message ) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessGTMasterQuery').modal('show');
                } else {
                    this.domain.originalGridData = data.gtCustTransResposesList;
                    this.domain.currentRecordIndex = null;
                    this.domain.TranactionIncurrentSelectedRecord = null;
                    this.navToListTab();
                }
                if (this.domain.originalGridData) {
                    this.routingListGridData = this.domain.originalGridData;
                }
            });
        // if (this.domain.originalGridData) {
        //     this.routingListGridData = this.domain.originalGridData;
        // }

        $scope.$on('RECORD_CHANGED', function () {
            self.updateGridRow();
        });
        $scope.$on('DELETE_DATA', function () {
            self.updateGridRow();
        });
    }

    TransactionInListData( params ) {
        return this.dataService.getgtTransSupplierData(params).then(result => result.data);
    }
    updateGridRow() {
        let dataGrid = getGridInstance(this.gridListContainer);
        dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.onContentReady = (e) => {
            $log.info('onContentReady', e);
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.originalGridData.length > 0) {
                if (keys.length == 0 && self.domain.currentSelectedRecord == null) {
                    e.component.selectRowsByIndexes(0);
                    self.domain.currentRecordIndex = 0;
                    self.domain.currentSelectedRecord = (self.domain.originalGridData && self.domain.originalGridData.length > 0) ? self.domain.originalGridData[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord));
                    self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord);
                    self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                if (gridDoubleClick(e)) {
                    self.navToFormViewTab();
                } else {
                    this.domain.currentSelectedRecord = e.data;
                    this.domain.currentRecordIndex = this.domain.originalGridData.indexOf(e.data);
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
                "dataField": 'toolNum',
                "caption":   lang.ASSET_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'testStationNum',
                "caption":   lang.TEST_STATION_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumDesc',
                "caption":   lang.DESCRIPTION
            },

            {
                "alignment": 'center',
                "dataField": 'outStockRoom',
                "caption":   lang.OUT_STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'statusCodeLogin',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'statusCodeLogin',
                "caption":   lang.SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'shipperNumber',
                "caption":   lang.SHIPPER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'shipperDate',
                "caption":   lang.DATE_OF_SHIPPER_DOCUMENT,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.PART_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'lastCalDate',
                "caption":   lang.DATE_LAST_CALIBRATED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'poNumber',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'lineNumber',
                "caption":   lang.PO_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'recalcCalDue',
                "caption":   lang.DATE_OF_EXPECTED_RETURN,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'outDate',
                "caption":   lang.DATE_SENT,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'outStockRoom',
                "caption":   lang.OUT_STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'outEmployee',
                "caption":   lang.OUT_EMPLOYEE
            },
            {
                "alignment": 'center',
                "dataField": 'certificateNum',
                "caption":   lang.CERTIFICATION_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'shipperAuthDoc',
                "caption":   lang.ATHORIZING_DOCUMENT_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'inStockRoom',
                "caption":   lang.IN_STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'calDueDate',
                "caption":   lang.DATE_NEXT_CALIBRATION_DUE,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'shipperAuthDate',
                "caption":   lang.DATE_OF_ATHORIZING_DOCUMENT,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'calibrationCost',
                "caption":   lang.CALIBRATION_COST
            },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.MAINTENANCE_DETAILS_NEEDED
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.MAINTENANCE_DETAILS_UPDATED
            // },
            {
                "alignment": 'center',
                "dataField": 'toolNumStatus',
                "caption":   lang.TOOL_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'calStatus',
                "caption":   lang.DATE_CALIBRATION_COMPLETED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'recalcCalStatusDate',
                "caption":   lang.IS_DATE_CALIBRATION_COMPLETED_CHANGED
            }

        ];
        return columns;
    }
}

export default gtInTransactionTransferInController;