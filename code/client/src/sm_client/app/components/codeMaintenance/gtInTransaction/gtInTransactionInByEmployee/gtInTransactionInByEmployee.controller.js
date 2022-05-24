// LINT_TAG D14904B6F0C3BE69368C31D7ACCBD3293FFEE9ADE541DAC76B4F6CEE91459AD4
'use strict';
import $log from 'hlog';
import gtInTransactionController from '../gtInTransaction.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class gtInTransactionInByEmployeeController extends gtInTransactionController {
    constructor(gtInTransactionInByEmployeeService, dataService, $state, gtintransactiondomain, $stateParams, $q, $scope, $location, $timeout, gtintransactionservice) {
        super(gtInTransactionInByEmployeeService, dataService, $state, gtintransactiondomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.gtInTransactionInByEmployeeService = gtInTransactionInByEmployeeService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.validationTypes = [ 'O', 'L', 'V', 'N', 'D' ];
        this.gtintransactionService = gtintransactionservice;
        this.domain = gtintransactiondomain;

        this.gridListContainer = this.enums.GT_MASTER_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.GT_MASTER_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);
        this.TransEmp = true;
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
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumRev',
                "caption":   lang.PARENT_TOOL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.DATE_TAKEN,
                "dataType":  'date'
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
                "caption":   lang.DATE_OF_RETURN,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoom',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'gaugeIdentity',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'certificateNum',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'lastActivityDate',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'certificateNum',
                "caption":   lang.REQUESTING_EMPLOYEE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.FIRST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.LAST_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoom',
                "caption":   lang.DEPARTMENT_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.OUT_STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.OUT_STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'gaugeIdentity',
                "caption":   lang.IN_STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'certificateNum',
                "caption":   lang.OUT_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'lastActivityDate',
                "caption":   lang.IN_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'certificateNum',
                "caption":   lang.UNIT_OF_MEASURE
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoom',
                "caption":   lang.REQUESTING_EMPLOYEE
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
                "dataField": 'gaugeIdentity',
                "caption":   lang.TOOL_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'certificateNum',
                "caption":   lang.LAST_ISSUED_TO_LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'lastActivityDate',
                "caption":   lang.TOOL_CRITICALITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'certificateNum',
                "caption":   lang.PRIORITY
            },
        ];
        return columns;
    }
}

export default gtInTransactionInByEmployeeController;