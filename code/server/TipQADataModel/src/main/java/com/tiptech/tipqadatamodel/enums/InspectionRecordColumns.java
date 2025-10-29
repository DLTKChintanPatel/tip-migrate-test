package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

// Bug 2441819: Added dataType information for case-insensitive sorting support
    // Data types verified from IpRecord.java, GItemMaster.java, and related domain entities
    public enum InspectionRecordColumns {
    dateInsp(Map.of("dbName", "IP_RECORD", "columnName1", "DATE_INSP", "dataType", "date")),
    workOrder(Map.of("dbName", "IP_RECORD", "columnName1", "WORK_ORDER", "dataType", "string")),
    partNumber(Map.of("dbName", "IP_RECORD", "columnName1", "PART_NUMBER", "dataType", "string")),
    partDesc(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_DESC", "dataType", "string")),
    partRevision(Map.of("dbName", "IP_RECORD", "columnName1", "PART_REVISION", "dataType", "string")),
    partCriticalityCode(Map.of("dbName", "IP_RECORD", "columnName1", "PART_CRITICALITY_CODE", "dataType", "string")),
    partCriticalityDesc(Map.of("dbName", "G_PART_CRITICALITY", "columnName1", "PART_CRITICALITY_DESC", "dataType", "string")),
    operationCode(Map.of("dbName", "IP_RECORD", "columnName1", "OPERATION_CODE", "dataType", "string")),
    stepOrder(Map.of("dbName", "IP_RECORD", "columnName1", "STEP_ORDER", "dataType", "number")),
    stepOrderSub(Map.of("dbName", "IP_RECORD", "columnName1", "STEP_ORDER_SUB", "dataType", "number")),
    programCode(Map.of("dbName", "IP_RECORD", "columnName1", "PROGRAM_CODE", "dataType", "string")),
    workCenter(Map.of("dbName", "IP_RECORD", "columnName1", "WORK_CENTER", "dataType", "string")),
    lotQty(Map.of("dbName", "IP_RECORD", "columnName1", "LOT_QTY", "dataType", "number")),
    commRefNum(Map.of("dbName", "IP_RECORD", "columnName1", "COMM_REF_NUM", "dataType", "string")),
    orderDate(Map.of("dbName", "IP_RECORD", "columnName1", "ORDER_DATE", "dataType", "date", "skipDateConversion", "true")),
    dueDate(Map.of("dbName", "IP_RECORD", "columnName1", "DUE_DATE", "dataType", "date", "skipDateConversion", "true")),
    location(Map.of("dbName", "IP_RECORD", "columnName1", "LOCATION", "dataType", "string")),
    project(Map.of("dbName", "IP_RECORD", "columnName1", "PROJECT", "dataType", "string")),
    contract(Map.of("dbName", "IP_RECORD", "columnName1", "CONTRACT", "dataType", "string")),
    factoryCode(Map.of("dbName", "IP_RECORD", "columnName1", "FACTORY_CODE", "dataType", "string")),
    drawingRev(Map.of("dbName", "IP_RECORD", "columnName1", "DRAWING_REV", "dataType", "string")),
    iptype(Map.of("dbName", "IP_RECORD", "columnName1", "IPTYPE", "dataType", "string")),
    partGroup(Map.of("dbName", "IP_RECORD", "columnName1", "PART_GROUP", "dataType", "string")),
    qtyAccepted(Map.of("dbName", "IP_RECORD", "columnName1", "QTY_ACCEPTED", "dataType", "number")),
    qtyScrap(Map.of("dbName", "IP_RECORD", "columnName1", "QTY_SCRAP", "dataType", "number")),
    qtyMrb(Map.of("dbName", "IP_RECORD", "columnName1", "QTY_MRB", "dataType", "number")),
    country(Map.of("dbName", "IP_RECORD", "columnName1", "COUNTRY", "dataType", "string")),
    dateCompleted(Map.of("dbName", "IP_RECORD", "columnName1", "DATE_COMPLETED", "dataType", "date")),
    hostOrderNumber(Map.of("dbName", "IP_RECORD", "columnName1", "HOST_ORDER_NUMBER", "dataType", "string")),
    ipsn(Map.of("dbName", "IP_RECORD", "columnName1", "IPSN", "dataType", "number")),
    inspStatus(Map.of("dbName", "IP_RECORD", "columnName1", "INSP_STATUS", "dataType", "string")),
    currentOperation(Map.of("dbName", "IP_RECORD", "columnName1", "CURRENT_OPERATION", "dataType", "string")),
    currentOperDesc(Map.of("dbName", "IP_RECORD", "columnName1", "CURRENT_OPER_DESC", "dataType", "string")),
    drawingNumber(Map.of("dbName", "IP_RECORD", "columnName1", "DRAWING_NUMBER", "dataType", "string")),
    supplierPartNumber(Map.of("dbName", "IP_RECORD", "columnName1", "SUPPLIER_PART_NUMBER", "dataType", "string")),
    mfgProcessRef(Map.of("dbName", "IP_RECORD", "columnName1", "MFG_PROCESS_REF", "dataType", "string")),
    mfgPartNumber(Map.of("dbName", "IP_RECORD", "columnName1", "MFG_PART_NUMBER", "dataType", "string")),
    partPlanner(Map.of("dbName", "IP_RECORD", "columnName1", "PART_PLANNER", "dataType", "string")),
    isKeyDataModified(Map.of("dbName", "IP_RECORD", "columnName1", "IS_KEY_DATA_MODIFIED", "dataType", "string")),
    checkedOut(Map.of("dbName", "IP_RECORD", "columnName1", "CHECKED_OUT", "dataType", "string")),
    checkedOutBy(Map.of("dbName", "IP_RECORD", "columnName1", "CHECKED_OUT_BY", "dataType", "string")),
    copiedOffline(Map.of("dbName", "IP_RECORD", "columnName1", "COPIED_OFFLINE", "dataType", "string")),
    warehouse(Map.of("dbName", "IP_RECORD", "columnName1", "WAREHOUSE", "dataType", "string")),
    reinspect(Map.of("dbName", "IP_RECORD", "columnName1", "REINSPECT", "dataType", "string")),
    startedBy(Map.of("dbName", "IP_RECORD", "columnName1", "STARTED_BY", "dataType", "string")),
    inspBy(Map.of("dbName", "IP_RECORD", "columnName1", "INSP_BY", "dataType", "string")),
    fracasIdentifier(Map.of("dbName", "IP_RECORD", "columnName1", "FRACAS_IDENTIFIER", "dataType", "string")),
    productGroup(Map.of("dbName", "IP_RECORD", "columnName1", "PRODUCT_GROUP", "dataType", "string")),
    productSubgroup(Map.of("dbName", "IP_RECORD", "columnName1", "PRODUCT_SUBGROUP", "dataType", "string")),
    workSupervisor(Map.of("dbName", "IP_RECORD", "columnName1", "WORK_SUPERVISOR", "dataType", "string")),
    salesOrderNumber(Map.of("dbName", "IP_RECORD", "columnName1", "SALES_ORDER_NUMBER", "dataType", "string")),
    salesOrderLineNumber(Map.of("dbName", "IP_RECORD", "columnName1", "SALES_ORDER_LINE_NUMBER", "dataType", "string")),
    customerNumber(Map.of("dbName", "IP_RECORD", "columnName1", "CUSTOMER_NUMBER", "dataType", "string")),
    hostOrganization(Map.of("dbName", "IP_RECORD", "columnName1", "HOST_ORGANIZATION", "dataType", "string")),
    typeCode(Map.of("dbName", "IP_RECORD", "columnName1", "TYPE_CODE", "dataType", "string")),
    isSerialized(Map.of("dbName", "IP_RECORD", "columnName1", "IS_SERIALIZED", "dataType", "string")),
    dateModified(Map.of("dbName", "IP_RECORD", "columnName1", "DATE_MODIFIED", "dataType", "date")),
    whoModified(Map.of("dbName", "IP_RECORD", "columnName1", "WHO_MODIFIED", "dataType", "string")),
    revision(Map.of("dbName", "IP_RECORD", "columnName1", "REVISION", "dataType", "number")),
    ipRecordPk(Map.of("dbName", "IP_RECORD", "columnName1", "IP_RECORD_PK", "dataType", "number")),
    typeRev(Map.of("dbName", "IP_RECORD", "columnName1", "TYPE_REV", "dataType", "number")),
    fromHost(Map.of("dbName", "IP_RECORD", "columnName1", "FROM_HOST", "dataType", "string")),
    serializedFrmHst(Map.of("dbName", "IP_RECORD", "columnName1", "SERIALIZED_FRM_HST", "dataType", "string")),
    isLotControlled(Map.of("dbName", "IP_RECORD", "columnName1", "IS_LOT_CONTROLLED", "dataType", "string")),
    lotResultMtsn(Map.of("dbName", "IP_RECORD", "columnName1", "LOT_RESULT_MTSN", "dataType", "number")),
    rStatus(Map.of("dbName", "IP_RECORD", "columnName1", "R_STATUS", "dataType", "string")),
    attachmentGrp(Map.of("dbName", "IP_RECORD", "columnName1", "ATTACHMENT_GRP", "dataType", "number")),
    usedInZ14Samp(Map.of("dbName", "IP_RECORD", "columnName1", "USED_IN_Z14_SAMP", "dataType", "string")),
    businessUnit(Map.of("dbName", "IP_RECORD", "columnName1", "BUSINESS_UNIT", "dataType", "string")),
    usedIn1916Samp(Map.of("dbName", "IP_RECORD", "columnName1", "USED_IN_1916_SAMP", "dataType", "string")),
    supplier(Map.of("dbName", "IP_RECORD", "columnName1", "SUPPLIER", "dataType", "string")),
    additionalChanges(Map.of("dbName", "IP_RECORD", "columnName1", "ADDITIONAL_CHANGES", "dataType", "string")),
    origLotQty(Map.of("dbName", "IP_RECORD", "columnName1", "ORIG_LOT_QTY", "dataType", "number")),
    auditCommentsMtsn(Map.of("dbName", "IP_RECORD", "columnName1", "AUDIT_COMMENTS_MTSN", "dataType", "number")),
    projectDesc(Map.of("dbName", "G_PROJECT", "columnName1", "PROJECT_DESC", "dataType", "string")),
    customerName(Map.of("dbName", "G_CUSTOMER", "columnName1", "CUSTOMER_NAME", "dataType", "string"));

    private Map<String, String> ipRecordListColumnIndicator;

    private InspectionRecordColumns(Map<String, String> ipRecordListColumnIndicator) {
        this.ipRecordListColumnIndicator = ipRecordListColumnIndicator;
    }

    public  Map<String, String> getIpRecordListColumnIndicator() {
        return ipRecordListColumnIndicator;
    }

    public static Map<String, String> getMappedColumn(String key) {
        for (InspectionRecordColumns mapper : InspectionRecordColumns.values()) {
            if (mapper.name().equalsIgnoreCase(key)) {
                return mapper.getIpRecordListColumnIndicator();
            }
        }
        return null;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(
                        Enum::name,
                        InspectionRecordColumns::getIpRecordListColumnIndicator
                ));
    }
}
