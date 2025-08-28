package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum ChRecordColumns {
    // Bug 2441819: Added dataType information for case-insensitive sorting support
    // Data types verified from ChIdentification.java and AcIds.java domain entities
    chnumber (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CHNUMBER", "dataType", "string")),
    chsn (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CHSN", "dataType", "number")),
    chStatus (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CH_STATUS", "dataType", "string")),
    chRev (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CH_REV", "dataType", "string")),
    chSummary (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CH_SUMMARY", "dataType", "string")),
    chAuthor (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CH_AUTHOR", "dataType", "string")),
    authorName (Map.of("dbName", "ID2", "columnName1", "FIRSTNAME", "aliasName1" ,"AUTHOR_FIRST",
            "columnName2", "LASTNAME", "aliasName2" ,"AUTHOR_LAST", "dataType", "string")),
    chDateCreat (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CH_DATE_CREAT", "dataType", "date")),
    chDateAware (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CH_DATE_AWARE", "dataType", "date")),
    processDateWcl (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "PROCESS_DATE_WCL", "dataType", "date")),
    product (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "PRODUCT", "dataType", "string")),
    systemic (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "SYSTEMIC", "dataType", "string")),
    chWhoResp (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CH_WHO_RESP", "dataType", "string")),
    assignedToName (Map.of("dbName", "ID1", "columnName1", "FIRSTNAME", "aliasName1" ,"ASSIGN_FIRST",
            "columnName2", "LASTNAME", "aliasName2" ,"ASSIGN_LAST", "dataType", "string")),
    chDeptResp (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CH_DEPT_RESP", "dataType", "string")),
    reportedByName (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "REPORTED_BY_NAME", "dataType", "string")),
    reportedByAddr1 (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "REPORTED_BY_ADDR1", "dataType", "string")),
    reportedByAddr2 (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "REPORTED_BY_ADDR2", "dataType", "string")),
    reportedByAddr3 (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "REPORTED_BY_ADDR3", "dataType", "string")),
    reportedByCity (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "REPORTED_BY_CITY", "dataType", "string")),
    reportedByState (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "REPORTED_BY_STATE", "dataType", "string")),
    reportedByZip (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "REPORTED_BY_ZIP", "dataType", "string")),
    reportedByOccu (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "REPORTED_BY_OCCUP", "dataType", "string")),
    reportedByPhone (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "REPORTED_BY_PHONE", "dataType", "string")),
    reportedByFax (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "REPORTED_BY_FAX", "dataType", "string")),
    reportedByEmail (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "REPORTED_BY_EMAIL", "dataType", "string")),
    sourceCode (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "SOURCE_CODE", "dataType", "string")),
    fracasIdentifier (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "FRACAS_IDENTIFIER", "dataType", "string")),
    customerNumber (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_NUMBER", "dataType", "string")),
    customerName (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_NAME", "dataType", "string")),
    customerAddr1 (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_ADDR1", "dataType", "string")),
    customerAddr2 (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_ADDR2", "dataType", "string")),
    customerAddr3 (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_ADDR3", "dataType", "string")),
    customerAddr4 (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_ADDR4", "dataType", "string")),
    customerCity (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_CITY", "dataType", "string")),
    customerState (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_STATE", "dataType", "string")),
    customerZip (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_ZIP", "dataType", "string")),
    customerType (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_TYPE", "dataType", "string")),
    customerPhone (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_PHONE", "dataType", "string")),
    customerFax (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_FAX", "dataType", "string")),
    customerCountry (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_COUNTRY", "dataType", "string")),
    customerEmail (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_EMAIL", "dataType", "string")),
    institution (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "INSTITUTION", "dataType", "string")),
    customerContact (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_CONTACT", "dataType", "string")),
    customerHostAddressId (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_HOST_ADDRESS_ID", "dataType", "string")),
    chType (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CH_TYPE", "dataType", "string")),
    nextEscDate (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "NEXT_ESC_DATE", "dataType", "date")),
    lastEscLoginid (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "LAST_ESC_LOGINID", "dataType", "string")),
    chLotQty (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CH_LOT_QTY", "dataType", "number")),
    chQtyCh (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CH_QTY_CH", "dataType", "number")),
    businessUnit (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "BUSINESS_UNIT", "dataType", "string"));

    private final Map<String, String> chRecordListColumnIndicator;

    private ChRecordColumns(Map<String, String> chRecordListColumnIndicator) {
        this.chRecordListColumnIndicator = chRecordListColumnIndicator;
    }

    public Map<String, String> getChRecordListColumnIndicator() {
        return chRecordListColumnIndicator;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(
                        Enum::name,
                        ChRecordColumns::getChRecordListColumnIndicator
                ));
    }
}