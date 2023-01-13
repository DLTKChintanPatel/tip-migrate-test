// LINT_TAG F96457B642990AD23939282FA45B0541210CF97EFBBBD56FEF42943700F168A2
'use strict';

class woListService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getListGridColumns(lang, isBUOracleERPIntegrated) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'workOrder',
                "caption":   lang.WORK_ORDER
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
                "dataField": 'orderQty',
                "caption":   lang.ORDER_QTY
            },
            {
                "alignment":          'center',
                "dataField":          'workOrderStatus',
                "caption":            lang.WO_STATUS,
                //This function will be reformed to a util in migration time
                "calculateCellValue": function (data) {
                    switch (data.workOrderStatus) {
                        case "REL":
                            return lang.RELEASED;
                        case "WIP":
                            return lang.STARTED;
                        case "CMP":
                            return lang.COMPLETE;
                        case "CLS":
                            return lang.CANCELLED;
                        default:
                            return "";
                    }
                },
            },
            {
                "alignment": 'center',
                "dataField": 'priority',
                "caption":   lang.SFE_PRIORITY
            },
            {
                "alignment": 'center',
                "dataField": 'woPriority',
                "caption":   lang.WORK_ORDER_PRIORITY
            },
            {
                "alignment": 'center',
                "dataField": 'adddate',
                "dataType":  'date',
                "caption":   lang.DATE_ADDED_TO_SYSTEM
            },
            {
                "alignment": 'center',
                "dataField": 'jobdate',
                "dataType":  'date',
                "caption":   lang.DATE_RELEASED
            },
            {
                "alignment": 'center',
                "dataField": 'schCompleteDate',
                "dataType":  'date',
                "caption":   lang.DATE_COMPLETE_SCHED
            },
            {
                "alignment": 'center',
                "dataField": 'snPattern',
                "caption":   lang.SN_PATTERN_FORMAT
            },
            {
                "alignment": 'center',
                "dataField": 'project',
                "caption":   lang.PROJECT
            },
            {
                "alignment": 'center',
                "dataField": 'contract',
                "caption":   lang.CONTRACT
            },
            {
                "alignment": 'center',
                "dataField": 'planner',
                "caption":   lang.PLANNER
            },
            {
                "alignment": 'center',
                "dataField": 'subjobNum',
                "caption":   lang.SUB_JOB_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'customerId',
                "caption":   lang.CUSTOMER
            },
            {
                "alignment": 'center',
                "dataField": 'woOffset',
                "caption":   lang.WORKORDER_OFFSET
            },
            {
                "alignment": 'center',
                "dataField": 'workOrderType',
                "caption":   lang.WORK_ORDER_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'configEffDate',
                "caption":   lang.CONF_EFFECTIVE_DATE
            },
            {
                "alignment": 'center',
                "dataField": 'bomConfigId',
                "caption":   lang.BOM_CONF_ID
            },
            {
                "alignment": 'center',
                "dataField": 'productGroup',
                "caption":   lang.PRODUCT_GROUP
            },
            {
                "alignment": 'center',
                "dataField": 'productSubgroup',
                "caption":   lang.PRODUCT_SUB_GROUP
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
                "dataField": 'templateRouteCodeUsed',
                "caption":   lang.ROUTING_TEMPLATE_USED
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouteRevUsed',
                "caption":   lang.ROUTE_TEMPLATE_REV
            },
            {
                "alignment": 'center',
                "dataField": 'routeType',
                "caption":   lang.ROUTING_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'templateRouteNumberUsed',
                "caption":   lang.ROUTE_TEMPLATE_NUM
            },
            {
                "alignment": 'center',
                "dataField": 'woRoutingTemplate',
                "caption":   lang.WORK_ORDER_TEMPLATE_USED
            },
            {
                "alignment": 'center',
                "dataField": 'woRoutingTemplateRev',
                "caption":   lang.WO_TEMPLATE_REV
            },
            {
                "alignment": 'center',
                "dataField": '', // FInd value
                "caption":   lang.ROUTING_HEADER_REVISED
            },
            {
                "alignment": 'center',
                "dataField": '', //Find Value
                "caption":   lang.ROUTE_REV_DATE
            },
            {
                "alignment": 'center',
                "dataField": '', //Find Value
                "caption":   lang.ROUTE_REV_BY
            },
            {
                "alignment": 'center',
                "dataField": 'mrpRouteRev',
                "caption":   lang.MRP_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'acctClassCode',
                "caption":   lang.ACCT_CLASS_CODE
            },
            {
                "alignment": 'center',
                "dataField": 'repairNumber',
                "caption":   lang.REPAIR_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'hostOrganization',
                "caption":   lang.ORGANIZATION
            },
            {
                "alignment": 'center',
                "dataField": 'routingFromHost',
                "caption":   lang.FROM_HOST
            },
            {
                "alignment": 'center',
                "dataField": 'warehouse',
                "caption":   lang.WAREHOUSE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            },
            {
                "alignment": 'center',
                "dataField": 'planNumber',
                "caption":   lang.PLAN_NUMBER
            },
            {
                "alignment": 'center',
                "dataField": 'planRevision',
                "caption":   lang.PLAN_REVISION
            },
            {
                "alignment": 'center',
                "dataField": 'alternate',
                "caption":   lang.ALTERNATE
            },
            {
                "alignment": 'center',
                "dataField": 'lotCode',
                "caption":   lang.LOT_CODE,
            },
            {
                "alignment": 'center',
                "dataField": 'projectPriorityRating',
                "caption":   lang.PROJECT_PRIORITY_RATING
            },
            {
                "alignment": 'center',
                "dataField": 'prioritySequence',
                "caption":   lang.PRIORITY_SEQ
            },
            {
                "alignment": 'center',
                "dataField": 'hostWorkOrderPriority',
                "caption":   lang.HOST_WORK_ORDER_PRIORITY
            },
            {
                "alignment": 'center',
                "dataField": 'bldInvtAbbrv',
                "caption":   lang.DEFAULT_BUILD
            },
            {
                "alignment": 'center',
                "dataField": 'sasyInvtAbbrv',
                "caption":   lang.SUBASSEMBLY
            },
            {
                "alignment": 'center',
                "dataField": 'rmInvtAbbrv',
                "caption":   lang.RAW_MATERIAL
            },
            {
                "alignment": 'center',
                "dataField": 'csInvtAbbrv',
                "caption":   lang.COMMON_STOCK
            },
            {
                "alignment": 'center',
                "dataField": 'bldProjAbbvr',
                "caption":   lang.PROJECT_ABBREV
            }
        ];
        if (!isBUOracleERPIntegrated) {
            columns.push({
                "alignment": 'center',
                "dataField": 'routeReleased',
                "caption":   lang.ROUTING_RELEASED
            });
        }

        return columns;
    }

    massUpdateWorkOrderSfePriority(params) {
        return this.dataService.massUpdateWorkOrderSfePriority(params).then(result => result.data);
    }

    static factory ( dataService ) {
        return new woListService( dataService );
    }
}

woListService.factory.$inject = [ 'dataService' ];
export default woListService;
