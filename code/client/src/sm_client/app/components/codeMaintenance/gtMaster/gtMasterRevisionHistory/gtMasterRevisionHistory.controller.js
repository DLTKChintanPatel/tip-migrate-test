// LINT_TAG 3CF4ED083859FDE8B8A38E772C90293C93DEC587518B7714FB3B403B49B152A3
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller'
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class GTMasterGridViewController extends GTMasterController {
    constructor(gtMasterRevisionHistoryService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gtmasterservice) {
        super(gtMasterRevisionHistoryService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gtmasterservice)
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.gtMasterRevisionHistoryService = gtMasterRevisionHistoryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.gtMasterService = gtmasterservice;
        this.domain = gtmasterdomain;

        this.gridListContainer = this.enums.GT_MASTER_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.GT_MASTER_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.routingListGridData = []
        if (this.domain.currentSelectedRecord) {
            this.getGtMasterHist();
        }

        $scope.$on('RECORD_CHANGED', function () {
            self.getGtMasterHist();
        });
        // $scope.$on('DELETE_DATA', function () {
        //     self.updateGridRow();
        // });

    }

    getgtMasterRevisiomHistory(req){
        return this.dataService.getgtMasterRevisiomHistory(req).then(result=>result.data)
    }

    // updateGridRow() {
    //     let dataGrid = getGridInstance(this.gridListContainer);
    //     dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    // }

    getGtMasterHist(){
        let params={
            toolNum:this.domain.currentSelectedRecord.toolNum,
            businessUnit: this.userData.businessUnit
        };
        this.getgtMasterRevisiomHistory(params)
        .then(data=>{
            if(data.message){
                this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                angular.element('#warningMessGTMasterQuery').modal('show');
            }
            else{
                this.domain.RevisionHistoryData = data.gtMasterHistList;
                this.routingListGridData = this.domain.RevisionHistoryData;
            }
        })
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
                    self.domain.RevcurrentSelectedRecord = (self.domain.originalGridData && self.domain.originalGridData.length > 0) ? self.domain.originalGridData[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord));
                    self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord);
                    self.domain.RevcurrentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(self.domain.currentSelectedRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = (e) => {
            $log.info('onSelectionChanged', e);
            self.domain.currentRecordIndex = self.domain.originalGridData.indexOf(e.selectedRowsData[0]);
            self.domain.RevcurrentSelectedRecord = self.domain.originalGridData[self.domain.originalGridData.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = (e) => {
            $log.info('onRowClick', e);
            if (gridDoubleClick(e)) {
                self.navToFormViewTab();
            } else {
                this.domain.currentSelectedRecord = e.data;
                this.domain.RevcurrentRecordIndex = this.domain.originalGridData.indexOf(e.data);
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
                dataField: 'whoModified',
                caption: lang.REVISED_BY
            },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.REVISED_BY_NAME
            // },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.DATE_REVISED
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.CATEGORY_CODE
            },
            
            {
                alignment: 'center',
                dataField: 'lastActivityDate',
                caption: lang.DATE_LAST_ACTIVE
            },
            {
                alignment: 'center',
                dataField: 'location',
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
                dataField: 'useAsTstStation',
                caption: lang.USE_AS_TEST_STATION
            },

            {
                alignment: 'center',
                dataField: 'origFrequency',
                caption: lang.ORIGINAL_FREQUENCY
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
                caption: lang.DATE_FREQUENCY_CHANGED
            },
            {
                alignment: 'center',
                dataField: 'toolFamily',
                caption: lang.TOOL_FAMILY
            },
            {
                alignment: 'center',
                dataField: 'certificateNum',
                caption: lang.CERTIFICATION_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'category',
                caption: lang.calDueDate
            },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.DAYS_USERS
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.PROCEDURE_CODE
            // },
            {
                alignment: 'center',
                dataField: 'lastCalDate',
                caption: lang.DATE_LAST_CALIBRATION
            },
            {
                alignment: 'center',
                dataField: 'lastCalBy',
                caption: lang.LAST_CALIBRATION_BY
            },
            {
                alignment: 'center',
                dataField: 'calStatus',
                caption: lang.CALIBRATION_STATUS
            },
            {
                alignment: 'center',
                dataField: 'totalNumUses',
                caption: lang.TOTAL_USES_TO_DATE
            },
            {
                alignment: 'center',
                dataField: 'totalNumUses',
                caption: lang.USES_SINCE_LAST_CALIBRATION_INSPECTION
            },
            {
                alignment: 'center',
                dataField: 'calIntOrExt',
                caption: lang.CALIBRATE_INTERNAL_EXTERNAL
            },
             {
                alignment: 'center',
                dataField: 'calStandard',
                caption: lang.CALIBRATION_SATNDARDS
            },
            {
                alignment: 'center',
                dataField: 'RStatus',
                caption: lang.TOOL_STATUS
            },
            {
                alignment: 'center',
                dataField: 'whoModified',
                caption: lang.STATUS_REVISED_BY
            },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.STATUS_REVISED_BY_NAME
            // },
            {
                alignment: 'center',
                dataField: 'dateModified',
                caption: lang.DATE_STATUS_REVISED
            },
            {
                alignment: 'center',
                dataField: 'cmsNumber',
                caption: lang.CMS_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'locationCmnts',
                caption: lang.LOCATION_COMMENTS
            },
            {
                alignment: 'center',
                dataField: 'environmentNum',
                caption: lang.ENVIRONMENT_NO
            },
            {
                alignment: 'center',
                dataField: 'toolNumCost',
                caption: lang.TOOL_NUMBER_COST
            },
            {
                alignment: 'center',
                dataField: 'delinqNoticeSent',
                caption: lang.DELINQUENCY_NOTICE_SENT
            },
            {
                alignment: 'center',
                dataField: 'delinqNoticeDate',
                caption: lang.DATE_DELINQUENCY_NOTICE_SENT
            },
            {
                alignment: 'center',
                dataField: 'purchaseDate',
                caption: lang.DATE_PURCHASED
            },
            {
                alignment: 'center',
                dataField: 'modelNum',
                caption: lang.MODEL_NO
            },
            {
                alignment: 'center',
                dataField: 'rangeNum',
                caption: lang.RANGE
            },
            {
                alignment: 'center',
                dataField: 'accuracy',
                caption: lang.ACCURACY
            },
            {
                alignment: 'center',
                dataField: 'subdivided',
                caption: lang.SUB_DIVIDED
            },
            {
                alignment: 'center',
                dataField: 'wearTolerrance',
                caption: lang.WEAR_TOLERANCE
            },
            {
                alignment: 'center',
                dataField: 'partNumber',
                caption: lang.PART_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'partRevision',
                caption: lang.PART_REVISION
            },
            {
                alignment: 'center',
                dataField: 'fixedAssetNumber',
                caption: lang.FIXED_ASSET_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'poNumber',
                caption: lang.PO_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'lineNumber',
                caption: lang.PO_LINE_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'fedSupplyCode',
                caption: lang.FEDERAL_SUPPLY_CODE
            },
            {
                alignment: 'center',
                dataField: 'fedSupplyClass',
                caption: lang.FEDERAL_SUPPLY_CLASSIFICATION
            },
            {
                alignment: 'center',
                dataField: 'nationalStockroomNumber',
                caption: lang.N_STOCK_NUMBER
            },
            {
                alignment: 'center',
                dataField: 'owningContract',
                caption: lang.OWINING_CONTRACT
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
                dataField: 'contractPostDate',
                caption: lang.DATE_INVENTORY_POSTED
            },
            {
                alignment: 'center',
                dataField: 'toolClass',
                caption: lang.TOOL_CLASSIFICATION
            },
            {
                alignment: 'center',
                dataField: 'unitOfMeasure',
                caption: lang.UNIT_OF_MEASURE
            },
            {
                alignment: 'center',
                dataField: 'toolQuantity',
                caption: lang.QUANTITY
            },
            {
                alignment: 'center',
                dataField: 'testStationNum',
                caption: lang.TEST_STATION_NO
            },
            {
                alignment: 'center',
                dataField: 'custodian',
                caption: lang.CUSTODIAN
            },
            {
                alignment: 'center',
                dataField: 'calibrationCost',
                caption: lang.CALIBRATION_COST
            },
            {
                alignment: 'center',
                dataField: 'VNumber',
                caption: lang.CALIBRATION_SUPPLIER
            },
            {
                alignment: 'center',
                dataField: 'siteCode',
                caption: lang.SITE_CODE
            },
            {
                alignment: 'center',
                dataField: 'invLastAccounted',
                caption: lang.ACCOUNTED_FOR_DURING_LAST_INVENTORY
            },
            {
                alignment: 'center',
                dataField: 'dueDate',
                caption: lang.DATE_OF_EXPECTED_RETURN
            },
            {
                alignment: 'center',
                dataField: 'skillLevel',
                caption: lang.SKILL_LEVEL
            },
            
            {
                alignment: 'center',
                dataField: 'recalcCalDue',
                caption: lang.RECALCULATED_CALIBRATION_DUE_DATE_ON_OUT_TRANSACT
            },
            {
                alignment: 'center',
                dataField: 'recalcCalStatusDate',
                caption: lang.RECALCULATED_CALIBRATION_STATUS_DATE
            },
            {
                alignment: 'center',
                dataField: 'passFail',
                caption: lang.PASS_OR_FAIL
            },
            {
                alignment: 'center',
                dataField: 'location',
                caption: lang.LOCATION_CODE
            }

        ]
        return columns;
    }

}

export default GTMasterGridViewController;