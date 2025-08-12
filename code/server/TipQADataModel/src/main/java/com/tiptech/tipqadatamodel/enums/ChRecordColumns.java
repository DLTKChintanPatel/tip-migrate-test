package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum ChRecordColumns {
    chnumber (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CHNUMBER")),
    chsn (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CHSN")),
    chStatus (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CH_STATUS")),
    chRev (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CH_REV")),
    chSummary (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CH_SUMMARY")),
    chAuthor (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CH_AUTHOR")),
    authorName (Map.of("dbName", "ID2", "columnName1", "FIRSTNAME", "aliasName1" ,"AUTHOR_FIRST",
            "columnName2", "LASTNAME", "aliasName2" ,"AUTHOR_LAST")),
    chDateCreat (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CH_DATE_CREAT")),
    chDateAware (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CH_DATE_AWARE")),
    processDateWcl (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "PROCESS_DATE_WCL")),
    product (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "PRODUCT")),
    systemic (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "SYSTEMIC")),
    chWhoResp (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CH_WHO_RESP")),
    assignedToName (Map.of("dbName", "ID1", "columnName1", "FIRSTNAME", "aliasName1" ,"ASSIGN_FIRST",
            "columnName2", "LASTNAME", "aliasName2" ,"ASSIGN_LAST")),
    chDeptResp (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CH_DEPT_RESP")),
    reportedByName (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "REPORTED_BY_NAME")),
    reportedByAddr1 (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "REPORTED_BY_ADDR1")),
    reportedByAddr2 (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "REPORTED_BY_ADDR2")),
    reportedByAddr3 (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "REPORTED_BY_ADDR3")),
    reportedByCity (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "REPORTED_BY_CITY")),
    reportedByState (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "REPORTED_BY_STATE")),
    reportedByZip (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "REPORTED_BY_ZIP")),
    reportedByOccu (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "REPORTED_BY_OCCUP")),
    reportedByPhone (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "REPORTED_BY_PHONE")),
    reportedByFax (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "REPORTED_BY_FAX")),
    reportedByEmail (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "REPORTED_BY_EMAIL")),
    sourceCode (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "SOURCE_CODE")),
    fracasIdentifier (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "FRACAS_IDENTIFIER")),
    customerNumber (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_NUMBER")),
    customerName (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_NAME")),
    customerAddr1 (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_ADDR1")),
    customerAddr2 (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_ADDR2")),
    customerAddr3 (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_ADDR3")),
    customerAddr4 (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_ADDR4")),
    customerCity (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_CITY")),
    customerState (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_STATE")),
    customerZip (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_ZIP")),
    customerType (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_TYPE")),
    customerPhone (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_PHONE")),
    customerFax (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_FAX")),
    customerCountry (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_COUNTRY")),
    customerEmail (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_EMAIL")),
    institution (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "INSTITUTION")),
    customerContact (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_CONTACT")),
    customerHostAddressId (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CUSTOMER_HOST_ADDRESS_ID")),
    chType (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CH_TYPE")),
    nextEscDate (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "NEXT_ESC_DATE")),
    lastEscLoginid (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "LAST_ESC_LOGINID")),
    chLotQty (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CH_LOT_QTY")),
    chQtyCh (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "CH_QTY_CH")),
    businessUnit (Map.of("dbName", "CH_IDENTIFICATION", "columnName1", "BUSINESS_UNIT"));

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