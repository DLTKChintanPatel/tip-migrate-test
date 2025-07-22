package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum ShopFloorWorkOrderRouteColumns {
    workOrder(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER")),
    partNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PART_NUMBER")),
    partRevision(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PART_REVISION")),
    workOrderStatus(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER_STATUS")),
    priority(Map.of("dbName", "SFE_PRIORITY", "columnName1", "PRIORITY")),
    snPattern(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "SN_PATTERN")),
    adddate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ADDDATE")),
    jobdate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "JOBDATE")),
    project(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PROJECT")),
    contract(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CONTRACT")),
    orderQty(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ORDER_QTY")),
    schCompleteDate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "SCH_COMPLETE_DATE")),
    planner(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLANNER")),
    subjobNum(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "SUBJOB_NUM")),
    customerId(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CUSTOMER_ID")),
    woOffset(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WO_OFFSET")),
    partStdCost(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PART_STD_COST")),
    actualCost(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ACTUAL_COST")),
    totalIncurredCost(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TOTAL_INCURRED_COST")),
    workOrderType(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER_TYPE")),
    acctClassCode(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ACCT_CLASS_CODE")),
    configEffDate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CONFIG_EFF_DATE")),
    bomConfigId(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "BOM_CONFIG_ID")),
    productGroup(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PRODUCT_GROUP")),
    productSubgroup(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PRODUCT_SUBGROUP")),
    fracasIdentifier(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "FRACAS_IDENTIFIER")),
    workSupervisor(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_SUPERVISOR")),
    templateRouterCodeUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTE_CODE_USED")),
    templateRouteRevUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTE_REV_USED")),
    templateRouteNumberUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTE_NUMBER_USED")),
    woRoutingTemplate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WO_ROUTING_TEMPLATE")),
    woRoutingTemplateRev(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WO_ROUTING_TEMPLATE_REV")),
    routeRev(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTE_REV")),
    whoModifiedRouting(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WHO_MODIFIED_ROUTING")),
    dateModifiedRouting(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "DATE_MODIFIED_ROUTING")),
    routingFromHost(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTING_FROM_HOST")),
    mrpRouteRev(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "MRP_ROUTE_REV")),
    repairNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "REPAIR_NUMBER")),
    hostOrganization(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "HOST_ORGANIZATION")),
    businessUnit(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "BUSINESS_UNIT")),
    routeType(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTE_TYPE")),
    routeReleased(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTE_RELEASED")),
    partIsOnHold(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_IS_ON_HOLD")),
    partDesc(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_DESC")),
    workOrderNoteMtsn(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER_NOTE_MTSN")),
    rStatus(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "R_STATUS")),
    traceBySerialNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "TRACE_BY_SERIAL_NUMBER")),
    woSerialCount(Map.of("dbName", "sc", "columnName1", "WO_SERIAL_COUNT")),
    warehouse(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WAREHOUSE")),
    factoryCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "FACTORY_CODE")),
    planNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLAN_NUMBER")),
    planRevision(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLAN_REVISION")),
    attachmentGrp(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ATTACHMENT_GRP")),
    planApprovalStatus(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLAN_APPROVAL_STATUS")),
    partFamily(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_FAMILY")),
    projectId(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PROJECT_ID")),
    taskId(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TASK_ID")),
    planningGroup(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLANNING_GROUP")),
    task(Map.of("dbName", "G_PROJECT_TASK", "columnName1", "TASK_NAME")),
    alternate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ALTERNATE")),
    lotCode(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "LOT_CODE")),
    projectPriorityRating(Map.of("dbName", "G_PROJECT", "columnName1", "PRIORITY_RATING")),
    prioritySequence(Map.of("dbName", "SFE_WORK_ORDER_PRIORITY", "columnName1", "PRIORITY_SEQUENCE")),
    hostWorkOrderPriority(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "HOST_WORK_ORDER_PRIORITY")),
    changeEventNum(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CHANGE_EVENT_NUM")),
    holdStepOrder(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "HOLD_STEP_ORDER")),
    holdStepOrderSub(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "HOLD_STEP_ORDER_SUB")),
    shopFloorHeaderMtsn(Map.of("dbName", "G_MANUFACTURING_PLAN", "columnName1", "SHOP_FLOOR_HEADER_MTSN")),
    shopFloorHeaderAttachGrp(Map.of("dbName", "G_MANUFACTURING_PLAN", "columnName1", "SHOP_FLOOR_HEADER_ATTACH_GRP")),
    shopFloorHeaderEnable(Map.of("dbName", "G_MANUFACTURING_PLAN", "columnName1", "SHOP_FLOOR_HEADER_ENABLE")),
    routeNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTE_NUMBER")),
    projectDesc(Map.of("dbName", "G_PROJECT", "columnName1", "PROJECT_DESC")),
    nextOperation(Map.of("dbName", "sth", "columnName1", "NEXT_OPERATION")),
    lastOperation(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "LAST_OPERATION")),
    lastStepOrder(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "STEP_ORDER")),
    lastSubStepOrder(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "STEP_ORDER_SUB")),
    nextStepOrder(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "NEXT_OPERATION_STEP_ORDER")),
    nextSubStepOrder(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "NEXT_OPERATION_STEP_ORDER_SUB")),
    openNcCount(Map.of("dbName", "onc", "columnName1", "OPEN_COUNT")),
    changeCommentsMtsn(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "CHANGE_COMMENTS_MTSN")),
    attachGrpChangeComments(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ATTACH_GRP_CHANGE_COMMENTS")),
    nextWorkCenter(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "NEXT_WORK_CENTER")),

    // for Route Steps
    altOperation(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "ALT_OPERATION")),
    dateModifiedStep(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "DATE_MODIFIED_STEP")),
    deptCode(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "DEPT_CODE")),
    mfgPercentageCmplt(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "MFG_PCT_COMPLETE")),
    opControlInspection(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OP_CONTROL_INSPECTION")),
    opControlManufacturing(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OP_CONTROL_MANUFACTURING")),
    opControlOsp(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OP_CONTROL_OSP")),
    opcodeRevision(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OPCODE_REVISION")),
    operationCode(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OPERATION_CODE")),
    operationDesc(Map.of("dbName", "G_OPERATION_HIST", "columnName1", "OPERATION_DESC")),
    operationHours(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OPERATION_HOURS")),
    operationStatus(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OPERATION_STATUS")),
    operator(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OPERATOR")),
    proccessCode(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "PROCESS_CODE")),
    qtyAccepted(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "QTY_ACCEPTED")),
    qtyMfg(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "QTY_MFG")),
    qtyNcr(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "QTY_NCR")),
    qtyScrap(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "QTY_SCRAP")),
    reworkStep(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "REWORK_STEP")),
    reworkType(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "REWORK_TYPE")),
    stepOrder(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "STEP_ORDER")),
    stepOrderDesc(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "STEP_ORDER_DESC")),
    stepOrderSub(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "STEP_ORDER_SUB")),
    stepQty(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "STEP_QTY")),
    whoModifiedStep(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "WHO_MODIFIED_STEP")),
    workCenter(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "WORK_CENTER"));

    private final Map<String, String> columnMap;

    ShopFloorWorkOrderRouteColumns(Map<String, String> columnMap) {
        this.columnMap = columnMap;
    }
    public Map<String, String> getColumnMap() {
        return columnMap;
    }

    public static Map<String, String> getMappedColumn(String key) {
        for (ShopFloorWorkOrderRouteColumns field : ShopFloorWorkOrderRouteColumns.values()) {
            if (field.name().equalsIgnoreCase(key)) {
                return field.getColumnMap();
            }
        }
        return null;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(Enum::name, ShopFloorWorkOrderRouteColumns::getColumnMap));
    }
}
