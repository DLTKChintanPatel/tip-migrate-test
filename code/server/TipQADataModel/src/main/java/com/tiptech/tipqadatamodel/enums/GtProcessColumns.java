package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum GtProcessColumns {
    // GT_MASTER columns
    gtsn(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "GTSN")),
    toolNum(Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_NUM")),
    toolNumDesc(Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_NUM_DESC")),
    gtype(Map.of("dbName", "GT_MASTER", "columnName1", "GTYPE")),
    stockRoom(Map.of("dbName", "GT_MASTER", "columnName1", "STOCK_ROOM")),
    category(Map.of("dbName", "GT_MASTER", "columnName1", "CATEGORY")),
    manufacturer(Map.of("dbName", "GT_MASTER", "columnName1", "MANUFACTURER")),
    modelNum(Map.of("dbName", "GT_MASTER", "columnName1", "MODEL_NUM")),
    serialNum(Map.of("dbName", "GT_MASTER", "columnName1", "MANUFACTURER_SN")),
    assetNum(Map.of("dbName", "GT_MASTER", "columnName1", "FIXED_ASSET_NUMBER")),
    location(Map.of("dbName", "GT_MASTER", "columnName1", "LOCATION")),
    calStatus(Map.of("dbName", "GT_MASTER", "columnName1", "CAL_STATUS")),
    calDueDate(Map.of("dbName", "GT_MASTER", "columnName1", "CAL_DUE_DATE")),
    calInterval(Map.of("dbName", "GT_MASTER", "columnName1", "FREQUENCY")),
    accuracy(Map.of("dbName", "GT_MASTER", "columnName1", "ACCURACY")),
    rangeMax(Map.of("dbName", "GT_MASTER", "columnName1", "RANGE_MAX")),
    rangeMin(Map.of("dbName", "GT_MASTER", "columnName1", "RANGE_MIN")),
    resolution(Map.of("dbName", "GT_MASTER", "columnName1", "RESOLUTION")),
    uncertainty(Map.of("dbName", "GT_MASTER", "columnName1", "UNCERTAINTY")),
    receivedDate(Map.of("dbName", "GT_MASTER", "columnName1", "RECEIVED_DATE")),
    purchaseCost(Map.of("dbName", "GT_MASTER", "columnName1", "PURCHASE_COST")),
    purchaseDate(Map.of("dbName", "GT_MASTER", "columnName1", "PURCHASE_DATE", "skipDateConversion", "true")),
    rStatus(Map.of("dbName", "GT_MASTER", "columnName1", "R_STATUS")),
    whoCreated(Map.of("dbName", "GT_MASTER", "columnName1", "WHO_CREATED")),
    dateCreated(Map.of("dbName", "GT_MASTER", "columnName1", "DATE_CREATED")),
    whoModified(Map.of("dbName", "GT_MASTER", "columnName1", "WHO_MODIFIED")),
    dateModified(Map.of("dbName", "GT_MASTER", "columnName1", "DATE_MODIFIED")),
    businessUnit(Map.of("dbName", "GT_MASTER", "columnName1", "BUSINESS_UNIT")),
    
    // GT_CAL_RECORD columns
    startDate(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "START_DATE")),
    completeDate(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "COMPLETE_DATE")),
    crCalDueDate(Map.of("dbName", "GT_MASTER", "columnName1", "CAL_DUE_DATE")),
    nextCalDate(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "NEXT_CAL_DATE")),
    endLoginid(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "END_LOGINID")),
    crVNumber(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "V_NUMBER")),
    crSiteCode(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "SITE_CODE")),
    calComplete(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "CAL_COMPLETE")),
    crPmComplete(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "PM_COMPLETE")),
    crCertificateNum(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "CERTIFICATE_NUM")),
    crCalibrationCost(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "CALIBRATION_COST")),
    calAdjReq(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "CAL_ADJ_REQ")),
    ncsn(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "NCSN")),
    calPassFail(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "CAL_PASS_FAIL")),
    calRecordMtsn(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "CAL_RECORD_MTSN")),
    remarkGrp(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "ATTACHMENT_GRP")),
    calAuthor(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "STARTED_BY", "aliasName1", "CAL_AUTHOR")),
    calWhoModified(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "WHO_MODIFIED")),
    calDateModified(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "DATE_MODIFIED")),
    temperature(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "TEMPERATURE")),
    humidity(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "HUMIDITY")),
    calCommRefNum(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "COMM_REF_NUM")),
    
    // G_VENDOR columns
    vName(Map.of("dbName", "G_VENDOR", "columnName1", "V_NAME")),
    
    // GT_PREVENT_MAINTENANCE columns
    pmType(Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "PM_TYPE")),
    lastPmDate(Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "LAST_PM_DATE")),
    nextPmDate(Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "NEXT_PM_DATE")),
    pmDueDate(Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "PM_DUE_DATE")),
    pmStatus(Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "PM_STATUS")),
    pmComplete(Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "PM_COMPLETE")),
    intervalType(Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "INTERVAL_TYPE")),
    pmIntervalFrequency(Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "PM_INTERVAL_FREQUENCY")),
    maintainedIntOrExt(Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "MAINTAINED_INT_OR_EXT")),
    crCommRefNum(Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "COMM_REF_NUM")),
    gtPmSn(Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "GT_PM_SN")),
    
    // Additional missing GT_MASTER columns for frontend grid sorting
    commRefNum(Map.of("dbName", "GT_MASTER", "columnName1", "COMM_REF_NUM")),
    vNumber(Map.of("dbName", "GT_CAL_RECORD", "columnName1", "V_NUMBER")),
    locationCode(Map.of("dbName", "GT_MASTER", "columnName1", "LOCATION_CODE")),
    locationCmnts(Map.of("dbName", "GT_MASTER", "columnName1", "LOCATION_CMNTS")),
    toolFamily(Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_FAMILY")),
    owningDepartment(Map.of("dbName", "GT_MASTER", "columnName1", "OWNING_DEPARTMENT")),
    gtStatusCode(Map.of("dbName", "GT_MASTER", "columnName1", "GT_STATUS_CODE")),
    toolCriticalityCode(Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_CRITICALITY_CODE")),
    priority(Map.of("dbName", "GT_MASTER", "columnName1", "PRIORITY"));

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