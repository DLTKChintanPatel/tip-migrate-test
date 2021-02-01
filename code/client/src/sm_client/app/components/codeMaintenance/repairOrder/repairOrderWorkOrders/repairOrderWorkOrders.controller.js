// LINT_TAG 1CBFB60B95124259B643668A3A4B49112A540759A37ABF5C647F35A93284CDF8
'use strict';
import $log from 'hlog';
import RepairOrderController from '../repairOrder.controller';
import GridController from '../../../grid/grid.controller';
import { getGridInstance, initGridStateStoring, getToolBarConfig, gridDoubleClick } from '../../../grid/grid.controller';

class RepairOrderWorkOrdersController extends RepairOrderController {
    constructor(repairOrderWorkOrdersService, dataService, $state, repairorderdomain, $stateParams, $q, $scope, $location, $timeout, repairorderservice, messageDialogBoxService) {
        super('RepairOrderWorkOrdersController', repairOrderWorkOrdersService, dataService, $state, repairorderdomain, $stateParams, $q, $scope, messageDialogBoxService);
        this.scope = $scope;
        this.location = $location;
        this.$state = $state;
        this.fromState = $stateParams.fromState;
        this.repairOrderWorkOrdersService = repairOrderWorkOrdersService;
        this.parentScope = $scope.$parent.$parent.vm;
        this.repairOrderService = repairorderservice;
        this.domain = repairorderdomain;

        this.gridListContainer = this.enums.REPAIR_ORDER_WORK_ORDERS_LIST_GRID_CONTAINER;
        this.gridListGenericName = this.enums.REPAIR_ORDER_WORK_ORDERS_LIST_GENERIC_NAME;
        this.gridListConfig = this.getListGridConfigs(this);

        this.routingListGridData = [];
        if (this.domain.originalWorkOrdersGridData) {
            this.routingListGridData = this.domain.originalWorkOrdersGridData;
        }

        let self = this;

        $scope.$on( 'RECORD_CHANGED', function ( ) {
            self.updateGridRow();
        } );
        $scope.$on( 'DELETE_DATA', function ( ) {
            self.updateGridRow();
        } );
    }

    updateGridRow() {
        let dataGrid = getGridInstance( this.gridListContainer );
        this.routingListGridData = [];
        if (this.domain.originalWorkOrdersGridData) {
            this.routingListGridData = this.domain.originalWorkOrdersGridData;
        }
        dataGrid.selectRows(this.domain.currentSelectedWorkOrderRecord, false );
    }

