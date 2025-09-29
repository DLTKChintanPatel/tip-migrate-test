package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public  enum ReceiverNumberFindFromColumns {
    // Bug 2441819: Added dataType information for case-insensitive sorting support
    // Field types verified from RiRecord.java domain entity
    partNumber(Map.of("dbName", "RI_RECORD", "columnName1", "PART_NUMBER", "dataType", "string")),
    receiverNum(Map.of("dbName", "RI_RECORD", "columnName1", "RECEIVER_NUM", "dataType", "string")),
    lineNumber(Map.of("dbName", "RI_RECORD", "columnName1", "LINE_NUMBER", "dataType", "number")),
    poNumber(Map.of("dbName", "RI_RECORD", "columnName1", "PO_NUMBER", "dataType", "string")),
    supplier(Map.of("dbName", "RI_RECORD", "columnName1", "SUPPLIER", "dataType", "string")),
    siteCode(Map.of("dbName", "RI_RECORD", "columnName1", "SITE_CODE", "dataType", "string")),
    dateRec(Map.of("dbName", "RI_RECORD", "columnName1", "DATE_REC", "dataType", "date")),
    dateInsp(Map.of("dbName", "RI_RECORD", "columnName1", "DATE_INSP", "dataType", "date")),
    inspBy(Map.of("dbName", "RI_RECORD", "columnName1", "INSP_BY", "dataType", "string")),
    dueDate(Map.of("dbName", "RI_RECORD", "columnName1", "DUE_DATE", "dataType", "date")),
    wdsProject(Map.of("dbName", "RI_RECORD", "columnName1", "WDS_PROJECT", "dataType", "string")),
    lotQty(Map.of("dbName", "RI_RECORD", "columnName1", "LOT_QTY", "dataType", "number")),
    dateModified(Map.of("dbName", "RI_RECORD", "columnName1", "DATE_MODIFIED", "dataType", "date")),
    partGroup(Map.of("dbName", "RI_RECORD", "columnName1", "PART_GROUP", "dataType", "string")),
    commRefNum(Map.of("dbName", "RI_RECORD", "columnName1", "COMM_REF_NUM", "dataType", "string")),
    programCode(Map.of("dbName", "RI_RECORD", "columnName1", "PROGRAM_CODE", "dataType", "string")),
    partCriticalityCode(Map.of("dbName", "RI_RECORD", "columnName1", "PART_CRITICALITY_CODE", "dataType", "string")),
    customerNumber(Map.of("dbName", "RI_RECORD", "columnName1", "CUSTOMER_NUMBER", "dataType", "string")),
    businessUnit(Map.of("dbName", "RI_RECORD", "columnName1", "BUSINESS_UNIT", "dataType", "string")),
    dateCompleted(Map.of("dbName", "RI_RECORD", "columnName1", "DATE_COMPLETED", "dataType", "date"));


    private  Map<String, String> receiverNumberlistColumnIndicator;

    private ReceiverNumberFindFromColumns( Map<String, String> auditlistColumnIndicator) {
        this.receiverNumberlistColumnIndicator = auditlistColumnIndicator;
    }

    public  Map<String, String> getReceiverNumberlistColumnIndicator() {
        return receiverNumberlistColumnIndicator;
    }

    public static  Map<String, String> getMappedColumn(String key){
        for (ReceiverNumberFindFromColumns mapper : ReceiverNumberFindFromColumns.values()) {
            if (mapper.name().equalsIgnoreCase(key)) {
                return mapper.getReceiverNumberlistColumnIndicator();
            }
        }
        return null;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(
                        Enum::name,
                        ReceiverNumberFindFromColumns::getReceiverNumberlistColumnIndicator
                ));
    }
}