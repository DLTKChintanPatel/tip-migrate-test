package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum GtRecordColumns {

    // Bug 2441819: Added dataType information for case-insensitive sorting support
    // Data types verified from GtMaster domain entity
    toolNum (Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_NUM", "dataType", "string")),
    toolNumDesc (Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_NUM_DESC", "dataType", "string")),
    assetNumDesc (Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_NUM_DESC", "dataType", "string")),
    toolNumRev (Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_NUM_REV", "dataType", "number")),
    whoModified (Map.of("dbName", "GT_MASTER", "columnName1", "WHO_MODIFIED", "dataType", "string")),
    revisedByName (Map.of("dbName", "GT_MASTER", "columnName1", "WHO_MODIFIED", "dataType", "string")),
    dateModified (Map.of("dbName", "GT_MASTER", "columnName1", "DATE_MODIFIED", "dataType", "date", "skipDateConversion", "true")),
    stockRoom (Map.of("dbName", "GT_MASTER", "columnName1", "STOCK_ROOM", "dataType", "string")),
    gtype (Map.of("dbName", "GT_MASTER", "columnName1", "GTYPE", "dataType", "string")),
    category (Map.of("dbName", "GT_MASTER", "columnName1", "CATEGORY", "dataType", "string")),
    gaugeIdentity (Map.of("dbName", "GT_MASTER", "columnName1", "GAUGE_IDENTITY", "dataType", "string")),
    certificateNum (Map.of("dbName", "GT_MASTER", "columnName1", "CERTIFICATE_NUM", "dataType", "string")),
    lastActivityDate (Map.of("dbName", "GT_MASTER", "columnName1", "LAST_ACTIVITY_DATE", "dataType", "date", "skipDateConversion", "true")),
    location (Map.of("dbName", "GT_MASTER", "columnName1", "LOCATION", "dataType", "string")),
    manufacturer (Map.of("dbName", "GT_MASTER", "columnName1", "MANUFACTURER", "dataType", "string")),
    manufacturerSn (Map.of("dbName", "GT_MASTER", "columnName1", "MANUFACTURER_SN", "dataType", "string")),
    frequency (Map.of("dbName", "GT_MASTER", "columnName1", "FREQUENCY", "dataType", "number")),
    frequencyType (Map.of("dbName", "GT_MASTER", "columnName1", "FREQUENCY_TYPE", "dataType", "string")),
    commRefNum (Map.of("dbName", "GT_MASTER", "columnName1", "COMM_REF_NUM", "dataType", "string")),
    lastCalDate (Map.of("dbName", "GT_MASTER", "columnName1", "LAST_CAL_DATE", "dataType", "date", "skipDateConversion", "true")),
    calDueDate (Map.of("dbName", "GT_MASTER", "columnName1", "CAL_DUE_DATE", "dataType", "date", "skipDateConversion", "true")),
    totalNumUses (Map.of("dbName", "GT_MASTER", "columnName1", "TOTAL_NUM_USES", "dataType", "number")),
    calUses (Map.of("dbName", "GT_MASTER", "columnName1", "CAL_USES", "dataType", "number")),
    calIntOrExt (Map.of("dbName", "GT_MASTER", "columnName1", "CAL_INT_OR_EXT", "dataType", "string")),
    gtStatusCode (Map.of("dbName", "GT_MASTER", "columnName1", "GT_STATUS_CODE", "dataType", "string")),
    statusCodeLogin (Map.of("dbName", "GT_MASTER", "columnName1", "STATUS_CODE_LOGIN", "dataType", "string")),
    statusRevisedByName (Map.of("dbName", "GT_MASTER", "columnName1", "STATUS_CODE_LOGIN", "dataType", "string")),
    statusCodeDate (Map.of("dbName", "GT_MASTER", "columnName1", "STATUS_CODE_DATE", "dataType", "date", "skipDateConversion", "true")),
    cmsNumber (Map.of("dbName", "GT_MASTER", "columnName1", "CMS_NUMBER", "dataType", "string")),
    locationCmnts (Map.of("dbName", "GT_MASTER", "columnName1", "LOCATION_CMNTS", "dataType", "string")),
    environmentNum (Map.of("dbName", "GT_MASTER", "columnName1", "ENVIRONMENT_NUM", "dataType", "string")),
    toolNumCost (Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_NUM_COST", "dataType", "number")),
    lastCalBy (Map.of("dbName", "GT_MASTER", "columnName1", "LAST_CAL_BY", "dataType", "string")),
    delinqNoticeSent (Map.of("dbName", "GT_MASTER", "columnName1", "DELINQ_NOTICE_SENT", "dataType", "string")),
    delinqNoticeDate (Map.of("dbName", "GT_MASTER", "columnName1", "DELINQ_NOTICE_DATE", "dataType", "date", "skipDateConversion", "true")),
    purchaseDate (Map.of("dbName", "GT_MASTER", "columnName1", "PURCHASE_DATE", "dataType", "date", "skipDateConversion", "true")),
    modelNum (Map.of("dbName", "GT_MASTER", "columnName1", "MODEL_NUM", "dataType", "string")),
    rangeNum (Map.of("dbName", "GT_MASTER", "columnName1", "RANGE_NUM", "dataType", "string")),
    accuracy (Map.of("dbName", "GT_MASTER", "columnName1", "ACCURACY", "dataType", "string")),
    subdivided (Map.of("dbName", "GT_MASTER", "columnName1", "SUBDIVIDED", "dataType", "string")),
    wearTolerrance (Map.of("dbName", "GT_MASTER", "columnName1", "WEAR_TOLERRANCE", "dataType", "string")),
    partNumber (Map.of("dbName", "GT_MASTER", "columnName1", "PART_NUMBER", "dataType", "string")),
    partRevision (Map.of("dbName", "GT_MASTER", "columnName1", "PART_REVISION", "dataType", "string")),
    fixedAssetNumber (Map.of("dbName", "GT_MASTER", "columnName1", "FIXED_ASSET_NUMBER", "dataType", "string")),
    poNumber (Map.of("dbName", "GT_MASTER", "columnName1", "PO_NUMBER", "dataType", "string")),
    lineNumber (Map.of("dbName", "GT_MASTER", "columnName1", "LINE_NUMBER", "dataType", "string")),
    fedSupplyCode (Map.of("dbName", "GT_MASTER", "columnName1", "FED_SUPPLY_CODE", "dataType", "string")),
    fedSupplyClass (Map.of("dbName", "GT_MASTER", "columnName1", "FED_SUPPLY_CLASS", "dataType", "string")),
    natoStockroomNumber (Map.of("dbName", "GT_MASTER", "columnName1", "NATO_STOCKROOM_NUMBER", "dataType", "string")),
    owningContract (Map.of("dbName", "GT_MASTER", "columnName1", "OWNING_CONTRACT", "dataType", "string")),
    contractAuthDoc (Map.of("dbName", "GT_MASTER", "columnName1", "CONTRACT_AUTH_DOC", "dataType", "string")),
    contractAuthDate (Map.of("dbName", "GT_MASTER", "columnName1", "CONTRACT_AUTH_DATE", "dataType", "date", "skipDateConversion", "true")),
    contractPostDate (Map.of("dbName", "GT_MASTER", "columnName1", "CONTRACT_POST_DATE", "dataType", "date", "skipDateConversion", "true")),
    invDate (Map.of("dbName", "GT_MASTER", "columnName1", "INV_DATE", "dataType", "date", "skipDateConversion", "true")),
    invRefDoc (Map.of("dbName", "GT_MASTER", "columnName1", "INV_REF_DOC", "dataType", "string")),
    invRefDocDate (Map.of("dbName", "GT_MASTER", "columnName1", "INV_REF_DOC_DATE", "dataType", "date", "skipDateConversion", "true")),
    invPostDate (Map.of("dbName", "GT_MASTER", "columnName1", "INV_POST_DATE", "dataType", "date", "skipDateConversion", "true")),
    accountForDuringLastInv (Map.of("dbName", "GT_MASTER", "columnName1", "INV_POST_DATE", "dataType", "date")),
    toolClass (Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_CLASS", "dataType", "string")),
    unitOfMeasure (Map.of("dbName", "GT_MASTER", "columnName1", "UNIT_OF_MEASURE", "dataType", "string")),
    toolQuantity (Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_QUANTITY", "dataType", "number")),
    loantype (Map.of("dbName", "GT_MASTER", "columnName1", "LOANTYPE", "dataType", "string")),
    toolLimitationCode (Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_LIMITATION_CODE", "dataType", "string")),
    owningDepartment (Map.of("dbName", "GT_MASTER", "columnName1", "OWNING_DEPARTMENT", "dataType", "string")),
    locationCode (Map.of("dbName", "GT_MASTER", "columnName1", "LOCATION_CODE", "dataType", "string")),
    dateService (Map.of("dbName", "GT_MASTER", "columnName1", "DATE_SERVICE", "dataType", "date", "skipDateConversion", "true")),
    vnumber (Map.of("dbName", "GT_MASTER", "columnName1", "V_NUMBER", "dataType", "string")),
    siteCode (Map.of("dbName", "GT_MASTER", "columnName1", "SITE_CODE", "dataType", "string")),
    custodian (Map.of("dbName", "GT_MASTER", "columnName1", "CUSTODIAN", "dataType", "string")),
    calibrationCost (Map.of("dbName", "GT_MASTER", "columnName1", "CALIBRATION_COST", "dataType", "number")),
    useAsTstStation (Map.of("dbName", "GT_MASTER", "columnName1", "USE_AS_TST_STATION", "dataType", "string")),
    testStationNum (Map.of("dbName", "GT_MASTER", "columnName1", "TEST_STATION_NUM", "dataType", "string")),
    dueDate (Map.of("dbName", "GT_MASTER", "columnName1", "DUE_DATE", "dataType", "date", "skipDateConversion", "true")),
    skillLevel (Map.of("dbName", "GT_MASTER", "columnName1", "SKILL_LEVEL", "dataType", "string")),
    freqChangeDate (Map.of("dbName", "GT_MASTER", "columnName1", "FREQ_CHANGE_DATE", "dataType", "date", "skipDateConversion", "true")),
    toolFamily (Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_FAMILY", "dataType", "string")),
    recalcCalDue (Map.of("dbName", "GT_MASTER", "columnName1", "RECALC_CAL_DUE", "dataType", "string")),
    recalcCalStatusDate (Map.of("dbName", "GT_MASTER", "columnName1", "RECALC_CAL_STATUS_DATE", "dataType", "date", "skipDateConversion", "true")),
    passFail (Map.of("dbName", "GT_MASTER", "columnName1", "PASS_FAIL", "dataType", "string")),
    primaryLocationContact (Map.of("dbName", "G_LOCATION_CODES", "columnName1", "PRIMARY_LOCATION_CONTACT", "dataType", "string")),
    secondaryLocationContact (Map.of("dbName", "G_LOCATION_CODES", "columnName1", "SECONDARY_LOCATION_CONTACT", "dataType", "string")),
    alternateLocationContact (Map.of("dbName", "G_LOCATION_CODES", "columnName1", "ALTERNATE_LOCATION_CONTACT", "dataType", "string")),
    gtPrimaryLocationContact (Map.of("dbName", "GT_LOCATION", "columnName1", "PRIMARY_GT_LOCATION_CONTACT", "dataType", "string")),
    gtSecondaryLocationContact (Map.of("dbName", "GT_LOCATION", "columnName1", "SECONDARY_GT_LOCATION_CONTACT", "dataType", "string")),
    otherStockroomNumber (Map.of("dbName", "GT_MASTER", "columnName1", "OTHER_STOCKROOM_NUMBER", "dataType", "string")),
    toolCriticalityCode (Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_CRITICALITY_CODE", "dataType", "string")),
    priority (Map.of("dbName", "GT_MASTER", "columnName1", "PRIORITY", "dataType", "string")),
    associatedTo (Map.of("dbName", "GT_MASTER", "columnName1", "ASSOCIATED_TO", "dataType", "string")),
    storageType (Map.of("dbName", "GT_MASTER", "columnName1", "STORAGE_TYPE", "dataType", "string")),
    pmDueDate (Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "FIRST_PM_DUE_DATE", "dataType", "date")),
    businessUnit (Map.of("dbName", "GT_MASTER", "columnName1", "BUSINESS_UNIT", "dataType", "string"));


    private final Map<String, String> gtRecordListColumnIndicator;

    private GtRecordColumns(Map<String, String> gtRecordListColumnIndicator) {
        this.gtRecordListColumnIndicator = gtRecordListColumnIndicator;
    }

    public Map<String, String> getGtRecordListColumnIndicator() {
        return gtRecordListColumnIndicator;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(
                        Enum::name,
                        GtRecordColumns::getGtRecordListColumnIndicator
                ));
    }
}