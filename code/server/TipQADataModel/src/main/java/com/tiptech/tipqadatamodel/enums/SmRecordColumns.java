package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum SmRecordColumns {
    // supplierStatus and mrp_Status fields are not included here as they can be set conditionally from either G_VENDOR or SR_STAT_CHANGE tables.
    // These two fields are handled separately via modifyFilterString and modifySortQueryString functions.
    supplier (Map.of("dbName", "G_VENDOR", "columnName1", "V_NUMBER")),
    siteCode (Map.of("dbName", "G_VENDOR_SITES", "columnName1", "SITE_CODE")),
    supplierName (Map.of("dbName", "G_VENDOR", "columnName1", "V_NAME")),
    parentSupplierID (Map.of("dbName", "G_VENDOR", "columnName1", "PARENT_V_NUMBER")),
    lastReceipt (Map.of("dbName", "G_VENDOR", "columnName1", "V_LAST_REC", "skipDateConversion", "true")),
    laborType (Map.of("dbName", "G_VENDOR", "columnName1", "V_LABOR_TYPE")),
    qualityRating (Map.of("dbName", "SR_VENDOR_RATE", "columnName1", "RI_QUALITY")),
    deliveryRating (Map.of("dbName", "SR_VENDOR_RATE", "columnName1", "RI_DELIVERY")),
    priceRating (Map.of("dbName", "G_VENDOR", "columnName1", "V_PRICE_RATE")),
    otherRating (Map.of("dbName", "G_VENDOR", "columnName1", "V_OTHER_RATE")),
    overall1Month (Map.of("dbName", "SR_VENDOR_RATE", "columnName1", "OVERALL")),
    overall3Month (Map.of("dbName", "SR_VENDOR_RATE", "columnName1", "O_3_MONTH")),
    overall6Month (Map.of("dbName", "SR_VENDOR_RATE", "columnName1", "O_6_MONTH")),
    overall12Month (Map.of("dbName", "SR_VENDOR_RATE", "columnName1", "O_12_MONTH")),
    quality1Month (Map.of("dbName", "SR_VENDOR_RATE", "columnName1", "Q_OVERALL")),
    quality3Month (Map.of("dbName", "SR_VENDOR_RATE", "columnName1", "Q_3_MONTH")),
    quality6Month (Map.of("dbName", "SR_VENDOR_RATE", "columnName1", "Q_6_MONTH")),
    quality12Month (Map.of("dbName", "SR_VENDOR_RATE", "columnName1", "Q_12_MONTH")),
    delivery1Month (Map.of("dbName", "SR_VENDOR_RATE_QM", "columnName1", "DELIVERY_1_MONTH")),
    delivery3Month (Map.of("dbName", "SR_VENDOR_RATE_QM", "columnName1", "DELIVERY_3_MONTH")),
    delivery6Month (Map.of("dbName", "SR_VENDOR_RATE_QM", "columnName1", "DELIVERY_6_MONTH")),
    delivery12Month (Map.of("dbName", "SR_VENDOR_RATE_QM", "columnName1", "DELIVERY_12_MONTH")),
    perGoal (Map.of("dbName", "G_VENDOR", "columnName1", "V_PERCENT_GOAL")),
    numericGoal (Map.of("dbName", "G_VENDOR", "columnName1", "V_NUMBER_GOAL")),
    supplierType (Map.of("dbName", "G_VENDOR", "columnName1", "V_TYPE")),
    dateReceivedOnDock (Map.of("dbName", "G_VENDOR", "columnName1", "DOCK_DATE", "skipDateConversion", "true")),
    lastMonthRated (Map.of("dbName", "G_VENDOR", "columnName1", "RATEMONTH")),
    lastYearRated (Map.of("dbName", "G_VENDOR", "columnName1", "RATEYEAR")),
    previousYearPOTotal (Map.of("dbName", "G_VENDOR", "columnName1", "PREVS_YR_PO_TOTAL_AMT")),
    appliesToFRACAS (Map.of("dbName", "G_VENDOR", "columnName1", "APPLIES_TO_FRACAS")),
    supplierLimitedToToolManufacturing (Map.of("dbName", "G_VENDOR", "columnName1", "TOOL_MFG_ONLY")),
    businessUnit (Map.of("dbName", "G_VENDOR", "columnName1", "BUSINESS_UNIT")),
    businessCode (Map.of("dbName", "G_VENDOR", "columnName1", "V_BUSS_CODE")),
    srCategory (Map.of("dbName", "G_VENDOR", "columnName1", "SR_CATEGORY")),
    poYearToDate (Map.of("dbName", "G_VENDOR", "columnName1", "PO_YR_TO_DATE_AMT")),
    entidLdDoDaac (Map.of("dbName", "G_VENDOR_SITES", "columnName1", "ENTID_LD_DO_DAAC")),
    entidUnDuns (Map.of("dbName", "G_VENDOR_SITES", "columnName1", "ENTID_UN_DUNS")),
    entidDCageCode (Map.of("dbName", "G_VENDOR_SITES", "columnName1", "ENTID_D_CAGE_CODE")),
    dateLastSurveyed (Map.of("dbName", "G_VENDOR_SURVEY", "columnName1", "SURVEY_LAST", "skipDateConversion", "true")),
    printGroup (Map.of("dbName", "G_VENDOR_REPORT_SETUP", "columnName1", "LETTER_GROUP")),
    qualityContact (Map.of("dbName", "G_VENDOR_SITES", "columnName1", "CONTACT1")),
    qualityContactPhone (Map.of("dbName", "G_VENDOR_SITES", "columnName1", "CONTACT1_PHONE")),
    qualityContactEmail (Map.of("dbName", "G_VENDOR_SITES", "columnName1", "CONTACT1_EMAIL")),
    commodityCode (Map.of("dbName", "SR_COMMODITY_STATUS", "columnName1", "COMM_REF_NUM")),
    hostLastImportDate (Map.of("dbName", "G_VENDOR", "columnName1", "HOST_LAST_IMPORT_DATE"));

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