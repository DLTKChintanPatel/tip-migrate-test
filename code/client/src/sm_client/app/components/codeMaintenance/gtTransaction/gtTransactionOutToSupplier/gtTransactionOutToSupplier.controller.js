// LINT_TAG 78BB4B9E7798FB7AE69C4AD17D09BF4443D1213CAD0C6F0AF5FD07E4C4EFD9FA
'use strict';
import $log from 'hlog';
import gtTransactionController from '../gtTransaction.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class gtTransactionOutToSupplierController extends gtTransactionController {
    constructor(gtTransactionOutToSupplierService, dataService, $state, gttransactiondomain, $stateParams, $q, $scope, $location, $timeout, gttransactionservice) {
        super(gtTransactionOutToSupplierService, dataService, $state, gttransactiondomain, $stateParams, $q, $scope);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.gtTransactionOutToSupplierService = gtTransactionOutToSupplierService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.gttransactionService = gttransactionservice;
        this.validationTypes = [ 'O', 'L', 'V', 'N', 'D' ];
        this.domain = gttransactiondomain;

        this.gridListContainer = this.enums.GT_MASTER_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.GT_MASTER_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        this.routingListGridData = [];
        // if (this.domain.originalGridData) {
        //     this.routingListGridData = this.domain.originalGridData;
        // }
        this.record = {};
        if (this.domain.currentSelectedRecord && this.domain.recordEdited == false) {
            let params = {
                "toolNum":      this.domain.currentSelectedRecord.toolNum,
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
        // $scope.$on('RECORD_CHANGED', function () {
        //     self.updateGridRow();
        // });
        // $scope.$on('DELETE_DATA', function () {
        //     self.updateGridRow();
        // });
        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );
        $scope.$on( 'SAVE_DATA', function ( ) {
            if (self.record.category && self.record.category != "") {
                self.saveData(self.record);
            } else {
                self.warningMessage = self.vari[0].ENTER_CATEGORY_CODE;
                this.warningMessOkClickAction = () => {
                    setTimeout(() => {
                        $('#category').focus();
                    }, 500);
                };
                angular.element('#warningMessGTMasterIdentification').modal('show');
            }
        } );
        $scope.$on( 'CANCEL_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        });
        $scope.$on( 'CREATE_DATA', function ( ) {
            self.record = [];
            self.record = {
                "businessUnit": self.userData.businessUnit,
            };
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.record = angular.copy(self.domain.currentSelectedRecord);
        } );

        $scope.$on( '$stateChangeStart', function ( event ) {
            if ( self.domain.recordEdited ) {
                event.preventDefault();
                self.warningMessage = self.vari[0].SAVE_DATA_WARNING;
                angular.element('#warningMessGTMasterIdentification').modal('show');
            }
            // transitionTo() promise will be rejected with
            // a 'transition prevented' error
        } );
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
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumRev',
                "caption":   lang.REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.REVISED_BY_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'stockRoom',
                "caption":   lang.STOCK_ROOM
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.TOOL_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.CATEGORY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'gaugeIdentity',
                "caption":   lang.TOOL_IDENTITY
            },
            {
                "alignment": 'center',
                "dataField": 'certificateNum',
                "caption":   lang.CERTIFICATE_NO
            },
            {
                "alignment": 'center',
                "dataField": 'lastActivityDate',
                "caption":   lang.DATE_LAST_ACTIVE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.STOCK_ROOM_LOCATION
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturer',
                "caption":   lang.MANUFACTURER
            },
            {
                "alignment": 'center',
                "dataField": 'manufacturerSn',
                "caption":   lang.MANUFACTURER_SERIAL_NO
            },
            {
                "alignment": 'center',
                "dataField": 'frequency',
                "caption":   lang.CURRENT_FREQUENCY
            },
            {
                "alignment": 'center',
                "dataField": 'frequencyType',
                "caption":   lang.FREQUENCY_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.PROCEDURE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.DATE_LAST_CALIBRATION
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.DATE_NEXT_CALIBRATION_DUE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.TOTAL_USES_TO_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.USES_SINCE_LAST_CALIBRATION_INSPECTION
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.CALIBRATE_INTERNAL_EXTERNAL
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.STANDARD_TOOL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.TOOL_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.STATUS_REVISED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.STATUS_REVISED_BY_NAME
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.DATE_STATUS_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.CMS_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.LOCATION_COMMENTS
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.ENVIRONMENT_NO
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.TOOL_NUMBER_COST
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.LAST_CALIBRATED_BY
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.DELINQUENCY_NOTICE_SENT
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.DATE_DELINQUENCY_NOTICE_SENT
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.DATE_PURCHASED
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.MODEL_NO
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.RANGE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.ACCURACY
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.SUB_DIVIDED
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.WEAR_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.FIXED_ASSET_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.PO_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.PO_LINE_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.FEDERAL_SUPPLY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.FEDERAL_SUPPLY_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.N_STOCK_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.OWINING_CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.CONTRACT_AUTHORIZING_DOCUMENT_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.CONTRACT_DATE_OF_AUTHORIZING_DOCUMENT
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.DATE_CONTRACT_POSTED
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.DATE_OF_INVENTORY
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.INVENTORY_AUTHORIZING_DOCUMENT_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.INVENTORY_DATE_OF_AUTHORIZING_DOCUMENT
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.DATE_INVENTORY_POSTED
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.TOOL_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.UNIT_OF_MEASURE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.UK_MD_LOAN_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'toolLimitationCode',
                "caption":   lang.TOOL_LIMITATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.OWNING_DEPARTMENT
            },
            {
                "alignment": 'center',
                "dataField": 'location',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.PLACED_IN_SERVICE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.CALIBRATION_SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.CUSTODIAN
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.CALIBRATION_COST
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.USE_AS_TEST_STATION
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.TEST_STATION_NO
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.ACCOUNTED_FOR_DURING_LAST_INVENTORY
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.DATE_OF_EXPECTED_RETURN
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.SKILL_LEVEL
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.DATE_FREQUENCY_CHANGED
            },
            {
                "alignment": 'center',
                "dataField": 'toolFamily',
                "caption":   lang.TOOL_FAMILY
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumDesc',
                "caption":   lang.ASSET_NUMBER_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.RECALCULATED_CALIBRATION_DUE_DATE_ON_OUT_TRANSACT
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.RECALCULATED_CALIBRATION_STATUS_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.PASS_OR_FAIL
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.PRIMARY_LOCATION_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.SECONDARY_LOCATION_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.ALTERNATE_LOCATION_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.TOOL_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.PRIMARY_STOCKROOM_LOCATION_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.SECONDARY_STOCKROOM_LOCATION_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.ALTER_STOCKROOM_LOCATION_CONTACT
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.TOOL_CRITICALITY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.PRIORITY
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.USED_ON
            }
        ];
        return columns;
    }
}

export default gtTransactionOutToSupplierController;