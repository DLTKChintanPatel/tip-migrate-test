package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum SfeTraceableItemRecodColumns {
    workOrder(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "WORK_ORDER", "dataType", "string")),
    priority(Map.of("dbName", "SFE_PRIORITY", "columnName1", "PRIORITY", "dataType", "string")),
    prioritySequence(Map.of("dbName", "SFE_WORK_ORDER_PRIORITY", "columnName1", "PRIORITY_SEQUENCE", "dataType", "number")),
    schCompleteDate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "SCH_COMPLETE_DATE", "dataType", "date", "skipDateConversion", "true")),
    serialnum(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "SERIALNUM", "dataType", "string")),
    operator(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "OPERATOR", "dataType", "string")),
    opdatetime(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "OPDATETIME", "dataType", "datetime")),
    partNumber(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "PART_NUMBER", "dataType", "string")),
    partRevision(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "PART_REVISION", "dataType", "string")),
    lastOperation(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "LAST_OPERATION", "dataType", "string")),
    stepOrder(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "STEP_ORDER", "dataType", "number")),
    stepOrderSub(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "STEP_ORDER_SUB", "dataType", "number")),
    nextOperation(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "NEXT_OPERATION", "dataType", "string")),
    nextOperationStepOrder(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "NEXT_OPERATION_STEP_ORDER", "dataType", "number")),
    nextOperationStepOrderSub(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "NEXT_OPERATION_STEP_ORDER_SUB", "dataType", "number")),
    workCenter(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "WORK_CENTER", "dataType", "string")),
    factoryCode(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "FACTORY_CODE", "dataType", "string")),
    locateCode(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "LOCATE_CODE", "dataType", "string")),
    passFail(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "PASS_FAIL", "dataType", "string")),
    ncsn(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "NCSN", "dataType", "number")),
    revision(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "REVISION", "dataType", "number")),
    whoModified(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "WHO_MODIFIED", "dataType", "string")),
    dateModified(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "DATE_MODIFIED", "dataType", "datetime")),
    storedUid(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "STORED_UID", "dataType", "string")),
    concatenatedUid(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "CONCATENATED_UID", "dataType", "string")),
    itemType(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "ITEM_TYPE", "dataType", "string")),
    project(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PROJECT", "dataType", "string")),
    orderQty(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "ORDER_QTY", "dataType", "number")),
    templateRouterCodeUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTE_CODE_USED", "dataType", "string")),
    templateRouteRevUsed(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "TEMPLATE_ROUTE_REV_USED", "dataType", "number")),
    planner(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLANNER", "dataType", "string")),
    jobdate(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "JOBDATE", "dataType", "date", "skipDateConversion", "true")),
    workOrderStatus(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "WORK_ORDER_STATUS", "dataType", "string")),
    lineQty(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "LINE_QTY", "dataType", "number")),
    heatCode(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "HEAT_CODE", "dataType", "string")),
    dateCode(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "DATE_CODE", "dataType", "string")),
    lotCode(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "LOT_CODE", "dataType", "string")),
    traceCode(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "TRACE_CODE", "dataType", "string")),
    partDesc(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_DESC", "dataType", "string")),
    planNumber(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLAN_NUMBER", "dataType", "number")),
    planRevision(Map.of("dbName", "G_WORK_ORDERS", "columnName1", "PLAN_REVISION", "dataType", "number")),
    projectDesc(Map.of("dbName", "G_PROJECT", "columnName1", "PROJECT_DESC", "dataType", "string")),
    nextWorkCenter(Map.of("dbName", "SN_TRANS_CURR", "columnName1", "NEXT_WORK_CENTER", "dataType", "string"));

    private Map<String, String> traceableItemRecordListColumnIndicator;

    SfeTraceableItemRecodColumns(Map<String, String> traceableItemRecordListColumnIndicator) {
        this.traceableItemRecordListColumnIndicator = traceableItemRecordListColumnIndicator;
    }

    public  Map<String, String> getTraceableItemRecordListColumnIndicator() {
        return traceableItemRecordListColumnIndicator;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(
                        Enum::name,
                        SfeTraceableItemRecodColumns::getTraceableItemRecordListColumnIndicator
                ));
    }
}
