// LINT_TAG 8C436BE3BE03E3847AAC966C04B84C8FD4824D8D60A7861EA272942DAF7B79F1
'use strict';
import $log from 'hlog';
import TcManageIndentureController from '../tcManageIndenture.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, getToolBarConfig, initGridStateStoring, gridDoubleClick } from '../../../grid/grid.controller';

class TcManageIndentureIpController extends TcManageIndentureController {
    constructor (tcManageIndentureIpService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService ) {
        super(tcManageIndentureIpService, dataService, $state, traceableconfigurationdomain, $stateParams, $q, $scope, $location, $timeout, messageDialogBoxService );

        this.tcManageIndentureIpService = tcManageIndentureIpService;

        this.tcIpListGridContainer = "tcIpListGridContainer";
        this.tcIpListGridConfig = this.getIpListGridConfig(this.vari);
        if (this.traceableconfigurationdomain.manageIndenturedListsData) {
            this.traceableConfigIpList = this.traceableconfigurationdomain.manageIndenturedListsData.ipList;
        }

        $scope.$on( 'tcManageIndentureRowChange', () => {
            this.traceableConfigIpList = this.traceableconfigurationdomain.manageIndenturedListsData.ipList;
        });
    }

    getIpListGridConfig ( vari ) {
        let self = this;
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getTcIpListGridColumns( vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        gridConfig.height = 580;
        let superOnContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            e.component.beginUpdate();
            superOnContentReady(e, true);
            $log.info('onContentReady', e);
            e.component.endUpdate();
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter' && gridDoubleClick(e)) {
                self.rowClicked(e.data);
            }
        };
        return gridConfig;
    }

    rowClicked(data) {
        if (data.ipsn) {
            this.moveToRelatedScreenOnGridClick(data.ipsn, "IP");
        }
    }

    getTcIpListGridColumns(lang) {
        return [
            {
                "alignment": "center",
                "dataField": 'dateInsp',
                "dataType":  'date',
                "caption":   lang.DATE_INSPECTION_STARTED
            },
            {
                "alignment": "center",
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": "center",
                "dataField": 'partNumber',
                "caption":   lang.PART_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'partDesc',
                "caption":   lang.PART_DESCRIPTION
            },
            {
                "alignment": "center",
                "dataField": 'partRevision',
                "caption":   lang.PART_REVISION
            },
            {
                "alignment": "center",
                "dataField": 'partCriticalityCode',
                "caption":   lang.PART_CRITICALITY_CODE
            },
            {
                "alignment": "center",
                "dataField": 'partCriticalityDesc',
                "caption":   lang.PART_CRITICALITY_DESC
            },
            {
                "alignment": "center",
                "dataField": 'operationCode',
                "caption":   lang.OPERATION_CODE
            },
            {
                "alignment": "center",
                "dataField": 'stepOrder',
                "caption":   lang.STEP_ORDER
            },
            {
                "alignment": "center",
                "dataField": 'stepOrderSub',
                "caption":   lang.SUB_STEP_ORDER
            },
            {
                "alignment": "center",
                "dataField": 'programCode',
                "caption":   lang.PROGRAM_CODE
            },
            {
                "alignment": "center",
                "dataField": 'workCenter',
                "caption":   lang.WORK_CENTER
            },
            {
                "alignment": "center",
                "dataField": 'lotQty',
                "caption":   lang.INSPQTY
            },
            {
                "alignment": "center",
                "dataField": 'commRefNum',
                "caption":   lang.COMMODITY_CODE
            },
            {
                "alignment": "center",
                "dataField": 'orderDate',
                "dataType":  'date',
                "caption":   lang.DATE_RELEASED
            },
            {
                "alignment": "center",
                "dataField": 'dueDate',
                "dataType":  'date',
                "caption":   lang.DATE_COMPLETE_SCHED
            },
            {
                "alignment": "center",
                "dataField": 'location',
                "caption":   lang.LOCATION_CODE
            },
            {
                "alignment": "center",
                "dataField": 'project',
                "caption":   lang.PROJECT
            },
            {
                "alignment": "center",
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": "center",
                "dataField": 'factoryCode',
                "caption":   lang.FACTORY_CODE
            },
            {
                "alignment": "center",
                "dataField": 'drawingRev',
                "caption":   lang.DRAWING_REVISION
            },
            {
                "alignment": "center",
                "dataField": 'iptype',
                "caption":   lang.INSPECTION_TYPE
            },
            {
                "alignment": "center",
                "dataField": 'partGroup',
                "caption":   lang.PART_GROUP
            },
            {
                "alignment": "center",
                "dataField": 'qtyAccepted',
                "caption":   lang.QUANTITY_ACCEPTED
            },
            {
                "alignment": "center",
                "dataField": 'qtyScrap',
                "caption":   lang.QUANTITY_SCRAPPED
            },
            {
                "alignment": "center",
                "dataField": 'qtyMrb',
                "caption":   lang.QUANTITY_NCR
            },
            {
                "alignment": "center",
                "dataField": 'country',
                "caption":   lang.COUNTRY_ORIGIN
            },
            {
                "alignment": "center",
                "dataField": 'dateCompleted',
                "dataType":  'date',
                "caption":   lang.DATE_INSP_COMPLETE
            },
            {
                "alignment": "center",
                "dataField": 'hostOrderNumber',
                "caption":   lang.HOST_ORDER_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'ipsn',
                "caption":   lang.IPSN
            },
            {
                "alignment": "center",
                "dataField": 'inspStatus',
                "caption":   lang.STATUS
            },
            {
                "alignment": "center",
                "dataField": 'currentOperation',
                "caption":   lang.CURRENT_OPERATION
            },
            {
                "alignment": "center",
                "dataField": 'currentOperDesc',
                "caption":   lang.DESCRIPTION
            },
            {
                "alignment": "center",
                "dataField": 'drawingNumber',
                "caption":   lang.DRAWING_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'supplierPartNumber',
                "caption":   lang.SUPPLIER_PART_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'mfgProcessRef',
                "caption":   lang.MFG_PROCESS_REF
            },
            {
                "alignment": "center",
                "dataField": 'mfgPartNumber',
                "caption":   lang.MFG_PART_NUMBER
            },
            {
                "alignment": "center",
                "dataField": 'partPlanner',
                "caption":   lang.PLANNER
            },
            {
                "alignment": "center",
                "dataField": 'isKeyDataModified',
                "caption":   lang.KEY_DATA_MOD
            },
            {
                "alignment": "center",
                "dataField": 'checkedOut',
                "caption":   lang.CHECKED_OUT
            },
            {
                "alignment": "center",
                "dataField": 'checkedOutBy',
                "caption":   lang.CHECKED_OUT_BY
            },
            {
                "alignment": "center",
                "dataField": 'copiedOffline',
                "caption":   lang.COPIED_OFFLINE
            },
            {
                "alignment": "center",
                "dataField": 'warehouse',
                "caption":   lang.WAREHOUSE
            },
            {
                "alignment": "center",
                "dataField": 'reinspect',
                "caption":   lang.REINSPECTION
            },
            {
                "alignment": "center",
                "dataField": 'startedBy',
                "caption":   lang.STARTED_BY
            },
            {
                "alignment": "center",
                "dataField": 'inspBy',
                "caption":   lang.INSPECTED_BY
            },
            {
                "alignment": "center",
                "dataField": 'fracasIdentifier',
                "caption":   lang.FRACAS_IDENTIFIER
            },
            {
                "alignment": "center",
                "dataField": 'productGroup',
                "caption":   lang.PRODUCT_GROUP
            },
            {
                "alignment": "center",
                "dataField": 'productSubgroup',
                "caption":   lang.PRODUCT_SUB_GROUP
            },
            {
                "alignment": "center",
                "dataField": 'workSupervisor',
                "caption":   lang.WORK_SUPERVISOR
            },
            {
                "alignment": "center",
                "dataField": 'salesOrderNumber',
                "caption":   lang.SALES_ORDER_NUM
            },
            {
                "alignment": "center",
                "dataField": 'salesOrderLineNumber',
                "caption":   lang.SALES_ORDER_LINE
            },
            {
                "alignment": "center",
                "dataField": 'customerNumber',
                "caption":   lang.CUSTOMER_NUM
            },
            {
                "alignment": "center",
                "dataField": 'hostOrganization',
                "caption":   lang.HOST_ORGANIZATION
            },
            {
                "alignment": "center",
                "dataField": 'typeCode',
                "caption":   lang.INSPECTION_TYPE
            }
        ];
    }
}

export default TcManageIndentureIpController;
