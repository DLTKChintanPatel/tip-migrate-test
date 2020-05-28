// LINT_TAG 8FE73B17B26244259D4D0D6F48894083D55359DDDFA999DA573DE3E258A173FC
'use strict';
import $log from 'hlog';
import GTMasterController from '../gtMaster.controller';
import GridController from './../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from './../../../grid/grid.controller';

class GTMasterGridViewController extends GTMasterController {
    constructor(gtMasterRevisionHistoryService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService) {
        super(gtMasterRevisionHistoryService, dataService, $state, gtmasterdomain, $stateParams, $q, $scope, $location, $timeout, $compile, gttypedomain, messageDialogBoxService, notificationService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.gtMasterRevisionHistoryService = gtMasterRevisionHistoryService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.domain = gtmasterdomain;

        this.gridListContainer = this.enums.GT_MASTER_REVISION_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.GT_MASTER_REVISION_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        let self = this;

        this.routingListGridData = [];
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

    getgtMasterRevisiomHistory(req) {
        return this.dataService.getgtMasterRevisiomHistory(req).then(result=>result.data);
    }

    // updateGridRow() {
    //     let dataGrid = getGridInstance(this.gridListContainer);
    //     dataGrid.selectRows(this.domain.currentSelectedRecord, false);
    // }

    getGtMasterHist() {
        let params = {
            "toolNum":      this.domain.currentSelectedRecord.toolNum,
            "businessUnit": this.userData.businessUnit
        };
        this.getgtMasterRevisiomHistory(params)
            .then(data=>{
                if (data.message) {
                    this.warningMessage = this.vari[0][data.message] ? this.vari[0][data.message] : data.message;
                    angular.element('#warningMessGTMasterQuery').modal('show');
                } else {
                    this.domain.RevisionHistoryData = data.gtMasterHistList;
                    this.routingListGridData = this.domain.RevisionHistoryData;
                }
            });
    }

    getListGridConfigs(self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns(this.vari[0]);
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            $log.info( 'onContentReady', e );
            superOnContentReady( e, true );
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
                "dataField": 'whoModified',
                "caption":   lang.REVISED_BY
            },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.REVISED_BY_NAME
            // },
            {
                "alignment": 'center',
                "dataField": 'dateModified',
                "dataType":  'date',
                "caption":   lang.DATE_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'category',
                "caption":   lang.CATEGORY_CODE
            },

            {
                "alignment": 'center',
                "dataField": 'lastActivityDate',
                "dataType":  'date',
                "caption":   lang.DATE_LAST_ACTIVE
            },
            {
                "alignment": 'center',
                "dataField": 'location',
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
                "dataField": 'useAsTstStation',
                "caption":   lang.USE_AS_TEST_STATION
            },

            {
                "alignment": 'center',
                "dataField": 'origFrequency',
                "caption":   lang.ORIGINAL_FREQUENCY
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
                "dataField": 'freqChangeDate',
                "caption":   lang.DATE_FREQUENCY_CHANGED
            },
            {
                "alignment": 'center',
                "dataField": 'toolFamily',
                "caption":   lang.TOOL_FAMILY
            },
            {
                "alignment": 'center',
                "dataField": 'certificateNum',
                "caption":   lang.CERTIFICATION_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'calDueDate',
                "dataType":  'date',
                "caption":   lang.CALIBRATION_DUE_DATE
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
                "alignment": 'center',
                "dataField": 'lastCalDate',
                "dataType":  'date',
                "caption":   lang.DATE_LAST_CALIBRATION
            },
            {
                "alignment": 'center',
                "dataField": 'lastCalBy',
                "caption":   lang.LAST_CALIBRATION_BY
            },
            {
                "alignment": 'center',
                "dataField": 'calStatus',
                "caption":   lang.CALIBRATION_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'totalNumUses',
                "caption":   lang.TOTAL_USES_TO_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'totalNumUses',
                "caption":   lang.USES_SINCE_LAST_CALIBRATION_INSPECTION
            },
            {
                "alignment": 'center',
                "dataField": 'calIntOrExt',
                "caption":   lang.CALIBRATE_INTERNAL_EXTERNAL
            },
            {
                "alignment": 'center',
                "dataField": 'calStandard',
                "caption":   lang.CALIBRATION_SATNDARDS
            },
            {
                "alignment": 'center',
                "dataField": 'gtStatusCode',
                "caption":   lang.TOOL_STATUS
            },
            {
                "alignment": 'center',
                "dataField": 'statusCodeLogin',
                "caption":   lang.STATUS_REVISED_BY
            },
            // {
            //     alignment: 'center',
            //     dataField: 'category',
            //     caption: lang.STATUS_REVISED_BY_NAME
            // },
            {
                "alignment": 'center',
                "dataField": 'statusCodeDate',
                "dataType":  'date',
                "caption":   lang.DATE_STATUS_REVISED
            },
            {
                "alignment": 'center',
                "dataField": 'cmsNumber',
                "caption":   lang.CMS_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'locationCmnts',
                "caption":   lang.LOCATION_COMMENTS
            },
            {
                "alignment": 'center',
                "dataField": 'environmentNum',
                "caption":   lang.ENVIRONMENT_NO
            },
            {
                "alignment": 'center',
                "dataField": 'toolNumCost',
                "caption":   lang.TOOL_NUMBER_COST
            },
            {
                "alignment": 'center',
                "dataField": 'delinqNoticeSent',
                "caption":   lang.DELINQUENCY_NOTICE_SENT
            },
            {
                "alignment": 'center',
                "dataField": 'delinqNoticeDate',
                "dataType":  'date',
                "caption":   lang.DATE_DELINQUENCY_NOTICE_SENT
            },
            {
                "alignment": 'center',
                "dataField": 'purchaseDate',
                "dataType":  'date',
                "caption":   lang.DATE_PURCHASED
            },
            {
                "alignment": 'center',
                "dataField": 'modelNum',
                "caption":   lang.MODEL_NO
            },
            {
                "alignment": 'center',
                "dataField": 'rangeNum',
                "caption":   lang.RANGE
            },
            {
                "alignment": 'center',
                "dataField": 'accuracy',
                "caption":   lang.ACCURACY
            },
            {
                "alignment": 'center',
                "dataField": 'subdivided',
                "caption":   lang.SUB_DIVIDED
            },
            {
                "alignment": 'center',
                "dataField": 'wearTolerrance',
                "caption":   lang.WEAR_TOLERANCE
            },
            {
                "alignment": 'center',
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'fixedAssetNumber',
                "caption":   lang.FIXED_ASSET_NUMBER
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
                "dataField": 'fedSupplyCode',
                "caption":   lang.FEDERAL_SUPPLY_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'fedSupplyClass',
                "caption":   lang.FEDERAL_SUPPLY_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'nationalStockroomNumber',
                "caption":   lang.N_STOCK_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'owningContract',
                "caption":   lang.OWINING_CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'contractAuthDoc',
                "caption":   lang.AUTHORIZING_DOCUMENT_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'contractAuthDate',
                "dataType":  'date',
                "caption":   lang.DATE_OF_AUTHORIZING_DOCUMENT
            },
            {
                "alignment": 'center',
                "dataField": 'invPostDate',
                "dataType":  'date',
                "caption":   lang.DATE_INVENTORY_POSTED
            },
            {
                "alignment": 'center',
                "dataField": 'toolClass',
                "caption":   lang.TOOL_CLASSIFICATION
            },
            {
                "alignment": 'center',
                "dataField": 'unitOfMeasure',
                "caption":   lang.UNIT_OF_MEASURE
            },
            {
                "alignment": 'center',
                "dataField": 'toolQuantity',
                "caption":   lang.QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'testStationNum',
                "caption":   lang.TEST_STATION_NO
            },
            {
                "alignment": 'center',
                "dataField": 'custodian',
                "caption":   lang.CUSTODIAN
            },
            {
                "alignment": 'center',
                "dataField": 'calibrationCost',
                "caption":   lang.CALIBRATION_COST
            },
            {
                "alignment": 'center',
                "dataField": 'VNumber',
                "caption":   lang.CALIBRATION_SUPPLIER
            },
            {
                "alignment": 'center',
                "dataField": 'siteCode',
                "caption":   lang.SITE_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'invLastAccounted',
                "caption":   lang.ACCOUNTED_FOR_DURING_LAST_INVENTORY
            },
            {
                "alignment": 'center',
                "dataField": 'dueDate',
                "dataType":  'date',
                "caption":   lang.DATE_OF_EXPECTED_RETURN
            },
            {
                "alignment": 'center',
                "dataField": 'skillLevel',
                "caption":   lang.SKILL_LEVEL
            },

            {
                "alignment": 'center',
                "dataField": 'recalcCalDue',
                "dataType":  'date',
                "caption":   lang.RECALCULATED_CALIBRATION_DUE_DATE_ON_OUT_TRANSACT
            },
            {
                "alignment": 'center',
                "dataField": 'recalcCalStatusDate',
                "dataType":  'date',
                "caption":   lang.RECALCULATED_CALIBRATION_STATUS_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'passFail',
                "caption":   lang.PASS_OR_FAIL
            },
            {
                "alignment": 'center',
                "dataField": 'locationCode',
                "caption":   lang.LOCATION_CODE
            }

        ];
        return columns;
    }
}

export default GTMasterGridViewController;
