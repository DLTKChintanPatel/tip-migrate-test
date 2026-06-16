package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum GtProcessColumns {
    // Bug 2441819: Added dataType information for case-insensitive sorting support
    // Data types verified from GtMaster, GT_CAL_RECORD domain entities
    
    // GT_MASTER columns
    gtsn(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "GTSN", "dataType", "number")),
    toolNum(Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_NUM", "dataType", "string")),
    toolNumDesc(Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_NUM_DESC", "dataType", "string")),
    gtype(Map.of("dbName", "GT_MASTER", "columnName1", "GTYPE", "dataType", "string")),
    stockRoom(Map.of("dbName", "GT_MASTER", "columnName1", "STOCK_ROOM", "dataType", "string")),
    category(Map.of("dbName", "GT_MASTER", "columnName1", "CATEGORY", "dataType", "string")),
    manufacturer(Map.of("dbName", "GT_MASTER", "columnName1", "MANUFACTURER", "dataType", "string")),
    modelNum(Map.of("dbName", "GT_MASTER", "columnName1", "MODEL_NUM", "dataType", "string")),
    serialNum(Map.of("dbName", "GT_MASTER", "columnName1", "MANUFACTURER_SN", "dataType", "string")),
    assetNum(Map.of("dbName", "GT_MASTER", "columnName1", "FIXED_ASSET_NUMBER", "dataType", "string")),
    location(Map.of("dbName", "GT_MASTER", "columnName1", "LOCATION", "dataType", "string")),
    calStatus(Map.of("dbName", "GT_MASTER", "columnName1", "CAL_STATUS", "dataType", "string")),
    calDueDate(Map.of("dbName", "GT_MASTER", "columnName1", "CAL_DUE_DATE", "dataType", "date")),
    calInterval(Map.of("dbName", "GT_MASTER", "columnName1", "FREQUENCY", "dataType", "number")),
    accuracy(Map.of("dbName", "GT_MASTER", "columnName1", "ACCURACY", "dataType", "string")),
    rangeMax(Map.of("dbName", "GT_MASTER", "columnName1", "RANGE_MAX", "dataType", "string")),
    rangeMin(Map.of("dbName", "GT_MASTER", "columnName1", "RANGE_MIN", "dataType", "string")),
    resolution(Map.of("dbName", "GT_MASTER", "columnName1", "RESOLUTION", "dataType", "string")),
    uncertainty(Map.of("dbName", "GT_MASTER", "columnName1", "UNCERTAINTY", "dataType", "string")),
    receivedDate(Map.of("dbName", "GT_MASTER", "columnName1", "RECEIVED_DATE", "dataType", "date")),
    purchaseCost(Map.of("dbName", "GT_MASTER", "columnName1", "PURCHASE_COST", "dataType", "number")),
    calibrationCost(Map.of("dbName", "GT_MASTER", "columnName1", "CALIBRATION_COST", "dataType", "number")),
    purchaseDate(Map.of("dbName", "GT_MASTER", "columnName1", "PURCHASE_DATE", "dataType", "date", "skipDateConversion", "true")),
    rStatus(Map.of("dbName", "GT_MASTER", "columnName1", "R_STATUS", "dataType", "string")),
    whoCreated(Map.of("dbName", "GT_MASTER", "columnName1", "WHO_CREATED", "dataType", "string")),
    dateCreated(Map.of("dbName", "GT_MASTER", "columnName1", "DATE_CREATED", "dataType", "date")),
    whoModified(Map.of("dbName", "GT_MASTER", "columnName1", "WHO_MODIFIED", "dataType", "string")),
    dateModified(Map.of("dbName", "GT_MASTER", "columnName1", "DATE_MODIFIED", "dataType", "date")),
    businessUnit(Map.of("dbName", "GT_MASTER", "columnName1", "BUSINESS_UNIT", "dataType", "string")),

    
    // GT_CAL_RECORD columns
    startDate(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "START_DATE", "dataType", "date")),
    completeDate(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "COMPLETE_DATE", "dataType", "date")),
    crCalDueDate(Map.of("dbName", "GT_MASTER", "columnName1", "CAL_DUE_DATE", "dataType", "date", "skipDateConversion", "true")),
    nextCalDate(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "NEXT_CAL_DATE", "dataType", "date")),
    endLoginid(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "END_LOGINID", "dataType", "string")),
    crVNumber(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "V_NUMBER", "dataType", "string")),
    crSiteCode(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "SITE_CODE", "dataType", "string")),
    calComplete(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "CAL_COMPLETE", "dataType", "string")),
    crPmComplete(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "PM_COMPLETE", "dataType", "string")),
    crCertificateNum(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "CERTIFICATE_NUM", "dataType", "string")),
    crCalibrationCost(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "CALIBRATION_COST", "dataType", "number")),
    calAdjReq(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "CAL_ADJ_REQ", "dataType", "string")),
    ncsn(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "NCSN", "dataType", "number")),
    calPassFail(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "CAL_PASS_FAIL", "dataType", "string")),
    calRecordMtsn(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "CAL_RECORD_MTSN", "dataType", "number")),
    remarkGrp(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "ATTACHMENT_GRP", "dataType", "string")),
    calAuthor(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "STARTED_BY", "aliasName1", "CAL_AUTHOR", "dataType", "string")),
    calWhoModified(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "WHO_MODIFIED", "dataType", "string")),
    calDateModified(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "DATE_MODIFIED", "dataType", "date")),
    temperature(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "TEMPERATURE", "dataType", "string")),
    humidity(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "HUMIDITY", "dataType", "string")),
    calCommRefNum(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "COMM_REF_NUM", "dataType", "string")),
    
    // G_VENDOR columns
    vName(Map.of("dbName", "G_VENDOR", "columnName1", "V_NAME", "dataType", "string")),
    
    // GT_PREVENT_MAINTENANCE columns
    pmType(Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "PM_TYPE", "dataType", "string")),
    lastPmDate(Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "LAST_PM_DATE", "dataType", "date")),
    nextPmDate(Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "NEXT_PM_DATE", "dataType", "date", "skipDateConversion", "true")),
    pmDueDate(Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "PM_DUE_DATE", "dataType", "date")),
    pmStatus(Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "PM_STATUS", "dataType", "string")),
    pmComplete(Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "PM_COMPLETE", "dataType", "string")),
    intervalType(Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "INTERVAL_TYPE", "dataType", "string")),
    pmIntervalFrequency(Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "PM_INTERVAL_FREQUENCY", "dataType", "number")),
    maintainedIntOrExt(Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "MAINTAINED_INT_OR_EXT", "dataType", "string")),
    crCommRefNum(Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "COMM_REF_NUM", "dataType", "string")),
    gtPmSn(Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "GT_PM_SN", "dataType", "number")),
    
    // Additional missing GT_MASTER columns for frontend grid sorting
    commRefNum(Map.of("dbName", "GT_MASTER", "columnName1", "COMM_REF_NUM", "dataType", "string")),
    vNumber(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "V_NUMBER", "dataType", "string")),
    locationCode(Map.of("dbName", "GT_MASTER", "columnName1", "LOCATION_CODE", "dataType", "string")),
    locationCmnts(Map.of("dbName", "GT_MASTER", "columnName1", "LOCATION_CMNTS", "dataType", "string")),
    toolFamily(Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_FAMILY", "dataType", "string")),
    owningDepartment(Map.of("dbName", "GT_MASTER", "columnName1", "OWNING_DEPARTMENT", "dataType", "string")),
    gtStatusCode(Map.of("dbName", "GT_MASTER", "columnName1", "GT_STATUS_CODE", "dataType", "string")),
    toolCriticalityCode(Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_CRITICALITY_CODE", "dataType", "string")),
    priority(Map.of("dbName", "GT_MASTER", "columnName1", "PRIORITY", "dataType", "string"));

    private final Map<String, String> columnMapping;

    GtProcessColumns(Map<String, String> columnMapping) {
        this.columnMapping = columnMapping;
    }

    public Map<String, String> getColumnMapping() {
        return columnMapping;
    }

    public static Map<String, String> getMappedColumn(String key) {
        for (GtProcessColumns column : values()) {
            if (column.name().equalsIgnoreCase(key)) {
                return column.getColumnMapping();
            }
        }
        return null;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(
                        Enum::name,
                        GtProcessColumns::getColumnMapping
                ));
    }
}