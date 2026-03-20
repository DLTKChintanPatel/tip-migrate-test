package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum SfeWorkOrderRecordColumns {
    workOrder(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER", "dataType", "string")),
    partNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PART_NUMBER", "dataType", "string")),
    partRevision(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PART_REVISION", "dataType", "string")),
    workOrderStatus(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER_STATUS", "dataType", "string")),
    priority(Map.of("dbName", "SFE_PRIORITY", "columnName1", "PRIORITY", "dataType", "string")),
    snPattern(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "SN_PATTERN", "dataType", "string")),
    adddate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ADDDATE", "dataType", "datetime")),
    jobdate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "JOBDATE", "dataType", "date", "skipDateConversion", "true")),
    project(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PROJECT", "dataType", "string")),
    contract(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CONTRACT", "dataType", "string")),
    orderQty(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ORDER_QTY", "dataType", "number")),
    schCompleteDate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "SCH_COMPLETE_DATE", "dataType", "date", "skipDateConversion", "true")),
    planner(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLANNER", "dataType", "string")),
    subjobNum(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "SUBJOB_NUM", "dataType", "string")),
    customerId(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CUSTOMER_ID", "dataType", "string")),
    woOffset(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WO_OFFSET", "dataType", "number")),
    partStdCost(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PART_STD_COST", "dataType", "number")),
    actualCost(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ACTUAL_COST", "dataType", "number")),
    totalIncurredCost(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TOTAL_INCURRED_COST", "dataType", "number")),
    workOrderType(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER_TYPE", "dataType", "string")),
    acctClassCode(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ACCT_CLASS_CODE", "dataType", "string")),
    configEffDate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CONFIG_EFF_DATE", "dataType", "date", "skipDateConversion", "true")),
    bomConfigId(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "BOM_CONFIG_ID", "dataType", "string")),
    productGroup(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PRODUCT_GROUP", "dataType", "string")),
    productSubgroup(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PRODUCT_SUBGROUP", "dataType", "string")),
    fracasIdentifier(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "FRACAS_IDENTIFIER", "dataType", "string")),
    workSupervisor(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_SUPERVISOR", "dataType", "string")),
    templateRouteCodeUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTE_CODE_USED", "dataType", "string")),
    templateRouteRevUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTE_REV_USED", "dataType", "number")),
    templateRouteNumberUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTE_NUMBER_USED", "dataType", "number")),
    workOrderTemplateUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER_TEMPLATE_USED", "dataType", "string")),
    woRoutingTemplateRev(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WO_ROUTING_TEMPLATE_REV", "dataType", "number")),
    auditTrailRevision(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "AUDIT_TRAIL_REVISION", "dataType", "number")),
    whoModifiedRouting(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WHO_MODIFIED_ROUTING", "dataType", "string")),
    dateModifiedRouting(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "DATE_MODIFIED_ROUTING", "dataType", "datetime")),
    routingFromHost(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTING_FROM_HOST", "dataType", "string")),
    routingRevision(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTING_REVISION", "dataType", "string")),
    repairNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "REPAIR_NUMBER", "dataType", "string")),
    hostOrganization(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "HOST_ORGANIZATION", "dataType", "string")),
    businessUnit(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "BUSINESS_UNIT", "dataType", "string")),
    routeType(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTE_TYPE", "dataType", "string")),
    routeReleased(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTE_RELEASED", "dataType", "string")),
    partDesc(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_DESC", "dataType", "string")),
    planNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLAN_NUMBER", "dataType", "number")),
    planRevision(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLAN_REVISION", "dataType", "number")),
    lotCode(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "LOT_CODE", "dataType", "string")),
    projectPriorityRating(Map.of("dbName", "G_PROJECT", "columnName1", "PRIORITY_RATING", "dataType", "string")),
    prioritySequence(Map.of("dbName", "SFE_WORK_ORDER_PRIORITY", "columnName1", "PRIORITY_SEQUENCE", "dataType", "number")),
    hostWorkOrderPriority(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "HOST_WORK_ORDER_PRIORITY", "dataType", "number")),
    projectDesc(Map.of("dbName", "G_PROJECT", "columnName1", "PROJECT_DESC", "dataType", "string")),
    nextOperation(Map.of("dbName", "SN_TRANS_HIST", "columnName1", "NEXT_OPERATION", "dataType", "string")),
    lastOperation(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "LAST_OPERATION", "dataType", "string")),
    lastStepOrder(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "STEP_ORDER", "aliasName1", "LAST_STEP_ORDER", "dataType", "number")),
    lastSubStepOrder(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "STEP_ORDER_SUB", "aliasName1", "LAST_STEP_ORDER_SUB", "dataType", "number")),
    nextStepOrder(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "NEXT_OPERATION_STEP_ORDER", "dataType", "number")),
    nextSubStepOrder(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "NEXT_OPERATION_STEP_ORDER_SUB", "dataType", "number")),
    openNcCount(Map.of("dbName", "onc", "columnName1", "OPEN_COUNT", "aliasName1", "OPEN_NC_COUNT", "dataType", "number")),
    nextWorkCenter(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "NEXT_WORK_CENTER", "dataType", "string"));

    private final Map<String, String> columnMap;

    SfeWorkOrderRecordColumns(Map<String, String> columnMap) {
        this.columnMap = columnMap;
    }

    public Map<String, String> getColumnMap() {
        return columnMap;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(Enum::name, SfeWorkOrderRecordColumns::getColumnMap));
    }
}
