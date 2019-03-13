// LINT_TAG 48AC08C9EFB19FB22FAD431AEC37F025EE2BDFB2B047BF46D7932EF6393614B2
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller'
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class GTMasterStandardToolNumberRelationController extends GTMasterController {
    constructor(gtMasterStandardToolNumberRelationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gtmasterservice) {
        super(gtMasterStandardToolNumberRelationService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gtmasterservice)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.gtMasterStandardToolNumberRelationService = gtMasterStandardToolNumberRelationService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.gtMasterService = gtmasterservice;
        this.domain = gtmasterdomain;

        this.gridListContainer = this.enums.GT_MASTER_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.GT_MASTER_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.routingListGridData = []
        // if (this.domain.currentSelectedRecord) {
        //     this.routingListGridData = this.domain.originalGridData;
        // }
        if (this.domain.currentSelectedRecord) {
            let params={
                toolNum:this.domain.currentSelectedRecord.toolNum,
                businessUnit: this.userData.businessUnit
            };
            this.getgtMasterStnRelation(params)
            .then(data=>{
                if(data.message){
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessGTMasterQuery').modal('show');
                }
                else{
                    this.domain.GtMasterStnRelationData = data.gtMasterHistList;
                    this.domain.currentRecordIndex = null;
                    this.domain.StncurrentSelectedRecord = null;
                    //this.navToListTab();
                }
            })
            this.routingListGridData = this.domain.GtMasterStnRelationData;
        }

        $scope.$on('RECORD_CHANGED', function () {
            self.updateGridRow();
        });
        $scope.$on('DELETE_DATA', function () {
            self.updateGridRow();
        });

    }
    getgtMasterStnRelation(req){
        return this.dataService.getgtMasterStnRelation(req).then(result=>result.data)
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
                    self.domain.StncurrentSelectedRecord = (self.domain.originalGridData && self.domain.originalGridData.length > 0) ? self.domain.originalGridData[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord));
                    self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord);
                    self.domain.StncurrentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.selectedRowsData[0]);
            self.domain.StncurrentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
                self.navToFormViewTab();
            } else {
                this.domain.StncurrentSelectedRecord = e.data;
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
                caption: lang.STANDARD_TOOL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'toolNumDesc',
                caption: lang.DESCRIPTION
            },
            {
                alignment: 'center',
                dataField: 'toolNumRev',
                caption: lang.TOOL_TYPE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.STOCK_ROOM
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.STOCK_ROOM_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.TOOL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'stockRoom',
                caption: lang.TOOL_TYPE
            },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.TOOL_TYPE
            // },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.CATEGORY_CODE
            },
            {
                alignment: 'center',
                dataField: 'gaugeIdentity',
                caption: lang.TOOL_IDENTITY
            },
            {
                alignment: 'center',
                dataField: 'certificateNum',
                caption: lang.CERTIFICATE_NO
            },
            {
                alignment: 'center',
                dataField: 'lastActivityDate',
                caption: lang.DATE_LAST_ACTIVE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.STOCK_ROOM_LOCATION
            },
            {
                alignment: 'center',
                dataField: 'manufacturer',
                caption: lang.MANUFACTURER
            },
            {
                alignment: 'center',
                dataField: 'manufacturerSn',
                caption: lang.MANUFACTURER_SERIAL_NO
            },
            {
                alignment: 'center',
                dataField: 'frequency',
                caption: lang.CURRENT_FREQUENCY
            },
            {
                alignment: 'center',
                dataField: 'frequencyType',
                caption: lang.FREQUENCY_TYPE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.PROCEDURE_CODE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.DATE_LAST_CALIBRATION
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.DATE_NEXT_CALIBRATION_DUE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.TOTAL_USES_TO_DATE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.USES_SINCE_LAST_CALIBRATION_INSPECTION
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.CALIBRATE_INTERNAL_EXTERNAL
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.STANDARD_TOOL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.TOOL_STATUS
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.STATUS_REVISED_BY
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.STATUS_REVISED_BY_NAME
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.DATE_STATUS_REVISED
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.CMS_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.LOCATION_COMMENTS
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.ENVIRONMENT_NO
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.TOOL_NUMBER_COST
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.LAST_CALIBRATED_BY
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.DELINQUENCY_NOTICE_SENT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.DATE_DELINQUENCY_NOTICE_SENT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.DATE_PURCHASED
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.MODEL_NO
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.RANGE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.ACCURACY
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.SUB_DIVIDED
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.WEAR_TOLERANCE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.PART_REVISION
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.FIXED_ASSET_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.PO_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.PO_LINE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.FEDERAL_SUPPLY_CODE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.FEDERAL_SUPPLY_CLASSIFICATION
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.N_STOCK_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.OWINING_CONTRACT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.CONTRACT_AUTHORIZING_DOCUMENT_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.CONTRACT_DATE_OF_AUTHORIZING_DOCUMENT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.DATE_CONTRACT_POSTED
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.DATE_OF_INVENTORY
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.INVENTORY_AUTHORIZING_DOCUMENT_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.INVENTORY_DATE_OF_AUTHORIZING_DOCUMENT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.DATE_INVENTORY_POSTED
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.TOOL_CLASSIFICATION
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.UNIT_OF_MEASURE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.QUANTITY
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.UK_MD_LOAN_TYPE
            },
            {
                alignment: 'center',
                dataField: 'toolLimitationCode',
                caption: lang.TOOL_LIMITATION_CODE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.OWNING_DEPARTMENT
            },
            {
                alignment: 'center',
                dataField: 'location',
                caption: lang.LOCATION_CODE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.PLACED_IN_SERVICE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.CALIBRATION_SUPPLIER
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.SITE_CODE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.CUSTODIAN
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.CALIBRATION_COST
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.USE_AS_TEST_STATION
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.TEST_STATION_NO
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.ACCOUNTED_FOR_DURING_LAST_INVENTORY
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.DATE_OF_EXPECTED_RETURN
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.SKILL_LEVEL
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.DATE_FREQUENCY_CHANGED
            },
            {
                alignment: 'center',
                dataField: 'toolFamily',
                caption: lang.TOOL_FAMILY
            },
            {
                alignment: 'center',
                dataField: 'toolNumDesc',
                caption: lang.TOOL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.RECALCULATED_CALIBRATION_DUE_DATE_ON_OUT_TRANSACT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.RECALCULATED_CALIBRATION_STATUS_DATE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.PASS_OR_FAIL
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.PRIMARY_LOCATION_CONTACT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.SECONDARY_LOCATION_CONTACT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.ALTERNATE_LOCATION_CONTACT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.TOOL_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.PRIMARY_STOCKROOM_LOCATION_CONTACT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.SECONDARY_STOCKROOM_LOCATION_CONTACT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.ALTER_STOCKROOM_LOCATION_CONTACT
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.TOOL_CRITICALITY_CODE
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.PRIORITY
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.USED_ON
            }
        ]
        return columns;
    }

}

export default GTMasterStandardToolNumberRelationController;