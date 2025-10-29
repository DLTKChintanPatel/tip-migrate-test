package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum WorkOrderFindFromColumns {
    // Bug 2441819: Added dataType information for case-insensitive sorting support
    // Field types verified from GWorkOrders.java, GItemMaster.java, and GProject.java domain entities
    workOrder(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER", "dataType", "string")),
    partNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PART_NUMBER", "dataType", "string")),
    adddate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ADDDATE", "dataType", "date")),
    subjobNum(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "SUBJOB_NUM", "dataType", "string")),
    jobdate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "JOBDATE", "dataType", "date")),
    project(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PROJECT", "dataType", "string")),
    orderQty(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ORDER_QTY", "dataType", "number")),
    partRevision(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PART_REVISION", "dataType", "string")),
    planner(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLANNER", "dataType", "string")),
    schCompleteDate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "SCH_COMPLETE_DATE", "dataType", "date")),
    customerId(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CUSTOMER_ID", "dataType", "string")),
    woPriority(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WO_PRIORITY", "dataType", "number")),
    workOrderType(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER_TYPE", "dataType", "string")),
    businessUnit(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "BUSINESS_UNIT", "dataType", "string")),
    workSupervisor(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_SUPERVISOR", "dataType", "string")),
    routeReleased(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTE_RELEASED", "dataType", "string")),
    acctClassCode(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ACCT_CLASS_CODE", "dataType", "string")),
    contract(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CONTRACT", "dataType", "string")),
    productGroup(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PRODUCT_GROUP", "dataType", "string")),
    productSubgroup(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PRODUCT_SUBGROUP", "dataType", "string")),
    fracasIdentifier(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "FRACAS_IDENTIFIER", "dataType", "string")),
    warehouse(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WAREHOUSE", "dataType", "string")),
    factoryCode(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "FACTORY_CODE", "dataType", "string")),
    partDesc(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_DESC", "dataType", "string")),
    drawingNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "DRAWING_NUMBER", "dataType", "string")),
    unitOfMeasure(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "UNIT_OF_MEASURE", "dataType", "string")),
    partCriticalityCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_CRITICALITY_CODE", "dataType", "string")),
    mslLevel(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "MSL_LEVEL", "dataType", "string")),
    modelNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "MODEL_NUMBER", "dataType", "string")),
    commodityCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "COMM_REF_NUM", "dataType", "string")),
    partBuyer(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_BUYER", "dataType", "string")),
    partFamily(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_FAMILY", "dataType", "string")),
    priorityRating(Map.of("dbName", "G_PROJECT", "columnName1", "PRIORITY_RATING", "dataType", "string")),
    lotCode(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "LOT_CODE", "dataType", "string")),
    woSerialCount(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WO_SERIAL_COUNT", "dataType", "number")),
    routeNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTE_NUMBER", "dataType", "number")),
    templateRoutingSeqIdUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTING_SEQ_ID_USED", "dataType", "number")),
    templateRouteCodeUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTE_CODE_USED", "dataType", "string")),
    templateRouteRevUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTE_REV_USED", "dataType", "number")),
    planNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLAN_NUMBER", "dataType", "number")),
    planRevision(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLAN_REVISION", "dataType", "number")),
    woOffset(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WO_OFFSET", "dataType", "number")),
    routeType(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTE_TYPE", "dataType", "string")),
    projectId(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PROJECT_ID", "dataType", "number")),
    taskId(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TASK_ID", "dataType", "number")),
    planningGroup(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLANNING_GROUP", "dataType", "string")),
    hostOrganization(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "HOST_ORGANIZATION", "dataType", "string"));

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