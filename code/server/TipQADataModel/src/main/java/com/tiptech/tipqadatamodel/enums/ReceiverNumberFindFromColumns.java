package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public  enum ReceiverNumberFindFromColumns {

    partNumber(Map.of("dbName", "RI_RECORD", "columnName1", "PART_NUMBER")),
    receiverNum(Map.of("dbName", "RI_RECORD", "columnName1", "RECEIVER_NUM")),
    lineNumber(Map.of("dbName", "RI_RECORD", "columnName1", "LINE_NUMBER")),
    poNumber(Map.of("dbName", "RI_RECORD", "columnName1", "PO_NUMBER")),
    supplier(Map.of("dbName", "RI_RECORD", "columnName1", "SUPPLIER")),
    siteCode(Map.of("dbName", "RI_RECORD", "columnName1", "SITE_CODE")),
    dateRec(Map.of("dbName", "RI_RECORD", "columnName1", "DATE_REC")),
    dateInsp(Map.of("dbName", "RI_RECORD", "columnName1", "DATE_INSP")),
    inspBy(Map.of("dbName", "RI_RECORD", "columnName1", "INSP_BY")),
    dueDate(Map.of("dbName", "RI_RECORD", "columnName1", "DUE_DATE")),
    wdsProject(Map.of("dbName", "RI_RECORD", "columnName1", "WDS_PROJECT")),
    lotQty(Map.of("dbName", "RI_RECORD", "columnName1", "LOT_QTY")),
    dateModified(Map.of("dbName", "RI_RECORD", "columnName1", "DATE_MODIFIED")),
    partGroup(Map.of("dbName", "RI_RECORD", "columnName1", "PART_GROUP")),
    commRefNum(Map.of("dbName", "RI_RECORD", "columnName1", "COMM_REF_NUM")),
    programCode(Map.of("dbName", "RI_RECORD", "columnName1", "PROGRAM_CODE")),
    partCriticalityCode(Map.of("dbName", "RI_RECORD", "columnName1", "PART_CRITICALITY_CODE")),
    customerNumber(Map.of("dbName", "RI_RECORD", "columnName1", "CUSTOMER_NUMBER")),
    businessUnit(Map.of("dbName", "RI_RECORD", "columnName1", "BUSINESS_UNIT"));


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