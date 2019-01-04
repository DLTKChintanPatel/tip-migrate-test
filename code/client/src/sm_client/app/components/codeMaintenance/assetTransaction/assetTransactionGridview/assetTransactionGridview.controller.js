// LINT_TAG 6938F2745A97E6EE2FB258DCE2FFFB4C1E16480BE0CB320F0AD9BDD0D55306B4
'use strict';
import $log from 'hlog';
import AssetTransactionController from '../assetTransaction.controller'
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class AssetTransactionGridViewController extends AssetTransactionController {
    constructor(assetTransactionGridViewService, dataService, $state, assettransactiondomain, $stateParams, $q, $scope, $location, $timeout, assettransactionservice) {
        super(assetTransactionGridViewService, dataService, $state, assettransactiondomain, $stateParams, $q, $scope)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.assetTransactionGridViewService = assetTransactionGridViewService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.assetTransactionService = assettransactionservice;
        this.domain = assettransactiondomain;

        this.gridListContainer = this.enums.GT_MASTER_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.GT_MASTER_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.routingListGridData = []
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
                alignment: 'center',
                dataField: 'toolNum',
                caption: lang.TOOL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'toolNumDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'toolNumRev',
                caption: lang.REVISION
            },
            {
                alignment: 'center',
                dataField: 'custodian',
                caption: lang.CUSTODIAN
            },
            {
                alignment: 'center',
                dataField: 'inEmployee',
                caption: lang.IN_EMPLOYEE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.IN_EMPLOYEE_WORK_SHIFT
            },
            {
                alignment: 'center',
                dataField: 'outEmployee',
                caption: lang.OUT_EMPLOYEE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.OUT_EMPLOYEE_WORK_SHIFT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.OUT_EMPLOYEE_SUPERVISOR
            },
            {
                alignment: 'center',
                dataField: 'gaugeIdentity',
                caption: lang.LAST_NAME
            },
            {
                alignment: 'center',
                dataField: 'outStockRoom',
                caption: lang.OUT_STOCK_ROOM
            },
            {
                alignment: 'center',
                dataField: 'manufacturer',
                caption: lang.MANUFACTURER
            },
            {
                alignment: 'center',
                dataField: 'outDate',
                caption: lang.DATE_CHECKED_OUT
            },
            {
                alignment: 'center',
                dataField: 'inDate',
                caption: lang.DATE_CHECKED_IN
            },
            {
                alignment: 'center',
                dataField: 'outStockRoom',
                caption: lang.OUT_STOCK_ROOM_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'inStockRoom',
                caption: lang.IN_STOCK_ROOM_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'frequencyType',
                caption: lang.WORK_ORDER
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.PROJECT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.CONTRACT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.FACTORY_CODE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.WORK_CENTER
            },
            {
                alignment: 'center',
                dataField: 'location',
                caption: lang.LOCATION
            },
            {
                alignment: 'center',
                dataField: 'parentToolNum',
                caption: lang.PARENT_TOOL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'dueDate',
                caption: lang.DATE_OF_EXPECTED_RETURN
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.SUPPLIER
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.SUPPLIER_NAME
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE
            },
            {
                alignment: 'center',
                dataField: 'poNumber',
                caption: lang.PO_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.IN_TOOL_TYPE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.OUT_TOOL_TYPE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.TRANSACTION_STATUS
            },
            {
                alignment: 'center',
                dataField: 'programCode',
                caption: lang.PROGRAM_CODE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.CUSTOMER_NAME
            },
            {
                alignment: 'center',
                dataField: 'owningContract',
                caption: lang.OWNING_CONTRACT
            },
            {
                alignment: 'center',
                dataField: 'contractAuthDoc',
                caption: lang.AUTHORIZING_DOCUMENT_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'contractAuthDate',
                caption: lang.DATE_OF_AUTHORIZING_DOCUMENT
            },
            {
                alignment: 'center',
                dataField: 'contractDate',
                caption: lang.DATE_CONTRACT_POSTED
            },
            {
                alignment: 'center',
                dataField: 'receivingDocument',
                caption: lang.RECEIVING_DOCUMENT
            },
            {
                alignment: 'center',
                dataField: 'toolNumStatus',
                caption: lang.TOOL_STATUS
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.IN_PRIMARY_LOCATION_CONTACT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.IN_SECONDARY_LOCATION_CONTACT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.IN_ALTERNATE_CONTACT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.IN_PRIMARY_STOCK_ROOM_LOCATION_CONTACT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.IN_SECONDARY_STOCK_ROOM_LOCATION_CONTACT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.PO_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.IN_ALTERNATE_STOCK_ROOM_LOCATION_CONTACT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.OUT_PRIMARY_LOCATION_CONTACT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.OUT_SECONDARY_LOCATION_CONTACT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.OUT_ALTERNATE_LOCATION_CONTACT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.OUT_PRIMARY_STOCK_ROOM_LOCATION_CONTACT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.OUT_SECONDARY_STOCK_ROOM_LOCATION_CONTACT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.OUT_ALTERNATE_STOCK_ROOM_LOCATION_CONTACT
            }//,
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.DATE_CONTRACT_POSTED
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.DATE_OF_INVENTORY
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.INVENTORY_AUTHORIZING_DOCUMENT_NUMBER
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.INVENTORY_DATE_OF_AUTHORIZING_DOCUMENT
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.DATE_INVENTORY_POSTED
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.TOOL_CLASSIFICATION
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.UNIT_OF_MEASURE
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.QUANTITY
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.UK_MD_LOAN_TYPE
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'toolLimitationCode',
            //     caption: lang.TOOL_LIMITATION_CODE
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.OWNING_DEPARTMENT
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'location',
            //     caption: lang.LOCATION_CODE
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.PLACED_IN_SERVICE
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.CALIBRATION_SUPPLIER
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.SITE_CODE
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.CUSTODIAN
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.CALIBRATION_COST
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.USE_AS_TEST_STATION
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.TEST_STATION_NO
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.ACCOUNTED_FOR_DURING_LAST_INVENTORY
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.DATE_OF_EXPECTED_RETURN
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.SKILL_LEVEL
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.DATE_FREQUENCY_CHANGED
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'toolFamily',
            //     caption: lang.TOOL_FAMILY
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'toolNumDesc',
            //     caption: lang.TOOL_NUMBER
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.RECALCULATED_CALIBRATION_DUE_DATE_ON_OUT_TRANSACT
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.RECALCULATED_CALIBRATION_STATUS_DATE
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.PASS_OR_FAIL
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.PRIMARY_LOCATION_CONTACT
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.SECONDARY_LOCATION_CONTACT
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.ALTERNATE_LOCATION_CONTACT
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.TOOL_NUMBER
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.PRIMARY_STOCKROOM_LOCATION_CONTACT
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.SECONDARY_STOCKROOM_LOCATION_CONTACT
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.ALTER_STOCKROOM_LOCATION_CONTACT
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.TOOL_CRITICALITY_CODE
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.PRIORITY
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.USED_ON
            // }
        ]
        return columns;
    }

}

export default AssetTransactionGridViewController;