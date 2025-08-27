package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum GtRecordColumns {
    toolNum (Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_NUM")),
    toolNumDesc (Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_NUM_DESC")),
    assetNumDesc (Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_NUM_DESC")),
    toolNumRev (Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_NUM_REV")),
    whoModified (Map.of("dbName", "GT_MASTER", "columnName1", "WHO_MODIFIED")),
    revisedByName (Map.of("dbName", "GT_MASTER", "columnName1", "WHO_MODIFIED")),
    dateModified (Map.of("dbName", "GT_MASTER", "columnName1", "DATE_MODIFIED", "skipDateConversion", "true")),
    stockRoom (Map.of("dbName", "GT_MASTER", "columnName1", "STOCK_ROOM")),
    gtype (Map.of("dbName", "GT_MASTER", "columnName1", "GTYPE")),
    category (Map.of("dbName", "GT_MASTER", "columnName1", "CATEGORY")),
    gaugeIdentity (Map.of("dbName", "GT_MASTER", "columnName1", "GAUGE_IDENTITY")),
    certificateNum (Map.of("dbName", "GT_MASTER", "columnName1", "CERTIFICATE_NUM")),
    lastActivityDate (Map.of("dbName", "GT_MASTER", "columnName1", "LAST_ACTIVITY_DATE", "skipDateConversion", "true")),
    location (Map.of("dbName", "GT_MASTER", "columnName1", "LOCATION")),
    manufacturer (Map.of("dbName", "GT_MASTER", "columnName1", "MANUFACTURER")),
    manufacturerSn (Map.of("dbName", "GT_MASTER", "columnName1", "MANUFACTURER_SN")),
    frequency (Map.of("dbName", "GT_MASTER", "columnName1", "FREQUENCY")),
    frequencyType (Map.of("dbName", "GT_MASTER", "columnName1", "FREQUENCY_TYPE")),
    commRefNum (Map.of("dbName", "GT_MASTER", "columnName1", "COMM_REF_NUM")),
    lastCalDate (Map.of("dbName", "GT_MASTER", "columnName1", "LAST_CAL_DATE", "skipDateConversion", "true")),
    calDueDate (Map.of("dbName", "GT_MASTER", "columnName1", "CAL_DUE_DATE", "skipDateConversion", "true")),
    totalNumUses (Map.of("dbName", "GT_MASTER", "columnName1", "TOTAL_NUM_USES")),
    calUses (Map.of("dbName", "GT_MASTER", "columnName1", "CAL_USES")),
    calIntOrExt (Map.of("dbName", "GT_MASTER", "columnName1", "CAL_INT_OR_EXT")),
    gtStatusCode (Map.of("dbName", "GT_MASTER", "columnName1", "GT_STATUS_CODE")),
    statusCodeLogin (Map.of("dbName", "GT_MASTER", "columnName1", "STATUS_CODE_LOGIN")),
    statusRevisedByName (Map.of("dbName", "GT_MASTER", "columnName1", "STATUS_CODE_LOGIN")),
    statusCodeDate (Map.of("dbName", "GT_MASTER", "columnName1", "STATUS_CODE_DATE", "skipDateConversion", "true")),
    cmsNumber (Map.of("dbName", "GT_MASTER", "columnName1", "CMS_NUMBER")),
    locationCmnts (Map.of("dbName", "GT_MASTER", "columnName1", "LOCATION_CMNTS")),
    environmentNum (Map.of("dbName", "GT_MASTER", "columnName1", "ENVIRONMENT_NUM")),
    toolNumCost (Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_NUM_COST")),
    lastCalBy (Map.of("dbName", "GT_MASTER", "columnName1", "LAST_CAL_BY")),
    delinqNoticeSent (Map.of("dbName", "GT_MASTER", "columnName1", "DELINQ_NOTICE_SENT")),
    delinqNoticeDate (Map.of("dbName", "GT_MASTER", "columnName1", "DELINQ_NOTICE_DATE", "skipDateConversion", "true")),
    purchaseDate (Map.of("dbName", "GT_MASTER", "columnName1", "PURCHASE_DATE", "skipDateConversion", "true")),
    modelNum (Map.of("dbName", "GT_MASTER", "columnName1", "MODEL_NUM")),
    rangeNum (Map.of("dbName", "GT_MASTER", "columnName1", "RANGE_NUM")),
    accuracy (Map.of("dbName", "GT_MASTER", "columnName1", "ACCURACY")),
    subdivided (Map.of("dbName", "GT_MASTER", "columnName1", "SUBDIVIDED")),
    wearTolerrance (Map.of("dbName", "GT_MASTER", "columnName1", "WEAR_TOLERRANCE")),
    partNumber (Map.of("dbName", "GT_MASTER", "columnName1", "PART_NUMBER")),
    partRevision (Map.of("dbName", "GT_MASTER", "columnName1", "PART_REVISION")),
    fixedAssetNumber (Map.of("dbName", "GT_MASTER", "columnName1", "FIXED_ASSET_NUMBER")),
    poNumber (Map.of("dbName", "GT_MASTER", "columnName1", "PO_NUMBER")),
    lineNumber (Map.of("dbName", "GT_MASTER", "columnName1", "LINE_NUMBER")),
    fedSupplyCode (Map.of("dbName", "GT_MASTER", "columnName1", "FED_SUPPLY_CODE")),
    fedSupplyClass (Map.of("dbName", "GT_MASTER", "columnName1", "FED_SUPPLY_CLASS")),
    natoStockroomNumber (Map.of("dbName", "GT_MASTER", "columnName1", "NATO_STOCKROOM_NUMBER")),
    owningContract (Map.of("dbName", "GT_MASTER", "columnName1", "OWNING_CONTRACT")),
    contractAuthDoc (Map.of("dbName", "GT_MASTER", "columnName1", "CONTRACT_AUTH_DOC")),
    contractAuthDate (Map.of("dbName", "GT_MASTER", "columnName1", "CONTRACT_AUTH_DATE", "skipDateConversion", "true")),
    contractPostDate (Map.of("dbName", "GT_MASTER", "columnName1", "CONTRACT_POST_DATE", "skipDateConversion", "true")),
    invDate (Map.of("dbName", "GT_MASTER", "columnName1", "INV_DATE", "skipDateConversion", "true")),
    invRefDoc (Map.of("dbName", "GT_MASTER", "columnName1", "INV_REF_DOC")),
    invRefDocDate (Map.of("dbName", "GT_MASTER", "columnName1", "INV_REF_DOC_DATE", "skipDateConversion", "true")),
    invPostDate (Map.of("dbName", "GT_MASTER", "columnName1", "INV_POST_DATE", "skipDateConversion", "true")),
    accountForDuringLastInv (Map.of("dbName", "GT_MASTER", "columnName1", "INV_POST_DATE")),
    toolClass (Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_CLASS")),
    unitOfMeasure (Map.of("dbName", "GT_MASTER", "columnName1", "UNIT_OF_MEASURE")),
    toolQuantity (Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_QUANTITY")),
    loantype (Map.of("dbName", "GT_MASTER", "columnName1", "LOANTYPE")),
    toolLimitationCode (Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_LIMITATION_CODE")),
    owningDepartment (Map.of("dbName", "GT_MASTER", "columnName1", "OWNING_DEPARTMENT")),
    locationCode (Map.of("dbName", "GT_MASTER", "columnName1", "LOCATION_CODE")),
    dateService (Map.of("dbName", "GT_MASTER", "columnName1", "DATE_SERVICE", "skipDateConversion", "true")),
    vnumber (Map.of("dbName", "GT_MASTER", "columnName1", "V_NUMBER")),
    siteCode (Map.of("dbName", "GT_MASTER", "columnName1", "SITE_CODE")),
    custodian (Map.of("dbName", "GT_MASTER", "columnName1", "CUSTODIAN")),
    calibrationCost (Map.of("dbName", "GT_MASTER", "columnName1", "CALIBRATION_COST")),
    useAsTstStation (Map.of("dbName", "GT_MASTER", "columnName1", "USE_AS_TST_STATION")),
    testStationNum (Map.of("dbName", "GT_MASTER", "columnName1", "TEST_STATION_NUM")),
    dueDate (Map.of("dbName", "GT_MASTER", "columnName1", "DUE_DATE", "skipDateConversion", "true")),
    skillLevel (Map.of("dbName", "GT_MASTER", "columnName1", "SKILL_LEVEL")),
    freqChangeDate (Map.of("dbName", "GT_MASTER", "columnName1", "FREQ_CHANGE_DATE", "skipDateConversion", "true")),
    toolFamily (Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_FAMILY")),
    recalcCalDue (Map.of("dbName", "GT_MASTER", "columnName1", "RECALC_CAL_DUE")),
    recalcCalStatusDate (Map.of("dbName", "GT_MASTER", "columnName1", "RECALC_CAL_STATUS_DATE", "skipDateConversion", "true")),
    passFail (Map.of("dbName", "GT_MASTER", "columnName1", "PASS_FAIL")),
    primaryLocationContact (Map.of("dbName", "G_LOCATION_CODES", "columnName1", "PRIMARY_LOCATION_CONTACT")),
    secondaryLocationContact (Map.of("dbName", "G_LOCATION_CODES", "columnName1", "SECONDARY_LOCATION_CONTACT")),
    alternateLocationContact (Map.of("dbName", "G_LOCATION_CODES", "columnName1", "ALTERNATE_LOCATION_CONTACT")),
    gtPrimaryLocationContact (Map.of("dbName", "GT_LOCATION", "columnName1", "PRIMARY_GT_LOCATION_CONTACT")),
    gtSecondaryLocationContact (Map.of("dbName", "GT_LOCATION", "columnName1", "SECONDARY_GT_LOCATION_CONTACT")),
    otherStockroomNumber (Map.of("dbName", "GT_MASTER", "columnName1", "OTHER_STOCKROOM_NUMBER")),
    toolCriticalityCode (Map.of("dbName", "GT_MASTER", "columnName1", "TOOL_CRITICALITY_CODE")),
    priority (Map.of("dbName", "GT_MASTER", "columnName1", "PRIORITY")),
    associatedTo (Map.of("dbName", "GT_MASTER", "columnName1", "ASSOCIATED_TO")),
    storageType (Map.of("dbName", "GT_MASTER", "columnName1", "STORAGE_TYPE")),
    pmDueDate (Map.of("dbName", "GT_PREVENT_MAINTENANCE", "columnName1", "FIRST_PM_DUE_DATE")),
    businessUnit (Map.of("dbName", "GT_MASTER", "columnName1", "BUSINESS_UNIT"));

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