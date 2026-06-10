package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum SmRecordColumns {
    // Bug 2441819: Added dataType information for case-insensitive sorting support
    // supplierStatus and mrp_Status fields are not included here as they can be set conditionally from either G_VENDOR or SR_STAT_CHANGE tables.
    // These two fields are handled separately via modifyFilterString and modifySortQueryString functions.
    supplier (Map.of("dbName", "G_VENDOR", "columnName1", "V_NUMBER", "dataType", "string")),
    siteCode (Map.of("dbName", "G_VENDOR_SITES", "columnName1", "SITE_CODE", "dataType", "string")),
    supplierName (Map.of("dbName", "G_VENDOR", "columnName1", "V_NAME", "dataType", "string")),
    parentSupplierID (Map.of("dbName", "G_VENDOR", "columnName1", "PARENT_V_NUMBER", "dataType", "string")),
    lastReceipt (Map.of("dbName", "G_VENDOR", "columnName1", "V_LAST_REC", "skipDateConversion", "true", "dataType", "date")),
    laborType (Map.of("dbName", "G_VENDOR", "columnName1", "V_LABOR_TYPE", "dataType", "string")),
    qualityRating (Map.of("dbName", "SR_VENDOR_RATE", "columnName1", "RI_QUALITY", "dataType", "number")),
    deliveryRating (Map.of("dbName", "SR_VENDOR_RATE", "columnName1", "RI_DELIVERY", "dataType", "number")),
    priceRating (Map.of("dbName", "G_VENDOR", "columnName1", "V_PRICE_RATE", "dataType", "string")),
    otherRating (Map.of("dbName", "G_VENDOR", "columnName1", "V_OTHER_RATE", "dataType", "string")),
    overall1Month (Map.of("dbName", "SR_VENDOR_RATE", "columnName1", "OVERALL", "dataType", "number")),
    overall3Month (Map.of("dbName", "SR_VENDOR_RATE", "columnName1", "O_3_MONTH", "dataType", "number")),
    overall6Month (Map.of("dbName", "SR_VENDOR_RATE", "columnName1", "O_6_MONTH", "dataType", "number")),
    overall12Month (Map.of("dbName", "SR_VENDOR_RATE", "columnName1", "O_12_MONTH", "dataType", "number")),
    quality1Month (Map.of("dbName", "SR_VENDOR_RATE", "columnName1", "Q_OVERALL", "dataType", "number")),
    quality3Month (Map.of("dbName", "SR_VENDOR_RATE", "columnName1", "Q_3_MONTH", "dataType", "number")),
    quality6Month (Map.of("dbName", "SR_VENDOR_RATE", "columnName1", "Q_6_MONTH", "dataType", "number")),
    quality12Month (Map.of("dbName", "SR_VENDOR_RATE", "columnName1", "Q_12_MONTH", "dataType", "number")),
    delivery1Month (Map.of("dbName", "SR_VENDOR_RATE_QM", "columnName1", "DELIVERY_1_MONTH", "dataType", "number")),
    delivery3Month (Map.of("dbName", "SR_VENDOR_RATE_QM", "columnName1", "DELIVERY_3_MONTH", "dataType", "number")),
    delivery6Month (Map.of("dbName", "SR_VENDOR_RATE_QM", "columnName1", "DELIVERY_6_MONTH", "dataType", "number")),
    delivery12Month (Map.of("dbName", "SR_VENDOR_RATE_QM", "columnName1", "DELIVERY_12_MONTH", "dataType", "number")),
    perGoal (Map.of("dbName", "G_VENDOR", "columnName1", "V_PERCENT_GOAL", "dataType", "number")),
    numericGoal (Map.of("dbName", "G_VENDOR", "columnName1", "V_NUMBER_GOAL", "dataType", "number")),
    supplierType (Map.of("dbName", "G_VENDOR", "columnName1", "V_TYPE", "dataType", "string")),
    dateReceivedOnDock (Map.of("dbName", "G_VENDOR", "columnName1", "DOCK_DATE", "skipDateConversion", "true", "dataType", "date")),
    lastMonthRated (Map.of("dbName", "G_VENDOR", "columnName1", "RATEMONTH", "dataType", "number")),
    lastYearRated (Map.of("dbName", "G_VENDOR", "columnName1", "RATEYEAR", "dataType", "number")),
    previousYearPOTotal (Map.of("dbName", "G_VENDOR", "columnName1", "PREVS_YR_PO_TOTAL_AMT", "dataType", "number")),
    appliesToFRACAS (Map.of("dbName", "G_VENDOR", "columnName1", "APPLIES_TO_FRACAS", "dataType", "string")),
    supplierLimitedToToolManufacturing (Map.of("dbName", "G_VENDOR", "columnName1", "TOOL_MFG_ONLY", "dataType", "string")),
    businessUnit (Map.of("dbName", "G_VENDOR", "columnName1", "BUSINESS_UNIT", "dataType", "string")),
    businessCode (Map.of("dbName", "G_VENDOR", "columnName1", "V_BUSS_CODE", "dataType", "string")),
    srCategory (Map.of("dbName", "G_VENDOR", "columnName1", "SR_CATEGORY", "dataType", "string")),
    poYearToDate (Map.of("dbName", "G_VENDOR", "columnName1", "PO_YR_TO_DATE_AMT", "dataType", "number")),
    entidLdDoDaac (Map.of("dbName", "G_VENDOR_SITES", "columnName1", "ENTID_LD_DO_DAAC", "dataType", "string")),
    entidUnDuns (Map.of("dbName", "G_VENDOR_SITES", "columnName1", "ENTID_UN_DUNS", "dataType", "string")),
    entidDCageCode (Map.of("dbName", "G_VENDOR_SITES", "columnName1", "ENTID_D_CAGE_CODE", "dataType", "string")),
    dateLastSurveyed (Map.of("dbName", "G_VENDOR_SURVEY", "columnName1", "SURVEY_LAST", "skipDateConversion", "true", "dataType", "date")),
    printGroup (Map.of("dbName", "G_VENDOR_REPORT_SETUP", "columnName1", "LETTER_GROUP", "dataType", "string")),
    qualityContact (Map.of("dbName", "G_VENDOR_SITES", "columnName1", "CONTACT1", "dataType", "string")),
    qualityContactPhone (Map.of("dbName", "G_VENDOR_SITES", "columnName1", "CONTACT1_PHONE", "dataType", "string")),
    qualityContactEmail (Map.of("dbName", "G_VENDOR_SITES", "columnName1", "CONTACT1_EMAIL", "dataType", "string")),
    commodityCode (Map.of("dbName", "SR_COMMODITY_STATUS", "columnName1", "COMM_REF_NUM", "dataType", "string")),
    hostLastImportDate (Map.of("dbName", "G_VENDOR", "columnName1", "HOST_LAST_IMPORT_DATE", "dataType", "date"));

    private final Map<String, String> smRecordListColumnIndicator;

    private SmRecordColumns(Map<String, String> smRecordListColumnIndicator) {
        this.smRecordListColumnIndicator = smRecordListColumnIndicator;
    }

    public Map<String, String> getSmRecordListColumnIndicator() {
        return smRecordListColumnIndicator;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(
                        Enum::name,
                        SmRecordColumns::getSmRecordListColumnIndicator
                ));
    }
}