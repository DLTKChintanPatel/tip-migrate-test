// LINT_TAG DE96D3055A7DDED5EDFF850726A1C335AF5776CD50553F2240F4A5E8DAA154A6
'use strict';
import $log from 'hlog';
import gtTransactionController from '../gtInTransaction.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class gtInTransactionInFromSupplierController extends gtTransactionController {
    constructor(gtInTransactionInFromSupplierService, dataService, $state, gtintransactiondomain, $stateParams, $q, $scope, $location, $timeout, gtintransactionservice) {
        super(gtInTransactionInFromSupplierService, dataService, $state, gtintransactiondomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.gtInTransactionInFromSupplierService = gtInTransactionInFromSupplierService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.gtintransactionService = gtintransactionservice;
        this.validationTypes = [ 'O', 'L', 'V', 'N', 'D' ];
        this.domain = gtintransactiondomain;

        this.gridListContainer = this.enums.GT_MASTER_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.GT_MASTER_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.routingListGridData = [];
        if (this.domain.originalGridData) {
            this.routingListGridData = this.domain.originalGridData;
        }

        $scope.$on('RECORD_CHANGED', function () {
            self.updateGridRow();
        });
        $scope.$on('DELETE_DATA', function () {
            self.updateGridRow();
        });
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
                "dataField": 'toolNumDesc',
                "caption":   lang.TOOL_STATION_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumRev',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.OUT_STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.SUPPLIER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoom',
                "caption":   lang.DATE_OF_SHIPPER_DOCUMENT,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.PART_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'gaugeIdentity',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'certificateNum',
                "caption":   lang.DATE_LAST_CALIBRATED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'lastActivityDate',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.PO_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   lang.DATE_OF_EXPECTED_RETURN,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturerSn',
                "caption":   lang.DATE_SENT,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'frequency',
                "caption":   lang.OUT_STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'frequencyType',
                "caption":   lang.OUT_EMPLOYEE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.CERTIFICATION_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.AUTORIZING_DOCUMENT_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.IN_STOCK_ROOM_LOCATION

            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.DATE_NEXT_CALIBRATION_DUE,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.DATE_AUTHORIZING_DOCUMENT,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.CALIBRATION_COST
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.MAINTENANCE_DETAILS_NEEDED
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.MAINTENANCE_DETAILS_UPDATED
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.TOOL_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.DATE_CALIBRATION_COMPLETED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.IS_DATE_CALIBRATION_COMPLETED_CHANGED
            }

        ];
        return columns;
    }
}

export default gtInTransactionInFromSupplierController;