package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum ReceivingInspectionRecordColumns {

    receiverNum(Map.of("dbName", "RI_RECORD", "columnName1", "RECEIVER_NUM", "dataType", "string")),
    risn(Map.of("dbName", "RI_RECORD", "columnName1", "RISN", "dataType", "number")),
    inspOrigin(Map.of("dbName", "RI_RECORD", "columnName1", "INSP_ORIGIN", "dataType", "string")),
    inspStatus(Map.of("dbName", "RI_RECORD", "columnName1", "INSP_STATUS", "dataType", "string")),
    inspPriority(Map.of("dbName", "RI_RECORD", "columnName1", "INSP_PRIORITY", "dataType", "string")),
    partNumber(Map.of("dbName", "RI_RECORD", "columnName1", "PART_NUMBER", "dataType", "string")),
    lotQty(Map.of("dbName", "RI_RECORD", "columnName1", "LOT_QTY", "dataType", "number")),
    partCriticalityCode(Map.of("dbName", "RI_RECORD", "columnName1", "PART_CRITICALITY_CODE", "dataType", "string")),
    partFamily(Map.of("dbName", "RI_RECORD", "columnName1", "PART_FAMILY", "dataType", "string")),
    supplier(Map.of("dbName", "RI_RECORD", "columnName1", "SUPPLIER", "dataType", "string")),
    siteCode(Map.of("dbName", "RI_RECORD", "columnName1", "SITE_CODE", "dataType", "string")),
    supplierPartNumber(Map.of("dbName", "RI_RECORD", "columnName1", "SUPPLIER_PART_NUMBER", "dataType", "string")),
    manufacturer(Map.of("dbName", "RI_RECORD", "columnName1", "MANUFACTURER", "dataType", "string")),
    mfgPartNumber(Map.of("dbName", "RI_RECORD", "columnName1", "MFG_PART_NUMBER", "dataType", "string")),
    mfgCageCode(Map.of("dbName", "RI_RECORD", "columnName1", "MFG_CAGE_CODE", "dataType", "string")),
    dueDate(Map.of("dbName", "RI_RECORD", "columnName1", "DUE_DATE", "dataType", "date", "skipDateConversion", "true")),
    unitOfMeasure(Map.of("dbName", "RI_RECORD", "columnName1", "UNIT_OF_MEASURE", "dataType", "string")),
    poNumber(Map.of("dbName", "RI_RECORD", "columnName1", "PO_NUMBER", "dataType", "string")),
    releaseNum(Map.of("dbName", "RI_RECORD", "columnName1", "RELEASE_NUM", "dataType", "number")),
    lineNumber(Map.of("dbName", "RI_RECORD", "columnName1", "LINE_NUMBER", "dataType", "number")),
    purchPrice(Map.of("dbName", "RI_RECORD", "columnName1", "PURCH_PRICE", "dataType", "number")),
    receiptLine(Map.of("dbName", "RI_RECORD", "columnName1", "RECEIPT_LINE", "dataType", "number")),
    inspBy(Map.of("dbName", "RI_RECORD", "columnName1", "INSP_BY", "dataType", "string")),
    dateInsp(Map.of("dbName", "RI_RECORD", "columnName1", "DATE_INSP", "dataType", "datetime")),
    qtyAccepted(Map.of("dbName", "RI_RECORD", "columnName1", "QTY_ACCEPTED", "dataType", "number")),
    qtyRejected(Map.of("dbName", "RI_RECORD", "columnName1", "QTY_REJECTED", "dataType", "number")),
    qtyMrb(Map.of("dbName", "RI_RECORD", "columnName1", "QTY_MRB", "dataType", "number")),
    qtyScrap(Map.of("dbName", "RI_RECORD", "columnName1", "QTY_SCRAP", "dataType", "number")),
    qtyDestroyed(Map.of("dbName", "RI_RECORD", "columnName1", "QTY_DESTROYED", "dataType", "number")),
    factoryCode(Map.of("dbName", "RI_RECORD", "columnName1", "FACTORY_CODE", "dataType", "string")),
    country(Map.of("dbName", "RI_RECORD", "columnName1", "COUNTRY", "dataType", "string")),
    countryOfMelt(Map.of("dbName", "RI_RECORD", "columnName1", "COUNTRY_OF_MELT", "dataType", "string")),
    workOrder(Map.of("dbName", "RI_RECORD", "columnName1", "WORK_ORDER", "dataType", "string")),
    stepOrder(Map.of("dbName", "RI_RECORD", "columnName1", "STEP_ORDER", "dataType", "number")),
    stepOrderDesc(Map.of("dbName", "RI_RECORD", "columnName1", "STEP_ORDER_DESC", "dataType", "string")),
    location(Map.of("dbName", "RI_RECORD", "columnName1", "LOCATION", "dataType", "string")),
    partBuyer(Map.of("dbName", "RI_RECORD", "columnName1", "PART_BUYER", "dataType", "string")),
    warehouse(Map.of("dbName", "RI_RECORD", "columnName1", "WAREHOUSE", "dataType", "string")),
    dateCompleted(Map.of("dbName", "RI_RECORD", "columnName1", "DATE_COMPLETED", "dataType", "datetime")),
    wdsProject(Map.of("dbName", "RI_RECORD", "columnName1", "WDS_PROJECT", "dataType", "string")),
    contract(Map.of("dbName", "RI_RECORD", "columnName1", "CONTRACT", "dataType", "string")),
    partRevision(Map.of("dbName", "RI_RECORD", "columnName1", "PART_REVISION", "dataType", "string")),
    qtyOpen(Map.of("dbName", "RI_RECORD", "columnName1", "QTY_OPEN", "dataType", "number")),
    inspRequired(Map.of("dbName", "RI_RECORD", "columnName1", "INSP_REQUIRED", "dataType", "string")),
    dateRec(Map.of("dbName", "RI_RECORD", "columnName1", "DATE_REC", "dataType", "date")),
    timeSpent(Map.of("dbName", "RI_RECORD", "columnName1", "TIME_SPENT", "dataType", "number")),
    commRefNum(Map.of("dbName", "RI_RECORD", "columnName1", "COMM_REF_NUM", "dataType", "string")),
    partGroup(Map.of("dbName", "RI_RECORD", "columnName1", "PART_GROUP", "dataType", "string")),
    currentOperation(Map.of("dbName", "RI_RECORD", "columnName1", "CURRENT_OPERATION", "dataType", "string")),
    currentOperDesc(Map.of("dbName", "RI_RECORD", "columnName1", "CURRENT_OPER_DESC", "dataType", "string")),
    hostOrderNumber(Map.of("dbName", "RI_RECORD", "columnName1", "HOST_ORDER_NUMBER", "dataType", "string")),
    isSerialized(Map.of("dbName", "RI_RECORD", "columnName1", "IS_SERIALIZED", "dataType", "string")),
    srcDateInserted(Map.of("dbName", "RI_RECORD", "columnName1", "SRC_DATE_INSERTED", "dataType", "date")),
    iitype(Map.of("dbName", "RI_RECORD", "columnName1", "IITYPE", "dataType", "string")),
    startedBy(Map.of("dbName", "RI_RECORD", "columnName1", "STARTED_BY", "dataType", "string")),
    whoModified(Map.of("dbName", "RI_RECORD", "columnName1", "WHO_MODIFIED", "dataType", "string")),
    autoReceiver(Map.of("dbName", "RI_RECORD", "columnName1", "AUTO_RECEIVER", "dataType", "string")),
    programCode(Map.of("dbName", "RI_RECORD", "columnName1", "PROGRAM_CODE", "dataType", "string")),
    reinspect(Map.of("dbName", "RI_RECORD", "columnName1", "REINSPECT", "dataType", "string")),
    hasInspectorAttach(Map.of("dbName", "RI_RECORD", "columnName1", "HAS_INSPECTOR_ATTACH", "dataType", "string")),
    ardNumber(Map.of("dbName", "RI_RECORD", "columnName1", "ARD_NUMBER", "dataType", "string")),
    dateCreated(Map.of("dbName", "RI_RECORD", "columnName1", "DATE_CREATED", "dataType", "date")),
    salesOrderNumber(Map.of("dbName", "RI_RECORD", "columnName1", "SALES_ORDER_NUMBER", "dataType", "string")),
    salesOrderLineNumber(Map.of("dbName", "RI_RECORD", "columnName1", "SALES_ORDER_LINE_NUMBER", "dataType", "string")),
    customerNumber(Map.of("dbName", "RI_RECORD", "columnName1", "CUSTOMER_NUMBER", "dataType", "string")),
    hostOrganization(Map.of("dbName", "RI_RECORD", "columnName1", "HOST_ORGANIZATION", "dataType", "string")),
    srcsn(Map.of("dbName", "RI_RECORD", "columnName1", "SRCSN", "dataType", "number")),
    isLotControlled(Map.of("dbName", "RI_RECORD", "columnName1", "IS_LOT_CONTROLLED", "dataType", "string")),
    useAsSkipLot(Map.of("dbName", "RI_MASTER", "columnName1", "USE_AS_SKIP_LOT", "dataType", "string")),
    lotsSkipped(Map.of("dbName", "RI_MASTER", "columnName1", "LOTS_SKIPPED", "dataType", "number")),
    skipFrequency(Map.of("dbName", "RI_MASTER", "columnName1", "SKIP_FREQUENCY", "dataType", "number")),
    qualLotsCompl(Map.of("dbName", "RI_MASTER", "columnName1", "QUAL_LOTS_COMPL", "dataType", "number")),
    qualLotsReq(Map.of("dbName", "RI_MASTER", "columnName1", "QUAL_LOTS_REQ", "dataType", "number")),
    lastInspection(Map.of("dbName", "RI_MASTER", "columnName1", "LAST_INSPECTION", "dataType", "string")),
    overrideDays(Map.of("dbName", "RI_MASTER", "columnName1", "OVERRIDE_DAYS", "dataType", "number")),
    forceFOnNextR(Map.of("dbName", "RI_MASTER", "columnName1", "FORCE_F_ON_NEXT_R", "dataType", "string")),
    useAsFirstRcpt(Map.of("dbName", "RI_MASTER", "columnName1", "USE_AS_FIRST_RCPT", "dataType", "string")),
    firstDate(Map.of("dbName", "RI_MASTER", "columnName1", "FIRST_DATE", "dataType", "date")),
    tSkipFreq(Map.of("dbName", "RI_SKIP_LOT_TMPL", "columnName1", "SKIP_FREQUENCY", "dataType", "number")),
    tQualLotsReq(Map.of("dbName", "RI_SKIP_LOT_TMPL", "columnName1", "QUAL_LOTS_REQ", "dataType", "number")),
    firstname(Map.of("dbName", "AC_IDS", "columnName1", "FIRSTNAME", "dataType", "string")),
    lastname(Map.of("dbName", "AC_IDS", "columnName1", "LASTNAME", "dataType", "string")),
    partDesc(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_DESC", "dataType", "string")),
    partIsOnHold(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_IS_ON_HOLD", "dataType", "string")),
    contractHeader(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "CONTRACT_HEADER", "dataType", "string")),
    contractLineItem(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "CONTRACT_LINE_ITEM", "dataType", "number")),
    priorityRating(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "PRIORITY_RATING", "dataType", "string")),
    shelfLifeExpire(Map.of("dbName", "RI_RECORD", "columnName1", "SHELF_LIFE_EXPIRE", "dataType", "date", "skipDateConversion", "true")),
    srCategory(Map.of("dbName", "G_VENDOR", "columnName1", "SR_CATEGORY", "dataType", "string")),
    riRecordPk(Map.of("dbName", "RI_RECORD", "columnName1", "RI_RECORD_PK", "dataType", "number")),
    proprietary(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PROPRIETARY", "dataType", "string")),
    countryCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "COUNTRY_CODE", "dataType", "string")),
    whoResp(Map.of("dbName", "RI_RECORD", "columnName1", "WHO_RESP", "dataType", "string")),
    dateSourceInspDue(Map.of("dbName", "RI_RECORD", "columnName1", "DATE_SOURCE_INSP_DUE", "dataType", "string", "skipDateConversion", "true")),
    modelNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "MODEL_NUMBER", "dataType", "string")),
    dateApproved(Map.of("dbName", "RI_RECORD", "columnName1", "DATE_APPROVED", "dataType", "string")),
    approvedBy(Map.of("dbName", "RI_RECORD", "columnName1", "APPROVED_BY", "dataType", "string")),
    rStatus(Map.of("dbName", "RI_RECORD", "columnName1", "R_STATUS", "dataType", "string")),
    projectDesc(Map.of("dbName", "G_PROJECT", "columnName1", "PROJECT_DESC", "dataType", "string")),
    purchasingUom(Map.of("dbName", "RI_RECORD", "columnName1", "PURCHASING_UOM", "dataType", "string")),
    businessUnit(Map.of("dbName", "RI_RECORD", "columnName1", "BUSINESS_UNIT", "dataType", "string")),
    receiptNum(Map.of("dbName", "RI_RECORD", "columnName1", "RECEIPT_NUM", "dataType", "string")),
    customerName(Map.of("dbName", "G_CUSTOMER", "columnName1", "CUSTOMER_NAME", "dataType", "string")),
    vname(Map.of("dbName", "G_VENDOR", "columnName1", "V_NAME", "dataType", "string"));

    private final Map<String, String> columnMapping;

    ReceivingInspectionRecordColumns(Map<String, String> columnMapping) {
        this.columnMapping = columnMapping;
    }

    public Map<String, String> getColumnMapping() {
        return columnMapping;
    }

    public static Map<String, String> getMappedColumn(String key) {
        for (ReceivingInspectionRecordColumns column : values()) {
            if (column.name().equalsIgnoreCase(key)) {
                return column.getColumnMapping();
            }
        }
        return null;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(
                        Enum::name,
                        ReceivingInspectionRecordColumns::getColumnMapping
                ));
    }
}
