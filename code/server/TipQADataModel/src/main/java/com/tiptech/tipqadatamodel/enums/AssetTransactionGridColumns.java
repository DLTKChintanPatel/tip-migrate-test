package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum AssetTransactionGridColumns {
    // Bug 2441819: Added dataType information for case-insensitive sorting support
    // Data types verified from GtTransRecordDTO.java domain entity
    
    // Core asset transaction fields - common across all transaction types
    toolNum (Map.of("dbName", "unified_query", "columnName1", "TOOL_NUM", "dataType", "string")),
    toolNumDesc (Map.of("dbName", "unified_query", "columnName1", "TOOL_NUM_DESC", "dataType", "string")),
    gtype (Map.of("dbName", "unified_query", "columnName1", "GTYPE", "dataType", "string")),
    gtStatusCode (Map.of("dbName", "unified_query", "columnName1", "GT_STATUS_CODE", "dataType", "string")),
    inToolType (Map.of("dbName", "unified_query", "columnName1", "IN_TOOL_TYPE", "dataType", "string")),
    outToolType (Map.of("dbName", "unified_query", "columnName1", "OUT_TOOL_TYPE", "dataType", "string")),
    toolNumStatus (Map.of("dbName", "unified_query", "columnName1", "TOOL_NUM_STATUS", "dataType", "string")),
    outDate (Map.of("dbName", "unified_query", "columnName1", "OUT_DATE", "skipDateConversion", "true", "dataType", "date")),
    inDate (Map.of("dbName", "unified_query", "columnName1", "IN_DATE", "skipDateConversion", "true", "dataType", "date")),
    custodian (Map.of("dbName", "unified_query", "columnName1", "CUSTODIAN", "dataType", "string")),

    
    // Employee fields
    inEmployee (Map.of("dbName", "unified_query", "columnName1", "IN_EMPLOYEE", "dataType", "string")),
    inEmployeeWorkShift (Map.of("dbName", "unified_query", "columnName1", "IN_SHIFT", "dataType", "string")),
    outEmployee (Map.of("dbName", "unified_query", "columnName1", "OUT_EMPLOYEE", "dataType", "string")),
    outEmployeeWorkShift (Map.of("dbName", "unified_query", "columnName1", "OUT_SHIFT", "dataType", "string")),
    outEmployeeSupervisor (Map.of("dbName", "unified_query", "columnName1", "SUPERVISOR", "dataType", "string")),
    lastname (Map.of("dbName", "unified_query", "columnName1", "LASTNAME", "dataType", "string")),
    
    // Location fields
    outStockRoom (Map.of("dbName", "unified_query", "columnName1", "OUT_STOCK_ROOM", "dataType", "string")),
    inStockRoom (Map.of("dbName", "unified_query", "columnName1", "IN_STOCK_ROOM", "dataType", "string")),
    outLocation (Map.of("dbName", "unified_query", "columnName1", "OUT_LOCATION", "dataType", "string")),
    inLocation (Map.of("dbName", "unified_query", "columnName1", "IN_LOCATION", "dataType", "string")),
    
    // Date and scheduling fields
    dueDate (Map.of("dbName", "unified_query", "columnName1", "DUE_DATE", "skipDateConversion", "true", "dataType", "date")),

    
    // Asset details
    manufacturer (Map.of("dbName", "unified_query", "columnName1", "MANUFACTURER", "dataType", "string")),
    workOrder (Map.of("dbName", "unified_query", "columnName1", "WORK_ORDER", "dataType", "string")),
    project (Map.of("dbName", "unified_query", "columnName1", "PROJECT", "dataType", "string")),
    contract (Map.of("dbName", "unified_query", "columnName1", "CONTRACT", "dataType", "string")),
    factoryCode (Map.of("dbName", "unified_query", "columnName1", "FACTORY_CODE", "dataType", "string")),
    workCenter (Map.of("dbName", "unified_query", "columnName1", "WORK_CENTER", "dataType", "string")),
    location (Map.of("dbName", "unified_query", "columnName1", "ISSUED_TO_LOCATION", "dataType", "string")),
    parentToolNum (Map.of("dbName", "unified_query", "columnName1", "PARENT_TOOL_NUM", "dataType", "string")),
    
    // Vendor fields (from GT_VEND_USE and G_VENDOR)
    vNumber (Map.of("dbName", "unified_query", "columnName1", "V_NUMBER", "dataType", "string")),
    vName (Map.of("dbName", "unified_query", "columnName1", "V_NAME", "dataType", "string")),
    siteCode (Map.of("dbName", "unified_query", "columnName1", "SITE_CODE", "dataType", "string")),
    poNumber (Map.of("dbName", "unified_query", "columnName1", "PO_NUMBER", "dataType", "string")),
    lineNumber (Map.of("dbName", "unified_query", "columnName1", "LINE_NUMBER", "dataType", "number")),
    releaseNum (Map.of("dbName", "unified_query", "columnName1", "RELEASE_NUM", "dataType", "number")),
    programCode (Map.of("dbName", "unified_query", "columnName1", "PROGRAM_CODE", "dataType", "string")),
    
    // Contact fields - Inbound
    inPrimaryLocContact (Map.of("dbName", "unified_query", "columnName1", "IN_PRIMARY_LOC_CONTACT", "dataType", "string")),
    inSecondaryLocContact (Map.of("dbName", "unified_query", "columnName1", "IN_SECONDARY_LOC_CONTACT", "dataType", "string")),
    inAlternateLocContact (Map.of("dbName", "unified_query", "columnName1", "IN_ALTERNATE_LOC_CONTACT", "dataType", "string")),
    inPrimaryGtLocContact (Map.of("dbName", "unified_query", "columnName1", "IN_PRIMARY_GT_LOC_CONTACT", "dataType", "string")),
    inSecondaryGtLocContact (Map.of("dbName", "unified_query", "columnName1", "IN_SECONDARY_GT_LOC_CONTACT", "dataType", "string")),
    inAlternateGtLocContact (Map.of("dbName", "unified_query", "columnName1", "IN_ALTERNATE_GT_LOC_CONTACT", "dataType", "string")),
    
    // Contact fields - Outbound
    outPrimaryLocContact (Map.of("dbName", "unified_query", "columnName1", "OUT_PRIMARY_LOC_CONTACT", "dataType", "string")),
    outSecondaryLocContact (Map.of("dbName", "unified_query", "columnName1", "OUT_SECONDARY_LOC_CONTACT", "dataType", "string")),
    outAlternateLocContact (Map.of("dbName", "unified_query", "columnName1", "OUT_ALTERNATE_LOC_CONTACT", "dataType", "string")),
    outPrimaryGtLocContact (Map.of("dbName", "unified_query", "columnName1", "OUT_PRIMARY_GT_LOC_CONTACT", "dataType", "string")),
    outSecondaryGtLocContact (Map.of("dbName", "unified_query", "columnName1", "OUT_SECONDARY_GT_LOC_CONTACT", "dataType", "string")),
    outAlternateGtLocContact (Map.of("dbName", "unified_query", "columnName1", "OUT_ALTERNATE_GT_LOC_CONTACT", "dataType", "string")),
    
    // Customer fields (from GT_CUST_TRANS and G_CUSTOMER)

    customerName (Map.of("dbName", "unified_query", "columnName1", "CUSTOMER_NAME", "dataType", "string")),
    owningContract (Map.of("dbName", "unified_query", "columnName1", "OWNING_CONTRACT", "dataType", "string")),
    contractAuthDoc (Map.of("dbName", "unified_query", "columnName1", "CONTRACT_AUTH_DOC", "dataType", "string")),
    contractAuthDate (Map.of("dbName", "unified_query", "columnName1", "CONTRACT_AUTH_DATE", "skipDateConversion", "true", "dataType", "date")),
    contractDate (Map.of("dbName", "unified_query", "columnName1", "CONTRACT_DATE", "skipDateConversion", "true", "dataType", "date")),
    receivingDocument (Map.of("dbName", "unified_query", "columnName1", "RECEIVING_DOCUMENT", "dataType", "string")),
    
    // Additional fields to match 69-field UNION structure
    businessUnit (Map.of("dbName", "unified_query", "columnName1", "BUSINESS_UNIT", "dataType", "string")),
    uidHdrsn (Map.of("dbName", "unified_query", "columnName1", "UID_HDRSN", "dataType", "number")),
    gtCustTransPk (Map.of("dbName", "unified_query", "columnName1", "GT_CUST_TRANS_PK", "dataType", "number")),
    custUseInMtsn (Map.of("dbName", "unified_query", "columnName1", "CUST_USE_IN_MTSN", "dataType", "number")),
    custUseOutMtsn (Map.of("dbName", "unified_query", "columnName1", "CUST_USE_OUT_MTSN", "dataType", "number")),
    gtToolUsePk (Map.of("dbName", "unified_query", "columnName1", "GT_TOOL_USE_PK", "dataType", "number")),
    toolUseInMtsn (Map.of("dbName", "unified_query", "columnName1", "TOOL_USE_IN_MTSN", "dataType", "number")),
    toolUseOutMtsn (Map.of("dbName", "unified_query", "columnName1", "TOOL_USE_OUT_MTSN", "dataType", "number")),
    gtVendUsePk (Map.of("dbName", "unified_query", "columnName1", "GT_VEND_USE_PK", "dataType", "number")),
    vendUseMtsn (Map.of("dbName", "unified_query", "columnName1", "VEND_USE_MTSN", "dataType", "number")),
    transType (Map.of("dbName", "unified_query", "columnName1", "TRANS_TYPE", "dataType", "string")),
    compositeKey (Map.of("dbName", "unified_query", "columnName1", "COMPOSITE_KEY", "dataType", "string"));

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