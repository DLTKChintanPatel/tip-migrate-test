package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum WorkOrderRecordColumns {
    workOrder(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER", "dataType", "string")),
    partNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PART_NUMBER", "dataType", "string")),
    partRevision(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PART_REVISION", "dataType", "string")),
    workOrderStatus(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER_STATUS", "dataType", "string")),
    priority(Map.of("dbName", "SFE_PRIORITY", "columnName1", "PRIORITY", "dataType", "string")),
    snPattern(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "SN_PATTERN", "dataType", "string")),
    adddate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ADDDATE", "dataType", "date")),
    jobdate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "JOBDATE", "dataType", "date")),
    project(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PROJECT", "dataType", "string")),
    contract(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CONTRACT", "dataType", "string")),
    orderQty(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ORDER_QTY", "dataType", "number")),
    schCompleteDate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "SCH_COMPLETE_DATE", "dataType", "date")),
    planner(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLANNER", "dataType", "string")),
    subjobNum(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "SUBJOB_NUM", "dataType", "string")),
    customerId(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CUSTOMER_ID", "dataType", "string")),
    woOffset(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WO_OFFSET", "dataType", "number")),
    partStdCost(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PART_STD_COST", "dataType", "number")),
    actualCost(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ACTUAL_COST", "dataType", "number")),
    totalIncurredCost(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TOTAL_INCURRED_COST", "dataType", "number")),
    workOrderType(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER_TYPE", "dataType", "string")),
    acctClassCode(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ACCT_CLASS_CODE", "dataType", "string")),
    configEffDate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CONFIG_EFF_DATE", "dataType", "date")),
    bomConfigId(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "BOM_CONFIG_ID", "dataType", "string")),
    productGroup(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PRODUCT_GROUP", "dataType", "string")),
    productSubgroup(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PRODUCT_SUBGROUP", "dataType", "string")),
    fracasIdentifier(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "FRACAS_IDENTIFIER", "dataType", "string")),
    workSupervisor(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_SUPERVISOR", "dataType", "string")),
    templateRouterCodeUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTE_CODE_USED", "dataType", "string")),
    templateRouteRevUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTE_REV_USED", "dataType", "number")),
    templateRouteNumberUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTE_NUMBER_USED", "dataType", "number")),
    woRoutingTemplate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WO_ROUTING_TEMPLATE", "dataType", "string")),
    woRoutingTemplateRev(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WO_ROUTING_TEMPLATE_REV", "dataType", "number")),
    routeRev(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTE_REV", "dataType", "number")),
    whoModifiedRouting(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WHO_MODIFIED_ROUTING", "dataType", "string")),
    dateModifiedRouting(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "DATE_MODIFIED_ROUTING", "dataType", "date")),
    routingFromHost(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTING_FROM_HOST", "dataType", "string")),
    mrpRouteRev(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "MRP_ROUTE_REV", "dataType", "string")),
    repairNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "REPAIR_NUMBER", "dataType", "string")),
    hostOrganization(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "HOST_ORGANIZATION", "dataType", "string")),
    businessUnit(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "BUSINESS_UNIT", "dataType", "string")),
    routeType(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTE_TYPE", "dataType", "string")),
    routeReleased(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTE_RELEASED", "dataType", "string")),
    partIsOnHold(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_IS_ON_HOLD", "dataType", "string")),
    partDesc(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_DESC", "dataType", "string")),
    workOrderNoteMtsn(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER_NOTE_MTSN", "dataType", "number")),
    rStatus(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "R_STATUS", "dataType", "string")),
    traceBySerialNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "TRACE_BY_SERIAL_NUMBER", "dataType", "string")),
    woSerialCount(Map.of("dbName", "sc", "columnName1", "WO_SERIAL_COUNT", "dataType", "number")),
    warehouse(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WAREHOUSE", "dataType", "string")),
    factoryCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "FACTORY_CODE", "dataType", "string")),
    planNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLAN_NUMBER", "dataType", "number")),
    planRevision(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLAN_REVISION", "dataType", "number")),
    attachmentGrp(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ATTACHMENT_GRP", "dataType", "number")),
    planApprovalStatus(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLAN_APPROVAL_STATUS", "dataType", "string")),
    partFamily(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_FAMILY", "dataType", "string")),
    projectId(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PROJECT_ID", "dataType", "number")),
    taskId(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TASK_ID", "dataType", "number")),
    planningGroup(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLANNING_GROUP", "dataType", "string")),
    task(Map.of("dbName", "G_PROJECT_TASK", "columnName1", "TASK_NAME", "dataType", "string")),
    alternate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ALTERNATE", "dataType", "string")),
    lotCode(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "LOT_CODE", "dataType", "string")),
    projectPriorityRating(Map.of("dbName", "G_PROJECT", "columnName1", "PRIORITY_RATING", "dataType", "string")),
    prioritySequence(Map.of("dbName", "SFE_WORK_ORDER_PRIORITY", "columnName1", "PRIORITY_SEQUENCE", "dataType", "number")),
    hostWorkOrderPriority(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "HOST_WORK_ORDER_PRIORITY", "dataType", "number")),
    changeEventNum(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CHANGE_EVENT_NUM", "dataType", "number")),
    holdStepOrder(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "HOLD_STEP_ORDER", "dataType", "number")),
    holdStepOrderSub(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "HOLD_STEP_ORDER_SUB", "dataType", "number")),
    shopFloorHeaderMtsn(Map.of("dbName", "G_MANUFACTURING_PLAN", "columnName1", "SHOP_FLOOR_HEADER_MTSN", "dataType", "number")),
    shopFloorHeaderAttachGrp(Map.of("dbName", "G_MANUFACTURING_PLAN", "columnName1", "SHOP_FLOOR_HEADER_ATTACH_GRP", "dataType", "number")),
    shopFloorHeaderEnable(Map.of("dbName", "G_MANUFACTURING_PLAN", "columnName1", "SHOP_FLOOR_HEADER_ENABLE", "dataType", "string")),
    routeNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTE_NUMBER", "dataType", "number")),
    projectDesc(Map.of("dbName", "G_PROJECT", "columnName1", "PROJECT_DESC", "dataType", "string")),
    nextOperation(Map.of("dbName", "sth", "columnName1", "NEXT_OPERATION", "dataType", "string")),
    lastOperation(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "LAST_OPERATION", "dataType", "string")),
    lastStepOrder(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "STEP_ORDER", "dataType", "number")),
    lastSubStepOrder(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "STEP_ORDER_SUB", "dataType", "number")),
    nextStepOrder(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "NEXT_OPERATION_STEP_ORDER", "dataType", "number")),
    nextSubStepOrder(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "NEXT_OPERATION_STEP_ORDER_SUB", "dataType", "number")),
    openNcCount(Map.of("dbName", "onc", "columnName1", "OPEN_COUNT", "aliasName1", "OPEN_NC_COUNT", "dataType", "number")),
    changeCommentsMtsn(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CHANGE_COMMENTS_MTSN", "dataType", "number")),
    attachGrpChangeComments(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ATTACH_GRP_CHANGE_COMMENTS", "dataType", "number")),
    nextWorkCenter(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "NEXT_WORK_CENTER", "dataType", "string"));

    private final Map<String, String> columnMap;

    WorkOrderRecordColumns(Map<String, String> columnMap) {
        this.columnMap = columnMap;
    }

    public Map<String, String> getColumnMap() {
        return columnMap;
    }

    public static Map<String, String> getMappedColumn(String key) {
        for (WorkOrderRecordColumns field : WorkOrderRecordColumns.values()) {
            if (field.name().equalsIgnoreCase(key)) {
                return field.getColumnMap();
            }
        }
        return null;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(Enum::name, WorkOrderRecordColumns::getColumnMap));
    }
}
