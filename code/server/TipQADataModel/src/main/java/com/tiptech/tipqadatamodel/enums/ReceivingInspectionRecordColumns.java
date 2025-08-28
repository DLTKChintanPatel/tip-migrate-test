package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum ReceivingInspectionRecordColumns {
    receiverNum(Map.of("dbName", "RI_RECORD", "columnName1", "RECEIVER_NUM")),
    risn(Map.of("dbName", "RI_RECORD", "columnName1", "RISN")),
    inspOrigin(Map.of("dbName", "RI_RECORD", "columnName1", "INSP_ORIGIN")),
    inspStatus(Map.of("dbName", "RI_RECORD", "columnName1", "INSP_STATUS")),
    inspPriority(Map.of("dbName", "RI_RECORD", "columnName1", "INSP_PRIORITY")),
    partNumber(Map.of("dbName", "RI_RECORD", "columnName1", "PART_NUMBER")),
    lotQty(Map.of("dbName", "RI_RECORD", "columnName1", "LOT_QTY")),
    partCriticalityCode(Map.of("dbName", "RI_RECORD", "columnName1", "PART_CRITICALITY_CODE")),
    partFamily(Map.of("dbName", "RI_RECORD", "columnName1", "PART_FAMILY")),
    supplier(Map.of("dbName", "RI_RECORD", "columnName1", "SUPPLIER")),
    siteCode(Map.of("dbName", "RI_RECORD", "columnName1", "SITE_CODE")),
    supplierPartNumber(Map.of("dbName", "RI_RECORD", "columnName1", "SUPPLIER_PART_NUMBER")),
    manufacturer(Map.of("dbName", "RI_RECORD", "columnName1", "MANUFACTURER")),
    mfgPartNumber(Map.of("dbName", "RI_RECORD", "columnName1", "MFG_PART_NUMBER")),
    mfgCageCode(Map.of("dbName", "RI_RECORD", "columnName1", "MFG_CAGE_CODE")),
    dueDate(Map.of("dbName", "RI_RECORD", "columnName1", "DUE_DATE", "skipDateConversion", "true")),
    unitOfMeasure(Map.of("dbName", "RI_RECORD", "columnName1", "UNIT_OF_MEASURE")),
    poNumber(Map.of("dbName", "RI_RECORD", "columnName1", "PO_NUMBER")),
    releaseNum(Map.of("dbName", "RI_RECORD", "columnName1", "RELEASE_NUM")),
    lineNumber(Map.of("dbName", "RI_RECORD", "columnName1", "LINE_NUMBER")),
    purchPrice(Map.of("dbName", "RI_RECORD", "columnName1", "PURCH_PRICE")),
    receiptLine(Map.of("dbName", "RI_RECORD", "columnName1", "RECEIPT_LINE")),
    inspBy(Map.of("dbName", "RI_RECORD", "columnName1", "INSP_BY")),
    dateInsp(Map.of("dbName", "RI_RECORD", "columnName1", "DATE_INSP")),
    qtyAccepted(Map.of("dbName", "RI_RECORD", "columnName1", "QTY_ACCEPTED")),
    qtyRejected(Map.of("dbName", "RI_RECORD", "columnName1", "QTY_REJECTED")),
    qtyMrb(Map.of("dbName", "RI_RECORD", "columnName1", "QTY_MRB")),
    qtyScrap(Map.of("dbName", "RI_RECORD", "columnName1", "QTY_SCRAP")),
    qtyDestroyed(Map.of("dbName", "RI_RECORD", "columnName1", "QTY_DESTROYED")),
    factoryCode(Map.of("dbName", "RI_RECORD", "columnName1", "FACTORY_CODE")),
    country(Map.of("dbName", "RI_RECORD", "columnName1", "COUNTRY")),
    countryOfMelt(Map.of("dbName", "RI_RECORD", "columnName1", "COUNTRY_OF_MELT")),
    workOrder(Map.of("dbName", "RI_RECORD", "columnName1", "WORK_ORDER")),
    stepOrder(Map.of("dbName", "RI_RECORD", "columnName1", "STEP_ORDER")),
    stepOrderDesc(Map.of("dbName", "RI_RECORD", "columnName1", "STEP_ORDER_DESC")),
    location(Map.of("dbName", "RI_RECORD", "columnName1", "LOCATION")),
    partBuyer(Map.of("dbName", "RI_RECORD", "columnName1", "PART_BUYER")),
    warehouse(Map.of("dbName", "RI_RECORD", "columnName1", "WAREHOUSE")),
    dateCompleted(Map.of("dbName", "RI_RECORD", "columnName1", "DATE_COMPLETED")),
    wdsProject(Map.of("dbName", "RI_RECORD", "columnName1", "WDS_PROJECT")),
    contract(Map.of("dbName", "RI_RECORD", "columnName1", "CONTRACT")),
    partRevision(Map.of("dbName", "RI_RECORD", "columnName1", "PART_REVISION")),
    qtyOpen(Map.of("dbName", "RI_RECORD", "columnName1", "QTY_OPEN")),
    inspRequired(Map.of("dbName", "RI_RECORD", "columnName1", "INSP_REQUIRED")),
    dateRec(Map.of("dbName", "RI_RECORD", "columnName1", "DATE_REC")),
    timeSpent(Map.of("dbName", "RI_RECORD", "columnName1", "TIME_SPENT")),
    commRefNum(Map.of("dbName", "RI_RECORD", "columnName1", "COMM_REF_NUM")),
    partGroup(Map.of("dbName", "RI_RECORD", "columnName1", "PART_GROUP")),
    currentOperation(Map.of("dbName", "RI_RECORD", "columnName1", "CURRENT_OPERATION")),
    currentOperDesc(Map.of("dbName", "RI_RECORD", "columnName1", "CURRENT_OPER_DESC")),
    hostOrderNumber(Map.of("dbName", "RI_RECORD", "columnName1", "HOST_ORDER_NUMBER")),
    isSerialized(Map.of("dbName", "RI_RECORD", "columnName1", "IS_SERIALIZED")),
    srcDateInserted(Map.of("dbName", "RI_RECORD", "columnName1", "SRC_DATE_INSERTED")),
    iitype(Map.of("dbName", "RI_RECORD", "columnName1", "IITYPE")),
    startedBy(Map.of("dbName", "RI_RECORD", "columnName1", "STARTED_BY")),
    whoModified(Map.of("dbName", "RI_RECORD", "columnName1", "WHO_MODIFIED")),
    autoReceiver(Map.of("dbName", "RI_RECORD", "columnName1", "AUTO_RECEIVER")),
    programCode(Map.of("dbName", "RI_RECORD", "columnName1", "PROGRAM_CODE")),
    reinspect(Map.of("dbName", "RI_RECORD", "columnName1", "REINSPECT")),
    hasInspectorAttach(Map.of("dbName", "RI_RECORD", "columnName1", "HAS_INSPECTOR_ATTACH")),
    ardNumber(Map.of("dbName", "RI_RECORD", "columnName1", "ARD_NUMBER")),
    dateCreated(Map.of("dbName", "RI_RECORD", "columnName1", "DATE_CREATED")),
    salesOrderNumber(Map.of("dbName", "RI_RECORD", "columnName1", "SALES_ORDER_NUMBER")),
    salesOrderLineNumber(Map.of("dbName", "RI_RECORD", "columnName1", "SALES_ORDER_LINE_NUMBER")),
    customerNumber(Map.of("dbName", "RI_RECORD", "columnName1", "CUSTOMER_NUMBER")),
    hostOrganization(Map.of("dbName", "RI_RECORD", "columnName1", "HOST_ORGANIZATION")),
    srcsn(Map.of("dbName", "RI_RECORD", "columnName1", "SRCSN")),
    isLotControlled(Map.of("dbName", "RI_RECORD", "columnName1", "IS_LOT_CONTROLLED")),
    useAsSkipLot(Map.of("dbName", "RI_MASTER", "columnName1", "USE_AS_SKIP_LOT")),
    lotsSkipped(Map.of("dbName", "RI_MASTER", "columnName1", "LOTS_SKIPPED")),
    skipFrequency(Map.of("dbName", "RI_MASTER", "columnName1", "SKIP_FREQUENCY")),
    qualLotsCompl(Map.of("dbName", "RI_MASTER", "columnName1", "QUAL_LOTS_COMPL")),
    qualLotsReq(Map.of("dbName", "RI_MASTER", "columnName1", "QUAL_LOTS_REQ")),
    lastInspection(Map.of("dbName", "RI_MASTER", "columnName1", "LAST_INSPECTION")),
    overrideDays(Map.of("dbName", "RI_MASTER", "columnName1", "OVERRIDE_DAYS")),
    forceFOnNextR(Map.of("dbName", "RI_MASTER", "columnName1", "FORCE_F_ON_NEXT_R")),
    useAsFirstRcpt(Map.of("dbName", "RI_MASTER", "columnName1", "USE_AS_FIRST_RCPT")),
    firstDate(Map.of("dbName", "RI_MASTER", "columnName1", "FIRST_DATE")),
    tSkipFreq(Map.of("dbName", "RI_SKIP_LOT_TMPL", "columnName1", "SKIP_FREQUENCY")),
    tQualLotsReq(Map.of("dbName", "RI_SKIP_LOT_TMPL", "columnName1", "QUAL_LOTS_REQ")),
    firstname(Map.of("dbName", "AC_IDS", "columnName1", "FIRSTNAME")),
    lastname(Map.of("dbName", "AC_IDS", "columnName1", "LASTNAME")),
    partDesc(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_DESC")),
    partIsOnHold(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_IS_ON_HOLD")),
    contractHeader(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "CONTRACT_HEADER")),
    contractLineItem(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "CONTRACT_LINE_ITEM")),
    priorityRating(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "PRIORITY_RATING")),
    shelfLifeExpire(Map.of("dbName", "RI_RECORD", "columnName1", "SHELF_LIFE_EXPIRE", "skipDateConversion", "true")),
    srCategory(Map.of("dbName", "G_VENDOR", "columnName1", "SR_CATEGORY")),
    riRecordPk(Map.of("dbName", "RI_RECORD", "columnName1", "RI_RECORD_PK")),
    proprietary(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PROPRIETARY")),
    countryCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "COUNTRY_CODE")),
    whoResp(Map.of("dbName", "RI_RECORD", "columnName1", "WHO_RESP")),
    dateSourceInspDue(Map.of("dbName", "RI_RECORD", "columnName1", "DATE_SOURCE_INSP_DUE", "skipDateConversion", "true")),
    modelNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "MODEL_NUMBER")),
    dateApproved(Map.of("dbName", "RI_RECORD", "columnName1", "DATE_APPROVED")),
    approvedBy(Map.of("dbName", "RI_RECORD", "columnName1", "APPROVED_BY")),
    rStatus(Map.of("dbName", "RI_RECORD", "columnName1", "R_STATUS")),
    projectDesc(Map.of("dbName", "G_PROJECT", "columnName1", "PROJECT_DESC")),
    purchasingUom(Map.of("dbName", "RI_RECORD", "columnName1", "PURCHASING_UOM")),
    businessUnit(Map.of("dbName", "RI_RECORD", "columnName1", "BUSINESS_UNIT")),
    receiptNum(Map.of("dbName", "RI_RECORD", "columnName1", "RECEIPT_NUM")),
    customerName(Map.of("dbName", "G_CUSTOMER", "columnName1", "CUSTOMER_NAME")),
    vname(Map.of("dbName", "G_VENDOR", "columnName1", "V_NAME"));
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
