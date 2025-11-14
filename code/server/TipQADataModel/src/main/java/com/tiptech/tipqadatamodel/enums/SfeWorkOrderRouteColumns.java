package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum SfeWorkOrderRouteColumns {
    workOrder(Map.of("dbName", "WO", "columnName1", "WORK_ORDER", "dataType", "string")),
    partNumber(Map.of("dbName", "WO", "columnName1", "PART_NUMBER", "dataType", "string")),
    partRevision(Map.of("dbName", "WO", "columnName1", "PART_REVISION", "dataType", "string")),
    workOrderStatus(Map.of("dbName", "WO", "columnName1", "WORK_ORDER_STATUS", "dataType", "string")),
    priority(Map.of("dbName", "WO", "columnName1", "PRIORITY", "dataType", "string")),
    snPattern(Map.of("dbName", "WO", "columnName1", "SN_PATTERN", "dataType", "string")),
    adddate(Map.of("dbName", "WO", "columnName1", "ADDDATE", "dataType", "date")),
    jobdate(Map.of("dbName", "WO", "columnName1", "JOBDATE", "dataType", "date")),
    project(Map.of("dbName", "WO", "columnName1", "PROJECT", "dataType", "string")),
    contract(Map.of("dbName", "WO", "columnName1", "CONTRACT", "dataType", "string")),
    schCompleteDate(Map.of("dbName", "WO", "columnName1", "SCH_COMPLETE_DATE", "dataType", "date")),
    planner(Map.of("dbName", "WO", "columnName1", "PLANNER", "dataType", "string")),
    subjobNum(Map.of("dbName", "WO", "columnName1", "SUBJOB_NUM", "dataType", "string")),
    customerId(Map.of("dbName", "WO", "columnName1", "CUSTOMER_ID", "dataType", "string")),
    woOffset(Map.of("dbName", "WO", "columnName1", "WO_OFFSET", "dataType", "number")),
    partStdCost(Map.of("dbName", "WO", "columnName1", "PART_STD_COST", "dataType", "number")),
    actualCost(Map.of("dbName", "WO", "columnName1", "ACTUAL_COST", "dataType", "number")),
    totalIncurredCost(Map.of("dbName", "WO", "columnName1", "TOTAL_INCURRED_COST", "dataType", "number")),
    workOrderType(Map.of("dbName", "WO", "columnName1", "WORK_ORDER_TYPE", "dataType", "string")),
    acctClassCode(Map.of("dbName", "WO", "columnName1", "ACCT_CLASS_CODE", "dataType", "string")),
    configEffDate(Map.of("dbName", "WO", "columnName1", "CONFIG_EFF_DATE", "dataType", "date")),
    bomConfigId(Map.of("dbName", "WO", "columnName1", "BOM_CONFIG_ID", "dataType", "string")),
    productGroup(Map.of("dbName", "WO", "columnName1", "PRODUCT_GROUP", "dataType", "string")),
    productSubgroup(Map.of("dbName", "WO", "columnName1", "PRODUCT_SUBGROUP", "dataType", "string")),
    fracasIdentifier(Map.of("dbName", "WO", "columnName1", "FRACAS_IDENTIFIER", "dataType", "string")),
    workSupervisor(Map.of("dbName", "WO", "columnName1", "WORK_SUPERVISOR", "dataType", "string")),
    templateRouterCodeUsed(Map.of("dbName", "WO", "columnName1", "TEMPLATE_ROUTE_CODE_USED", "dataType", "string")),
    templateRouteRevUsed(Map.of("dbName", "WO", "columnName1", "TEMPLATE_ROUTE_REV_USED", "dataType", "number")),
    templateRouteNumberUsed(Map.of("dbName", "WO", "columnName1", "TEMPLATE_ROUTE_NUMBER_USED", "dataType", "number")),
    woRoutingTemplate(Map.of("dbName", "WO", "columnName1", "WO_ROUTING_TEMPLATE", "dataType", "string")),
    woRoutingTemplateRev(Map.of("dbName", "WO", "columnName1", "WO_ROUTING_TEMPLATE_REV", "dataType", "number")),
    whoModifiedRouting(Map.of("dbName", "WO", "columnName1", "WHO_MODIFIED_ROUTING", "dataType", "string")),
    dateModifiedRouting(Map.of("dbName", "WO", "columnName1", "DATE_MODIFIED_ROUTING", "dataType", "date")),
    routingFromHost(Map.of("dbName", "WO", "columnName1", "ROUTING_FROM_HOST", "dataType", "string")),
    mrpRouteRev(Map.of("dbName", "WO", "columnName1", "MRP_ROUTE_REV", "dataType", "string")),
    repairNumber(Map.of("dbName", "WO", "columnName1", "REPAIR_NUMBER", "dataType", "string")),
    routeType(Map.of("dbName", "WO", "columnName1", "ROUTE_TYPE", "dataType", "string")),
    routeReleased(Map.of("dbName", "WO", "columnName1", "ROUTE_RELEASED", "dataType", "string")),
    partDesc(Map.of("dbName", "WO", "columnName1", "PART_DESC", "dataType", "string")),
    lotCode(Map.of("dbName", "WO", "columnName1", "LOT_CODE", "dataType", "string")),
    projectPriorityRating(Map.of("dbName", "WO", "columnName1", "PRIORITY_RATING", "dataType", "string")),
    prioritySequence(Map.of("dbName", "WO", "columnName1", "PRIORITY_SEQUENCE", "dataType", "number")),
    hostWorkOrderPriority(Map.of("dbName", "WO", "columnName1", "HOST_WORK_ORDER_PRIORITY", "dataType", "number")),
    projectDesc(Map.of("dbName", "WO", "columnName1", "PROJECT_DESC", "dataType", "string")),
    nextOperation(Map.of("dbName", "WO", "columnName1", "NEXT_OPERATION", "dataType", "string")),
    lastOperation(Map.of("dbName", "WO", "columnName1", "LAST_OPERATION", "dataType", "string")),
    nextStepOrder(Map.of("dbName", "WO", "columnName1", "NEXT_OPERATION_STEP_ORDER", "dataType", "number")),
    nextSubStepOrder(Map.of("dbName", "WO", "columnName1", "NEXT_OPERATION_STEP_ORDER_SUB", "dataType", "number")),

    // for Route Steps
    routeRev(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "ROUTE_REV", "dataType", "number")),
    lastStepOrder(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "STEP_ORDER", "dataType", "number")),
    businessUnit(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "BUSINESS_UNIT", "dataType", "string")),
    hostOrganization(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "HOST_ORGANIZATION", "dataType", "string")),
    lastSubStepOrder(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "STEP_ORDER_SUB", "dataType", "number")),
    planNumber(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "PLAN_NUMBER", "dataType", "number")),
    planRevision(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "PLAN_REVISION", "dataType", "number")),
    orderQty(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ORDER_QTY", "aliasName1", "WORK_ORDER_QTY",  "dataType", "number")),
    openNcCount(Map.of("dbName", "onc", "columnName1", "OPEN_COUNT", "aliasName1", "OPEN_NC_COUNT", "dataType", "number")),
    nextWorkCenter(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "NEXT_WORK_CENTER", "dataType", "string")),
    altOperation(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "ALT_OPERATION", "dataType", "string")),
    dateModifiedStep(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "DATE_MODIFIED_STEP", "dataType", "date")),
    deptCode(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "DEPT_CODE", "dataType", "string")),
    mfgPercentageCmplt(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "MFG_PCT_COMPLETE", "dataType", "number")),
    opControlInspection(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OP_CONTROL_INSPECTION", "dataType", "string")),
    opControlManufacturing(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OP_CONTROL_MANUFACTURING", "dataType", "string")),
    opControlOsp(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OP_CONTROL_OSP", "dataType", "string")),
    opcodeRevision(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OPCODE_REVISION", "dataType", "number")),
    operationCode(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OPERATION_CODE", "dataType", "string")),
    operationDesc(Map.of("dbName", "G_OPERATION_HIST", "columnName1", "OPERATION_DESC", "dataType", "string")),
    operationHours(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OPERATION_HOURS", "dataType", "number")),
    operationStatus(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OPERATION_STATUS", "dataType", "string")),
    operator(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OPERATOR", "dataType", "string")),
    proccessCode(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "PROCESS_CODE", "dataType", "string")),
    qtyAccepted(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "QTY_ACCEPTED", "dataType", "number")),
    qtyMfg(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "QTY_MFG", "dataType", "number")),
    qtyNcr(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "QTY_NCR", "dataType", "number")),
    qtyScrap(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "QTY_SCRAP", "dataType", "number")),
    reworkStep(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "REWORK_STEP", "dataType", "string")),
    reworkType(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "REWORK_TYPE", "dataType", "string")),
    stepOrder(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "STEP_ORDER", "dataType", "number")),
    stepOrderDesc(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "STEP_ORDER_DESC", "dataType", "string")),
    stepOrderSub(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "STEP_ORDER_SUB", "dataType", "number")),
    stepQty(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "STEP_QTY", "dataType", "number")),
    whoModifiedStep(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "WHO_MODIFIED_STEP", "dataType", "string")),
    workCenter(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "WORK_CENTER", "dataType", "string")),
    dataCapture(Map.of("dbName", "ucr", "columnName1", "ENABLE_CUSTOM_DATA_CAPTURE", "dataType", "string")),
    batchNumber(Map.of("dbName", "sbr", "columnName1", "BATCH_NUMBER", "dataType", "string"));

    private final Map<String, String> columnMap;

    SfeWorkOrderRouteColumns(Map<String, String> columnMap) {
        this.columnMap = columnMap;
    }
    public Map<String, String> getColumnMap() {
        return columnMap;
    }

    public static Map<String, String> getMappedColumn(String key) {
        for (SfeWorkOrderRouteColumns field : SfeWorkOrderRouteColumns.values()) {
            if (field.name().equalsIgnoreCase(key)) {
                return field.getColumnMap();
            }
        }
        return null;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(Enum::name, SfeWorkOrderRouteColumns::getColumnMap));
    }
}
