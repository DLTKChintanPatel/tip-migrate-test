// LINT_TAG 40791A567769CE83FD8899699486B1899991F775B0FE917798870B628D79F5B7
'use strict';
import $log from 'hlog';
import gtTransactionController from '../gtTransaction.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class gtTransactionOutByEmployeeController extends gtTransactionController {
    constructor(gtTransactionOutByEmployeeService, dataService, $state, gttransactiondomain, $stateParams, $q, $scope, $location, $timeout, gttransactionservice) {
        super(gtTransactionOutByEmployeeService, dataService, $state, gttransactiondomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.gtTransactionOutByEmployeeService = gtTransactionOutByEmployeeService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.validationTypes = [ 'O', 'L', 'V', 'N', 'D' ];
        this.gttransactionService = gttransactionservice;
        this.domain = gttransactiondomain;

        this.gridListContainer = this.enums.GT_MASTER_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.GT_MASTER_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;
        this.transEmp = true;
        this.routingListGridData = [];
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            let params = {
                "toolNum":      this.domain.currentSelectedRecord.toolNum,
                //businessUnit:this.userData.businessUnit
                "businessUnit": this.userData.businessUnit
            };
            this.getgtTransEmployeeData(params)
                .then(data=>{
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#warningMessGTMasterQuery').modal('show');
                    } else {
                    //this.record=data.gtCustTransResposesList[0];
                        this.routingListGridData = data.gtCustTransResposesList;
                    }
                });
        }
        // if (this.domain.originalGridData) {
        //     this.routingListGridData = this.domain.originalGridData;
        // }

        $scope.$on('RECORD_CHANGED', function () {
            self.updateGridRow();
        });
        $scope.$on('DELETE_DATA', function () {
            self.updateGridRow();
        });
        if (this.domain.TransEmpcurrentSelectedRecord) {
            this.record = this.domain.TransEmpcurrentSelectedRecord;
        }
    }
    getgtTransEmployeeData( params ) {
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
                    this.domain.TransEmpcurrentSelectedRecord = e.data;
                    this.record = this.domain.TransEmpcurrentSelectedRecord;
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
                "caption":   lang.TEST_STATION_NO
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.DATE_NEXT_CALIBRATION_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoom',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.PART_DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'gaugeIdentity',
                "caption":   lang.UNIT_OF_MEASURE
            },
            {
                "alignment": 'center',
                "dataField": 'certificateNum',
                "caption":   lang.QUANTITY_ON_HAND
            },
            {
                "alignment": 'center',
                "dataField": 'lastActivityDate',
                "caption":   lang.TOOL_STATUS
            }
        ];
        return columns;
    }
}

export default gtTransactionOutByEmployeeController;