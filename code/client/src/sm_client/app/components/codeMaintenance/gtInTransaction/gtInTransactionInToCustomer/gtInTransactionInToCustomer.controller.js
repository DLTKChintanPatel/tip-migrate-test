// LINT_TAG A2691DF41C9A93B1705D8506D8A9AC80E07B661901B6CF3F9278A88157B513A0
'use strict';
import $log from 'hlog';
import gtInTransactionController from '../gtInTransaction.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class gtInTransactionInToCustomerController extends gtInTransactionController {
    constructor(gtInTransactionInToCustomerService, dataService, $state, gtintransactiondomain, $stateParams, $q, $scope, $location, $timeout, gtintransactionservice) {
        super(gtInTransactionInToCustomerService, dataService, $state, gtintransactiondomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.gtInTransactionInToCustomerService = gtInTransactionInToCustomerService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.validationTypes = [ 'O', 'L', 'V', 'N', 'D' ];
        this.gtintransactionService = gtintransactionservice;
        this.domain = gtintransactiondomain;

        this.gridListContainer = this.enums.GT_MASTER_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.GT_MASTER_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);
        this.TransOut = true;
        this.Maintenance = true;
        //let self = this;

        // this.routingListGridData = []
        // if (this.domain.originalGridData) {
        //     this.routingListGridData = this.domain.originalGridData;
        // }
        this.record = {};
        if (this.domain.TranactionIncurrentSelectedRecord && this.domain.recordEdited == false) {
            let params = {
                "toolNum":      this.domain.TranactionIncurrentSelectedRecord.toolNum,
                //businessUnit:this.userData.businessUnit
                "businessUnit": this.userData.businessUnit
            };
            this.getgtTransSupplierData(params)
                .then(data=>{
                    if (data.message) {
                        this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                        angular.element('#warningMessGTMasterQuery').modal('show');
                    } else {
                    //this.record=data.gtCustTransResposesList[0];
                        this.record = angular.copy(data.gtCustTransResposesList[0]);
                    }
                });
            // this.record = angular.copy(this.domain.currentSelectedRecord);
        }

        if (this.domain.recordEdited) {
            this.record = {
                "businessUnit": this.userData.businessUnit,
            };
        }
        let self = this;
        $scope.$on('RECORD_CHANGED', function () {
            self.updateGridRow();
        });
        $scope.$on('DELETE_DATA', function () {
            self.updateGridRow();
        });
    }
    getgtTransSupplierData( params ) {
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
                "dataField": 'toolNumDesc',
                "caption":   lang.PARENT_TOOL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumRev',
                "caption":   lang.DATE_NEXT_CALIBRATION_DUE,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.STOCK_ROOM_LOCATION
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
                "dataField": 'stockRoom',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.TRANS_OUT_DISPLAY_MESSAGE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.TOOL_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'gaugeIdentity',
                "caption":   lang.RECALCULATE_CALIBRATION_DUE_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'certificateNum',
                "caption":   lang.DATE_STATUS_REVISED,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'lastActivityDate',
                "caption":   lang.RECALCULATED_CALIBRATION_STATUS_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.IS_DATE_RECALCULATED
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   lang.CUSTOMER_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturerSn',
                "caption":   lang.CUSTOMER_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'frequency',
                "caption":   lang.PROGRAM_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'frequencyType',
                "caption":   lang.OWINING_CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.RECEIVING_DOCUMENT
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.IN_STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.AUTORIZING_DOCUMENT_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.DATE_OF_AUTHORIZING_DOCUMENT,
                "dataType":  'date'
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.DATE_CONTRACT_POSTED,
                "dataType":  'date'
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
                "caption":   lang.MAINTENANCE_DETAILS_NEEDED
            },
            {
                "alignment": 'center',
                "dataField": 'uidHdrsn',
                "caption":   lang.STORED_UID
            },
            {
                "alignment": 'center',
                "dataField": 'shipperAuthDoc',
                "caption":   lang.SHIPPING_DOCUMENTS
            }
        ];
        return columns;
    }
}

export default gtInTransactionInToCustomerController;