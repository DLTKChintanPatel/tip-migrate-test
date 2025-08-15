package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum AssetTransactionGridColumns {
    // Core asset transaction fields - common across all transaction types
    toolNum (Map.of("dbName", "unified_query", "columnName1", "TOOL_NUM")),
    toolNumDesc (Map.of("dbName", "unified_query", "columnName1", "TOOL_NUM_DESC")),
    gtype (Map.of("dbName", "unified_query", "columnName1", "GTYPE")),
    gtStatusCode (Map.of("dbName", "unified_query", "columnName1", "GT_STATUS_CODE")),
    inToolType (Map.of("dbName", "unified_query", "columnName1", "IN_TOOL_TYPE")),
    outToolType (Map.of("dbName", "unified_query", "columnName1", "OUT_TOOL_TYPE")),
    toolNumStatus (Map.of("dbName", "unified_query", "columnName1", "TOOL_NUM_STATUS")),
    outDate (Map.of("dbName", "unified_query", "columnName1", "OUT_DATE", "skipDateConversion", "true")),
    inDate (Map.of("dbName", "unified_query", "columnName1", "IN_DATE", "skipDateConversion", "true")),
    custodian (Map.of("dbName", "unified_query", "columnName1", "CUSTODIAN")),
    
    // Employee fields
    inEmployee (Map.of("dbName", "unified_query", "columnName1", "IN_EMPLOYEE")),
    inEmployeeWorkShift (Map.of("dbName", "unified_query", "columnName1", "IN_SHIFT")),
    outEmployee (Map.of("dbName", "unified_query", "columnName1", "OUT_EMPLOYEE")),
    outEmployeeWorkShift (Map.of("dbName", "unified_query", "columnName1", "OUT_SHIFT")),
    outEmployeeSupervisor (Map.of("dbName", "unified_query", "columnName1", "SUPERVISOR")),
    lastname (Map.of("dbName", "unified_query", "columnName1", "LASTNAME")),
    
    // Location fields
    outStockRoom (Map.of("dbName", "unified_query", "columnName1", "OUT_STOCK_ROOM")),
    inStockRoom (Map.of("dbName", "unified_query", "columnName1", "IN_STOCK_ROOM")),
    outLocation (Map.of("dbName", "unified_query", "columnName1", "OUT_LOCATION")),
    inLocation (Map.of("dbName", "unified_query", "columnName1", "IN_LOCATION")),
    
    // Date and scheduling fields
    dueDate (Map.of("dbName", "unified_query", "columnName1", "DUE_DATE", "skipDateConversion", "true")),
    
    // Asset details
    manufacturer (Map.of("dbName", "unified_query", "columnName1", "MANUFACTURER")),
    workOrder (Map.of("dbName", "unified_query", "columnName1", "WORK_ORDER")),
    project (Map.of("dbName", "unified_query", "columnName1", "PROJECT")),
    contract (Map.of("dbName", "unified_query", "columnName1", "CONTRACT")),
    factoryCode (Map.of("dbName", "unified_query", "columnName1", "FACTORY_CODE")),
    workCenter (Map.of("dbName", "unified_query", "columnName1", "WORK_CENTER")),
    location (Map.of("dbName", "unified_query", "columnName1", "ISSUED_TO_LOCATION")),
    parentToolNum (Map.of("dbName", "unified_query", "columnName1", "PARENT_TOOL_NUM")),
    
    // Vendor fields (from GT_VEND_USE and G_VENDOR)
    vNumber (Map.of("dbName", "unified_query", "columnName1", "V_NUMBER")),
    vName (Map.of("dbName", "unified_query", "columnName1", "V_NAME")),
    siteCode (Map.of("dbName", "unified_query", "columnName1", "SITE_CODE")),
    poNumber (Map.of("dbName", "unified_query", "columnName1", "PO_NUMBER")),
    lineNumber (Map.of("dbName", "unified_query", "columnName1", "LINE_NUMBER")),
    releaseNum (Map.of("dbName", "unified_query", "columnName1", "RELEASE_NUM")),
    programCode (Map.of("dbName", "unified_query", "columnName1", "PROGRAM_CODE")),
    
    // Contact fields - Inbound
    inPrimaryLocContact (Map.of("dbName", "unified_query", "columnName1", "IN_PRIMARY_LOC_CONTACT")),
    inSecondaryLocContact (Map.of("dbName", "unified_query", "columnName1", "IN_SECONDARY_LOC_CONTACT")),
    inAlternateLocContact (Map.of("dbName", "unified_query", "columnName1", "IN_ALTERNATE_LOC_CONTACT")),
    inPrimaryGtLocContact (Map.of("dbName", "unified_query", "columnName1", "IN_PRIMARY_GT_LOC_CONTACT")),
    inSecondaryGtLocContact (Map.of("dbName", "unified_query", "columnName1", "IN_SECONDARY_GT_LOC_CONTACT")),
    inAlternateGtLocContact (Map.of("dbName", "unified_query", "columnName1", "IN_ALTERNATE_GT_LOC_CONTACT")),
    
    // Contact fields - Outbound
    outPrimaryLocContact (Map.of("dbName", "unified_query", "columnName1", "OUT_PRIMARY_LOC_CONTACT")),
    outSecondaryLocContact (Map.of("dbName", "unified_query", "columnName1", "OUT_SECONDARY_LOC_CONTACT")),
    outAlternateLocContact (Map.of("dbName", "unified_query", "columnName1", "OUT_ALTERNATE_LOC_CONTACT")),
    outPrimaryGtLocContact (Map.of("dbName", "unified_query", "columnName1", "OUT_PRIMARY_GT_LOC_CONTACT")),
    outSecondaryGtLocContact (Map.of("dbName", "unified_query", "columnName1", "OUT_SECONDARY_GT_LOC_CONTACT")),
    outAlternateGtLocContact (Map.of("dbName", "unified_query", "columnName1", "OUT_ALTERNATE_GT_LOC_CONTACT")),
    
    // Customer fields (from GT_CUST_TRANS and G_CUSTOMER)
    customerName (Map.of("dbName", "unified_query", "columnName1", "CUSTOMER_NAME")),
    owningContract (Map.of("dbName", "unified_query", "columnName1", "OWNING_CONTRACT")),
    contractAuthDoc (Map.of("dbName", "unified_query", "columnName1", "CONTRACT_AUTH_DOC")),
    contractAuthDate (Map.of("dbName", "unified_query", "columnName1", "CONTRACT_AUTH_DATE", "skipDateConversion", "true")),
    contractDate (Map.of("dbName", "unified_query", "columnName1", "CONTRACT_DATE", "skipDateConversion", "true")),
    receivingDocument (Map.of("dbName", "unified_query", "columnName1", "RECEIVING_DOCUMENT")),
    
    // Additional fields to match 69-field UNION structure
    businessUnit (Map.of("dbName", "unified_query", "columnName1", "BUSINESS_UNIT")),
    uidHdrsn (Map.of("dbName", "unified_query", "columnName1", "UID_HDRSN")),
    gtCustTransPk (Map.of("dbName", "unified_query", "columnName1", "GT_CUST_TRANS_PK")),
    custUseInMtsn (Map.of("dbName", "unified_query", "columnName1", "CUST_USE_IN_MTSN")),
    custUseOutMtsn (Map.of("dbName", "unified_query", "columnName1", "CUST_USE_OUT_MTSN")),
    gtToolUsePk (Map.of("dbName", "unified_query", "columnName1", "GT_TOOL_USE_PK")),
    toolUseInMtsn (Map.of("dbName", "unified_query", "columnName1", "TOOL_USE_IN_MTSN")),
    toolUseOutMtsn (Map.of("dbName", "unified_query", "columnName1", "TOOL_USE_OUT_MTSN")),
    gtVendUsePk (Map.of("dbName", "unified_query", "columnName1", "GT_VEND_USE_PK")),
    vendUseMtsn (Map.of("dbName", "unified_query", "columnName1", "VEND_USE_MTSN")),
    transType (Map.of("dbName", "unified_query", "columnName1", "TRANS_TYPE")),
    compositeKey (Map.of("dbName", "unified_query", "columnName1", "COMPOSITE_KEY"));

    private final Map<String, String> assetTransactionGridColumnIndicator;

    private AssetTransactionGridColumns(Map<String, String> assetTransactionGridColumnIndicator) {
        this.assetTransactionGridColumnIndicator = assetTransactionGridColumnIndicator;
    }

    public Map<String, String> getAssetTransactionGridColumnIndicator() {
        return assetTransactionGridColumnIndicator;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(
                        Enum::name,
                        AssetTransactionGridColumns::getAssetTransactionGridColumnIndicator
                ));
    }
}