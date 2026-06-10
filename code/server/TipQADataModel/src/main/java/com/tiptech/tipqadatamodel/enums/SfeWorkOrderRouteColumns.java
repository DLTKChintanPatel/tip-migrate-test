package com.tiptech.tipqadatamodel.enums;

import java.util.HashMap;
import java.util.Map;

public enum SfeWorkOrderRouteColumns {
    operationCode(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OPERATION_CODE", "dataType", "string")),
    stepOrder(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "STEP_ORDER", "dataType", "number")), // 5
    altOperation(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "ALT_OPERATION", "dataType", "string")),
    operationHours(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OPERATION_HOURS", "dataType", "number")),
    workCenter(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "WORK_CENTER", "dataType", "string")),
    operationStatus(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OPERATION_STATUS", "dataType", "string")), // 10
    deptCode(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "DEPT_CODE", "dataType", "string")),
    reworkType(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "REWORK_TYPE", "dataType", "string")),
    proccessCode(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "PROCESS_CODE", "dataType", "string")),
    stepOrderDesc(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "STEP_ORDER_DESC", "dataType", "string")),
    whoModifiedStep(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "WHO_MODIFIED_STEP", "dataType", "string")), // 20
    dateModifiedStep(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "DATE_MODIFIED_STEP", "dataType", "datetime")),
    stepOrderSub(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "STEP_ORDER_SUB", "dataType", "number")),
    reworkStep(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "REWORK_STEP", "dataType", "string")),
    opControlInspection(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OP_CONTROL_INSPECTION", "dataType", "string")),
    opControlManufacturing(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OP_CONTROL_MANUFACTURING", "dataType", "string")),
    opControlOsp(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OP_CONTROL_OSP", "dataType", "string")),
    qtyAccepted(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "QTY_ACCEPTED", "dataType", "number")),
    qtyScrap(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "QTY_SCRAP", "dataType", "number")), // 35
    qtyNcr(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "QTY_NCR", "dataType", "number")),
    qtyMfg(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "QTY_MFG", "dataType", "number")),
    opcodeRevision(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OPCODE_REVISION", "dataType", "number")),
    operationDesc(Map.of("dbName", "G_OPERATION_HIST", "columnName1", "OPERATION_DESC", "dataType", "string")), // 43
    operator(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "OPERATOR", "dataType", "string")),
    mfgPercentageCmplt(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "MFG_PCT_COMPLETE", "dataType", "number")),
    stepQty(Map.of("dbName", "G_WORK_ORDER_OPERATION_STEPS", "columnName1", "STEP_QTY", "dataType", "number")), // 65
    dataCapture(Map.of("dbName", "ucr", "columnName1", "ENABLE_CUSTOM_DATA_CAPTURE", "dataType", "string")),
    batchNumber(Map.of("dbName", "sbr", "columnName1", "BATCH_NUMBER", "dataType", "string"));

    private final Map<String, String> columnMap;

    SfeWorkOrderRouteColumns(Map<String, String> columnMap) {
        this.columnMap = columnMap;
    }

    public Map<String, String> getColumnMap() {
        return columnMap;
    }

    public static Map<String, Map<String, String>> toMap() {
        // Add all entries from SfeWorkOrderRecordColumns
        Map<String, Map<String, String>> result = new HashMap<>(SfeWorkOrderRecordColumns.toMap());

        // Add RouteColumns entries
        for (SfeWorkOrderRouteColumns column : values()) {
            result.put(column.name(), column.getColumnMap());
        }

        return result;
    }
}
