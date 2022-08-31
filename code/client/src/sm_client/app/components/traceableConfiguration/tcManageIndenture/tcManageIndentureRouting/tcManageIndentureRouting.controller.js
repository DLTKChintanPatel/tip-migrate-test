// LINT_TAG E52648AC77690A2F15962741878E1BA08DFD2745EC3BFD3EE267E4B27AFCB3F
'use strict';
import $log from 'hlog';
import TcManageIndentureController from '../tcManageIndenture.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring } from '../../../grid/grid.controller';

class TcManageIndentureRoutingController extends TcManageIndentureController {
    constructor (tcManageIndentureRoutingService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super(tcManageIndentureRoutingService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService );

        this.tcManageIndentureRoutingService = tcManageIndentureRoutingService;

        this.tcRoutingListGridContainer = "tcRoutingListGridContainer";
        this.tcRoutingListGridConfig = this.getRoutingListGridConfig(this.vari[0]);
        this.traceableConfigRoutingList = [];

        if (this.traceableconfigurationdomain.manageIndenturedListsData) {
            this.traceableConfigRoutingList = this.traceableconfigurationdomain.manageIndenturedListsData.routerList.workOrderOperationsList;
        }
    }

    getRoutingListGridConfig ( lang ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getTcRoutingListGridColumns( lang );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.height = 580;
        gridConfig.onContentReady = ( e ) => {
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
        };
        return gridConfig;
    }

    getTcRoutingListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderDesc',
                "caption":   lang.STEP_ORDER_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption":   lang.OPERATION_METHOD
            },
            {
                "alignment": 'center',
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'qtyMfg',
                "caption":   lang.MFG_COMPLETION_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyAccepted',
                "caption":   lang.ACCEPTED_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyScrap',
                "caption":   lang.SCRAPPED_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'qtyNcr',
                "caption":   lang.NCR_QTY
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderQty',
                "caption":   lang.TOTAL_QTY
            },
            {
                "alignment":          'center',
                "dataField":          'opControlInspection',
                "caption":            lang.INSPECTION,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlInspection == 'T' || data.opControlInspection == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlManufacturing',
                "caption":            lang.MANUFACTURING,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlManufacturing == 'T' || data.opControlManufacturing == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'opControlOsp',
                "caption":            lang.OSP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.opControlOsp == 'T' || data.opControlOsp == true) ? true : false;
                    return cellvalue;
                },
            },
            {
                "alignment":          'center',
                "dataField":          'reworkStep',
                "caption":            lang.REWORK_STEP,
                "dataType":           'boolean',
                "calculateCellValue": function (data) {
                    let cellvalue = (data.reworkStep == 'T' || data.reworkStep == true) ? true : false;
                    return cellvalue;
                }
            },
            {
                "alignment": 'center',
                "dataField": 'reworkType',
                "caption":   lang.REWORK_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'deptCode',
                "caption":   lang.DEPARTMENT_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": 'center',
                "dataField": 'operationHours',
                "caption":   lang.OPERATION_HOURS
            },
            {
                "alignment": 'center',
                "dataField": 'altOperation',
                "caption":   lang.ALTERNATE_OPERATION
            },
            {
                "alignment": 'center',
                "dataField": 'priorityOverrideType',
                "caption":   lang.PRIORITY_OVERRIDE_TYPE
            }
        ];
        return columns;
    }
}

export default TcManageIndentureRoutingController;
