package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum WorkOrderFindFromColumns {
    workOrder(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER")),
    partNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PART_NUMBER")),
    adddate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ADDDATE")),
    subjobNum(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "SUBJOB_NUM")),
    jobdate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "JOBDATE")),
    project(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PROJECT")),
    orderQty(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ORDER_QTY")),
    partRevision(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PART_REVISION")),
    planner(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLANNER")),
    schCompleteDate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "SCH_COMPLETE_DATE")),
    customerId(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CUSTOMER_ID")),
    woPriority(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WO_PRIORITY")),
    workOrderType(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER_TYPE")),
    businessUnit(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "BUSINESS_UNIT")),
    workSupervisor(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_SUPERVISOR")),
    routeReleased(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTE_RELEASED")),
    acctClassCode(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ACCT_CLASS_CODE")),
    contract(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CONTRACT")),
    productGroup(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PRODUCT_GROUP")),
    productSubgroup(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PRODUCT_SUBGROUP")),
    fracasIdentifier(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "FRACAS_IDENTIFIER")),
    warehouse(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WAREHOUSE")),
    factoryCode(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "FACTORY_CODE")),
    partDesc(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_DESC")),
    drawingNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "DRAWING_NUMBER")),
    unitOfMeasure(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "UNIT_OF_MEASURE")),
    partCriticalityCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_CRITICALITY_CODE")),
    mslLevel(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "MSL_LEVEL")),
    modelNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "MODEL_NUMBER")),
    commodityCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "COMM_REF_NUM")),
    partBuyer(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_BUYER")),
    partFamily(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_FAMILY")),
    priorityRating(Map.of("dbName", "G_PROJECT", "columnName1", "PRIORITY_RATING")),
    lotCode(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "LOT_CODE")),
    woSerialCount(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WO_SERIAL_COUNT")),
    routeNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTE_NUMBER")),
    templateRoutingSeqIdUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTING_SEQ_ID_USED")),
    templateRouteCodeUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTE_CODE_USED")),
    templateRouteRevUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTE_REV_USED")),
    planNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLAN_NUMBER")),
    planRevision(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLAN_REVISION")),
    woOffset(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WO_OFFSET")),
    routeType(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTE_TYPE")),
    projectId(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PROJECT_ID")),
    taskId(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TASK_ID")),
    planningGroup(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLANNING_GROUP")),
    hostOrganization(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "HOST_ORGANIZATION"));

    private Map<String, String> workOrderListColumnIndicator;

    private WorkOrderFindFromColumns(Map<String, String> workOrderListColumnIndicator) {
        this.workOrderListColumnIndicator = workOrderListColumnIndicator;
    }

    public Map<String, String> getWorkOrderListColumnIndicator() {
        return workOrderListColumnIndicator;
    }

    public static Map<String, String> getMappedColumn(String key) {
        for (WorkOrderFindFromColumns mapper : WorkOrderFindFromColumns.values()) {
            if (mapper.name().equalsIgnoreCase(key)) {
                return mapper.getWorkOrderListColumnIndicator();
            }
        }
        return null;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(
                        Enum::name,
                        WorkOrderFindFromColumns::getWorkOrderListColumnIndicator
                ));
    }
}