package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum InspectionRecordColumns {
    dateInsp(Map.of("dbName", "IP_RECORD", "columnName1", "DATE_INSP", "forceDateToConvertTimezone", "true")),
    workOrder(Map.of("dbName", "IP_RECORD", "columnName1", "WORK_ORDER")),
    partNumber(Map.of("dbName", "IP_RECORD", "columnName1", "PART_NUMBER")),
    partDesc(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_DESC")),
    partRevision(Map.of("dbName", "IP_RECORD", "columnName1", "PART_REVISION")),
    partCriticalityCode(Map.of("dbName", "IP_RECORD", "columnName1", "PART_CRITICALITY_CODE")),
    partCriticalityDesc(Map.of("dbName", "G_PART_CRITICALITY", "columnName1", "PART_CRITICALITY_DESC")),
    operationCode(Map.of("dbName", "IP_RECORD", "columnName1", "OPERATION_CODE")),
    stepOrder(Map.of("dbName", "IP_RECORD", "columnName1", "STEP_ORDER")),
    stepOrderSub(Map.of("dbName", "IP_RECORD", "columnName1", "STEP_ORDER_SUB")),
    programCode(Map.of("dbName", "IP_RECORD", "columnName1", "PROGRAM_CODE")),
    workCenter(Map.of("dbName", "IP_RECORD", "columnName1", "WORK_CENTER")),
    lotQty(Map.of("dbName", "IP_RECORD", "columnName1", "LOT_QTY")),
    commRefNum(Map.of("dbName", "IP_RECORD", "columnName1", "COMM_REF_NUM")),
    orderDate(Map.of("dbName", "IP_RECORD", "columnName1", "ORDER_DATE", "skipDateConversion", "true")),
    dueDate(Map.of("dbName", "IP_RECORD", "columnName1", "DUE_DATE", "skipDateConversion", "true")),
    location(Map.of("dbName", "IP_RECORD", "columnName1", "LOCATION")),
    project(Map.of("dbName", "IP_RECORD", "columnName1", "PROJECT")),
    contract(Map.of("dbName", "IP_RECORD", "columnName1", "CONTRACT")),
    factoryCode(Map.of("dbName", "IP_RECORD", "columnName1", "FACTORY_CODE")),
    drawingRev(Map.of("dbName", "IP_RECORD", "columnName1", "DRAWING_REV")),
    iptype(Map.of("dbName", "IP_RECORD", "columnName1", "IPTYPE")),
    partGroup(Map.of("dbName", "IP_RECORD", "columnName1", "PART_GROUP")),
    qtyAccepted(Map.of("dbName", "IP_RECORD", "columnName1", "QTY_ACCEPTED")),
    qtyScrap(Map.of("dbName", "IP_RECORD", "columnName1", "QTY_SCRAP")),
    qtyMrb(Map.of("dbName", "IP_RECORD", "columnName1", "QTY_MRB")),
    country(Map.of("dbName", "IP_RECORD", "columnName1", "COUNTRY")),
    dateCompleted(Map.of("dbName", "IP_RECORD", "columnName1", "DATE_COMPLETED")),
    hostOrderNumber(Map.of("dbName", "IP_RECORD", "columnName1", "HOST_ORDER_NUMBER")),
    ipsn(Map.of("dbName", "IP_RECORD", "columnName1", "IPSN")),
    inspStatus(Map.of("dbName", "IP_RECORD", "columnName1", "INSP_STATUS")),
    currentOperation(Map.of("dbName", "IP_RECORD", "columnName1", "CURRENT_OPERATION")),
    currentOperDesc(Map.of("dbName", "IP_RECORD", "columnName1", "CURRENT_OPER_DESC")),
    drawingNumber(Map.of("dbName", "IP_RECORD", "columnName1", "DRAWING_NUMBER")),
    supplierPartNumber(Map.of("dbName", "IP_RECORD", "columnName1", "SUPPLIER_PART_NUMBER")),
    mfgProcessRef(Map.of("dbName", "IP_RECORD", "columnName1", "MFG_PROCESS_REF")),
    mfgPartNumber(Map.of("dbName", "IP_RECORD", "columnName1", "MFG_PART_NUMBER")),
    partPlanner(Map.of("dbName", "IP_RECORD", "columnName1", "PART_PLANNER")),
    isKeyDataModified(Map.of("dbName", "IP_RECORD", "columnName1", "IS_KEY_DATA_MODIFIED")),
    checkedOut(Map.of("dbName", "IP_RECORD", "columnName1", "CHECKED_OUT")),
    checkedOutBy(Map.of("dbName", "IP_RECORD", "columnName1", "CHECKED_OUT_BY")),
    copiedOffline(Map.of("dbName", "IP_RECORD", "columnName1", "COPIED_OFFLINE")),
    warehouse(Map.of("dbName", "IP_RECORD", "columnName1", "WAREHOUSE")),
    reinspect(Map.of("dbName", "IP_RECORD", "columnName1", "REINSPECT")),
    startedBy(Map.of("dbName", "IP_RECORD", "columnName1", "STARTED_BY")),
    inspBy(Map.of("dbName", "IP_RECORD", "columnName1", "INSP_BY")),
    fracasIdentifier(Map.of("dbName", "IP_RECORD", "columnName1", "FRACAS_IDENTIFIER")),
    productGroup(Map.of("dbName", "IP_RECORD", "columnName1", "PRODUCT_GROUP")),
    productSubgroup(Map.of("dbName", "IP_RECORD", "columnName1", "PRODUCT_SUBGROUP")),
    workSupervisor(Map.of("dbName", "IP_RECORD", "columnName1", "WORK_SUPERVISOR")),
    salesOrderNumber(Map.of("dbName", "IP_RECORD", "columnName1", "SALES_ORDER_NUMBER")),
    salesOrderLineNumber(Map.of("dbName", "IP_RECORD", "columnName1", "SALES_ORDER_LINE_NUMBER")),
    customerNumber(Map.of("dbName", "IP_RECORD", "columnName1", "CUSTOMER_NUMBER")),
    hostOrganization(Map.of("dbName", "IP_RECORD", "columnName1", "HOST_ORGANIZATION")),
    typeCode(Map.of("dbName", "IP_RECORD", "columnName1", "TYPE_CODE")),
    isSerialized(Map.of("dbName", "IP_RECORD", "columnName1", "IS_SERIALIZED")),
    dateModified(Map.of("dbName", "IP_RECORD", "columnName1", "DATE_MODIFIED")),
    whoModified(Map.of("dbName", "IP_RECORD", "columnName1", "WHO_MODIFIED")),
    revision(Map.of("dbName", "IP_RECORD", "columnName1", "REVISION")),
    ipRecordPk(Map.of("dbName", "IP_RECORD", "columnName1", "IP_RECORD_PK")),
    typeRev(Map.of("dbName", "IP_RECORD", "columnName1", "TYPE_REV")),
    fromHost(Map.of("dbName", "IP_RECORD", "columnName1", "FROM_HOST")),
    serializedFrmHst(Map.of("dbName", "IP_RECORD", "columnName1", "SERIALIZED_FRM_HST")),
    isLotControlled(Map.of("dbName", "IP_RECORD", "columnName1", "IS_LOT_CONTROLLED")),
    lotResultMtsn(Map.of("dbName", "IP_RECORD", "columnName1", "LOT_RESULT_MTSN")),
    rStatus(Map.of("dbName", "IP_RECORD", "columnName1", "R_STATUS")),
    attachmentGrp(Map.of("dbName", "IP_RECORD", "columnName1", "ATTACHMENT_GRP")),
    usedInZ14Samp(Map.of("dbName", "IP_RECORD", "columnName1", "USED_IN_Z14_SAMP")),
    businessUnit(Map.of("dbName", "IP_RECORD", "columnName1", "BUSINESS_UNIT")),
    usedIn1916Samp(Map.of("dbName", "IP_RECORD", "columnName1", "USED_IN_1916_SAMP")),
    supplier(Map.of("dbName", "IP_RECORD", "columnName1", "SUPPLIER")),
    additionalChanges(Map.of("dbName", "IP_RECORD", "columnName1", "ADDITIONAL_CHANGES")),
    origLotQty(Map.of("dbName", "IP_RECORD", "columnName1", "ORIG_LOT_QTY")),
    auditCommentsMtsn(Map.of("dbName", "IP_RECORD", "columnName1", "AUDIT_COMMENTS_MTSN")),
    projectDesc(Map.of("dbName", "G_PROJECT", "columnName1", "PROJECT_DESC")),
    customerName(Map.of("dbName", "G_CUSTOMER", "columnName1", "CUSTOMER_NAME"));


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
