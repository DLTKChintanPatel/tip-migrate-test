package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum TraceableItemRecodColumns {
    workOrder(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "WORK_ORDER")),
    priority(Map.of("dbName", "SFE_PRIORITY", "columnName1", "PRIORITY")),
    prioritySequence(Map.of("dbName", "SFE_WORK_ORDER_PRIORITY", "columnName1", "PRIORITY_SEQUENCE")),
    schCompleteDate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "SCH_COMPLETE_DATE")),
    serialnum(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "SERIALNUM")),
    operator(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "OPERATOR")),
    opdatetime(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "OPDATETIME")),
    partNumber(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "PART_NUMBER")),
    partRevision(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "PART_REVISION")),
    lastOperation(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "LAST_OPERATION")),
    stepOrder(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "STEP_ORDER")),
    stepOrderSub(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "STEP_ORDER_SUB")),
    nextOperation(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "NEXT_OPERATION")),
    nextOperationStepOrder(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "NEXT_OPERATION_STEP_ORDER")),
    nextOperationStepOrderSub(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "NEXT_OPERATION_STEP_ORDER_SUB")),
    workCenter(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "WORK_CENTER")),
    factoryCode(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "FACTORY_CODE")),
    locateCode(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "LOCATE_CODE")),
    passFail(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "PASS_FAIL")),
    ncsn(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "NCSN")),
    revision(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "REVISION")),
    whoModified(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "WHO_MODIFIED")),
    dateModified(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "DATE_MODIFIED")),
    storedUid(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "STORED_UID")),
    concatenatedUid(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "CONCATENATED_UID")),
    itemType(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "ITEM_TYPE")),
    project(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PROJECT")),
    orderQty(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ORDER_QTY")),
    templateRouterCodeUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTE_CODE_USED")),
    templateRouteRevUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTE_REV_USED")),
    planner(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLANNER")),
    jobdate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "JOBDATE")),
    workOrderStatus(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER_STATUS")),
    lineQty(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "LINE_QTY")),
    heatCode(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "HEAT_CODE")),
    dateCode(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "DATE_CODE")),
    lotCode(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "LOT_CODE")),
    traceCode(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "TRACE_CODE")),
    partIsOnHold(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_IS_ON_HOLD")),
    partDesc(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_DESC")),
    workOrderNoteMtsn(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER_NOTE_MTSN")),
    templateRoutingSeqIdUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTING_SEQ_ID_USED")),
    routeRev(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTE_REV")),
    rStatus(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "R_STATUS")),
    woSerialCount(Map.of("dbName", "sc", "columnName1", "WO_SERIAL_COUNT")),
    partFamily(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_FAMILY")),
    commodityCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "COMM_REF_NUM")),
    partCriticalityCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_CRITICALITY_CODE")),
    moistureSensitivityLevel(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "MSL_LEVEL")),
    unitOfMeasure(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "UNIT_OF_MEASURE")),
    planNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLAN_NUMBER")),
    planRevision(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLAN_REVISION")),
    businessUnit(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "BUSINESS_UNIT")),
    routeNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ROUTE_NUMBER")),
    projectDesc(Map.of("dbName", "G_PROJECT", "columnName1", "PROJECT_DESC")),
    nextWorkCenter(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "NEXT_WORK_CENTER")),
    GWorkOrderPk(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "G_WORK_ORDERS_PK"));

    private Map<String, String> traceableItemRecordListColumnIndicator;

    private TraceableItemRecodColumns(Map<String, String> traceableItemRecordListColumnIndicator) {
        this.traceableItemRecordListColumnIndicator = traceableItemRecordListColumnIndicator;
    }

    public  Map<String, String> getTraceableItemRecordListColumnIndicator() {
        return traceableItemRecordListColumnIndicator;
    }

    public static Map<String, String> getMappedColumn(String key) {
        for (TraceableItemRecodColumns mapper : TraceableItemRecodColumns.values()) {
            if (mapper.name().equalsIgnoreCase(key)) {
                return mapper.getTraceableItemRecordListColumnIndicator();
            }
        }
        return null;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(
                        Enum::name,
                        TraceableItemRecodColumns::getTraceableItemRecordListColumnIndicator
                ));
    }
}