    getListGridConfigs (self) {
        let gridConfig = new GridController().getGridDefaultConfig(); //Load default config from Grid Component
        gridConfig.columns = this.getListGridColumns( this.vari[0] );
        gridConfig.columnAutoWidth = true;
        gridConfig.wordWrapEnabled = true;
        gridConfig.editing = {
            "mode": 'row'
        };
        const defaultContentReady = gridConfig.onContentReady;
        gridConfig.onContentReady = ( e ) => {
            defaultContentReady(e);
            $log.info( 'onContentReady', e );
            var keys = e.component.getSelectedRowKeys();
            if (self.domain.originalWorkOrdersGridData.length > 0) {
                if ( keys.length == 0 && self.domain.currentSelectedWorkOrderRecord == null) {
                    e.component.selectRowsByIndexes( 0 );
                    self.domain.currentWorkOrderRecordIndex = 0;
                    self.domain.currentSelectedWorkOrderRecord = (self.domain.originalWorkOrdersGridData && self.domain.originalWorkOrdersGridData.length > 0) ? self.domain.originalWorkOrdersGridData[0] : {};
                } else {
                    e.component.selectRowsByIndexes(self.domain.originalWorkOrdersGridData.indexOf(self.domain.currentSelectedWorkOrderRecord));
                    self.domain.currentWorkOrderRecordIndex = self.domain.originalWorkOrdersGridData.indexOf(self.domain.currentSelectedWorkOrderRecord);
                    self.domain.currentSelectedWorkOrderRecord = self.domain.originalWorkOrdersGridData[self.domain.originalWorkOrdersGridData.indexOf(self.domain.currentSelectedWorkOrderRecord)];
                }
            }
        };
        gridConfig.onSelectionChanged = ( e ) => {
            $log.info( 'onSelectionChanged', e );
            self.domain.currentWorkOrderRecordIndex = self.domain.originalWorkOrdersGridData.indexOf(e.selectedRowsData[0]);
            self.domain.currentSelectedWorkOrderRecord = self.domain.originalWorkOrdersGridData[self.domain.originalWorkOrdersGridData.indexOf(e.selectedRowsData[0])];
        };
        gridConfig.onRowClick = ( e ) => {
            $log.info( 'onRowClick', e );
            if (e.data && e.rowType != 'group' && e.rowType != 'groupFooter') {
                self.domain.currentWorkOrderRecordIndex = self.domain.originalWorkOrdersGridData.indexOf(e.data);
                self.domain.currentSelectedWorkOrderRecord = e.data;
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
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
            },
            {
                "alignment": 'center',
                "dataField": 'subjobNum',
                "caption":   lang.SUBJOB_NUMBER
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
                "dataField": 'snPattern',
                "caption":   lang.SN_PATTERN_FORMAT
            },
            {
                "alignment": 'center',
                "dataField": 'adddate',
                "caption":   lang.DATE_ADDED_TO_SYSTEM
            },
            {
                "alignment": 'center',
                "dataField": 'jobdate',
                "caption":   lang.DATE_RELEASED
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'orderQty',
                "caption":   lang.ORDER_QUANTITY
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "caption":   lang.PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'schCompleteDate',
                "caption":   lang.DATE_COMPLETE_SCHED
            },
            {
                "alignment": 'center',
                "dataField": 'customerId',
                "caption":   lang.CUSTOMER_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'priority',
                "caption":   lang.WORKORDER_PRIORITY
            },
            {
                "alignment": 'center',
                "dataField": 'woOffset',
                "caption":   lang.WORKORDER_OFFSET
            },
            // {
            //     "alignment": 'center',
            //     "dataField": 'workOrderStatus',
            //     "caption":   lang.WORK_ORDER_STATUS
            // },
            {
                "alignment": 'center',
                "dataField": 'configEffDate',
                "caption":   lang.CONFIGURATION_EFFECTIVE_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'bomConfigId',
                "caption":   lang.BOM_CONFIGURATION_ID
            },
            {
                "alignment": 'center',
                "dataField": 'partStdCost',
                "caption":   lang.PART_STANDARD_COST
            },
            {
                "alignment": 'center',
                "dataField": 'actualCost',
                "caption":   lang.ACTUAL_COST
            },
            {
                "alignment": 'center',
                "dataField": 'totalIncurredCost',
                "caption":   lang.TOTAL_INCUR_COST
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderType',
                "caption":   lang.WORK_ORDER_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'acctClassCode',
                "caption":   lang.ACCT_CLASS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'productGroup',
                "caption":   lang.PRODUCT_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'productSubgroup',
                "caption":   lang.PROD_SUB_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'fracasIdentifier',
                "caption":   lang.FRACAS_IDENTIFIER
            },
            {
                "alignment": 'center',
                "dataField": 'workSupervisor',
                "caption":   lang.WORK_SUPERVISOR
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouterCodeUsed',
                "caption":   lang.ROUTE_TEMPLATE_USED
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouteRevUsed',
                "caption":   lang.ROUTE_TEMPLATE_REV
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'woRoutingTemplate',
                "caption":   lang.WO_TEMPLATE_USED
            },
            {
                "alignment": 'center',
                "dataField": 'woRoutingTemplateRev',
                "caption":   lang.WO_TEMPLATE_REV
            },
            {
                "alignment": 'center',
                "dataField": 'routeRev',
                "caption":   lang.ROUTE_HEADER_REV
            },
            {
                "alignment": 'center',
                "dataField": 'whoModifiedRouting',
                "caption":   lang.ROUTE_REV_BY
            },
            {
                "alignment": 'center',
                "dataField": 'dateModifiedRouting',
                "caption":   lang.ROUTE_REV_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'routingFromHost',
                "caption":   lang.ROUTING_FROM_HOST
            },
            {
                "alignment": 'center',
                "dataField": 'mrpRouteRev',
                "caption":   lang.MRP_REVISION
            },
            // {
            //     alignment: 'center',
            //     dataField: 'contract',
            //     caption: lang.CONTRACT
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'templateRouteNumberUsed',
            //     caption: lang.ROUTE_TEMPLATE_NUM
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'repairNumber',
            //     caption: lang.REPAIR_NUMBER
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'hostOrganization',
            //     caption: lang.ORGANIZATION
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'routeType',
            //     caption: lang.ROUTING_TYPE
            // },
            // {
            //     alignment: 'center',
            //     dataField: 'routeReleased',
            //     caption: lang.ROUTE_RELEASED
            // }
        ];
        return columns;
    }
}

export default RepairOrderWorkOrdersController;
