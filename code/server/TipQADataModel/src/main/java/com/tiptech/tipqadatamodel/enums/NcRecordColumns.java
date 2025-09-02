package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum NcRecordColumns {
    // Bug 2441819: Added dataType information for case-insensitive sorting support
    ncsn (Map.of("dbName", "NONCONFORM", "columnName1", "NCSN", "dataType", "number")),
    operationCode (Map.of("dbName", "NONCONFORM", "columnName1", "OPERATION_CODE", "dataType", "string")),
    stepOrder (Map.of("dbName", "NONCONFORM", "columnName1", "STEP_ORDER", "dataType", "number")),
    stepOrderSub (Map.of("dbName", "NONCONFORM", "columnName1", "STEP_ORDER_SUB", "dataType", "number")),
    workCenter (Map.of("dbName", "NONCONFORM", "columnName1", "WORK_CENTER", "dataType", "string")),
    workCenterDesc (Map.of("dbName", "G_WORK_CENTER", "columnName1", "WC_DESC", "dataType", "string")),
    ncSupplier (Map.of("dbName", "NONCONFORM", "columnName1", "NC_SUPPLIER", "dataType", "string")),
    siteCode (Map.of("dbName", "NONCONFORM", "columnName1", "SITE_CODE", "dataType", "string")),
    ncNumber (Map.of("dbName", "NONCONFORM", "columnName1", "NCNUMBER", "dataType", "string")),
    supplierName (Map.of("dbName", "G_VENDOR", "columnName1", "V_NAME", "dataType", "string")),
    ncType (Map.of("dbName", "NONCONFORM", "columnName1", "NC_TYPE", "dataType", "string")),
    ncStatus (Map.of("dbName", "NONCONFORM", "columnName1", "NC_STATUS", "dataType", "string")),
    ncPartNumber (Map.of("dbName", "NONCONFORM", "columnName1", "NC_PN", "dataType", "string")),
    partDescription (Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_DESC", "dataType", "string")),
    ncDateCreated (Map.of("dbName", "NONCONFORM", "columnName1", "NC_DATE_CREAT", "dataType", "date")),
    delayMin (Map.of("dbName", "NC_AGING", "columnName1", "DELAY_MIN", "dataType", "number")),
    ncDateClosed (Map.of("dbName", "NONCONFORM", "columnName1", "NC_DATE_CLS", "dataType", "date")),
    ncSummary (Map.of("dbName", "NONCONFORM", "columnName1", "NC_SUMMARY", "dataType", "string")),
    ncPo (Map.of("dbName", "NONCONFORM", "columnName1", "NC_PO", "dataType", "string")),
    ncLn (Map.of("dbName", "NONCONFORM", "columnName1", "NC_LN", "dataType", "number")),
    releaseNum (Map.of("dbName", "NONCONFORM", "columnName1", "RELEASE_NUM", "dataType", "number")),
    dateCheckedOut (Map.of("dbName", "NONCONFORM", "columnName1", "DATE_CHECKED_OUT", "dataType", "date")),
    checkedOutBy (Map.of("dbName", "NONCONFORM", "columnName1", "CHECKED_OUT_BY", "dataType", "string")),
    dateCheckedIn (Map.of("dbName", "NONCONFORM", "columnName1", "DATE_CHECKED_IN", "dataType", "date")),
    checkedInBy (Map.of("dbName", "NONCONFORM", "columnName1", "CHECKED_IN_BY", "dataType", "string")),
    dateReleased (Map.of("dbName", "NONCONFORM", "columnName1", "DATE_RELEASED", "dataType", "date")),
    releasedBy (Map.of("dbName", "NONCONFORM", "columnName1", "RELEASED_BY", "dataType", "string")),
    checkedStatus (Map.of("dbName", "NONCONFORM", "columnName1", "CHECKED_STATUS", "dataType", "string")),
    physicalAccountability (Map.of("dbName", "NC_TYPE_HIST", "columnName1", "PHYSICAL_ACCOUNTABILITY", "dataType", "string")),
    ncLotQty (Map.of("dbName", "NONCONFORM", "columnName1", "NC_LOT_QTY", "dataType", "number")),
    ncQtyNc (Map.of("dbName", "NONCONFORM", "columnName1", "NC_QTY_NC", "dataType", "number")),
    ncWhoResp (Map.of("dbName", "NONCONFORM", "columnName1", "NC_WHO_RESP", "dataType", "string")),
    assignedToName (Map.of("dbName", "AC_IDS1", "columnName1", "FIRSTNAME", "aliasName1" ,"ASSIGNED_TO_FIRSTNAME", "columnName2", "LASTNAME", "aliasName2" ,"ASSIGNED_TO_LASTNAME", "dataType", "string")),
    ncInspector (Map.of("dbName", "NONCONFORM", "columnName1", "NC_INSPECTOR", "dataType", "string")),
    authorName (Map.of("dbName", "AC_IDS2", "columnName1", "FIRSTNAME", "aliasName1" ,"AUTHOR_FIRSTNAME", "columnName2", "LASTNAME", "aliasName2" ,"AUTHOR_LASTNAME", "dataType", "string")),
    ncPnRev (Map.of("dbName", "NONCONFORM", "columnName1", "NC_PN_REV", "dataType", "string")),
    ncBuyer (Map.of("dbName", "NONCONFORM", "columnName1", "NC_BUYER", "dataType", "string")),
    ncRecNum (Map.of("dbName", "NONCONFORM", "columnName1", "NC_REC_NUM", "dataType", "string")),
    workOrder (Map.of("dbName", "NONCONFORM", "columnName1", "WORK_ORDER", "dataType", "string")),
    ncCommodity (Map.of("dbName", "NONCONFORM", "columnName1", "NC_COMMODITY", "dataType", "string")),
    ncFactoryCode (Map.of("dbName", "NONCONFORM", "columnName1", "NC_FACTORY_CODE", "dataType", "string")),
    ncLocation (Map.of("dbName", "NONCONFORM", "columnName1", "NC_LOCATION", "dataType", "string")),
    ncContract (Map.of("dbName", "NONCONFORM", "columnName1", "NC_CONTRACT", "dataType", "string")),
    ncPnCost (Map.of("dbName", "NONCONFORM", "columnName1", "NC_PN_COST", "dataType", "number")),
    partExtendedCost (Map.of("dbName", "NONCONFORM", "columnName1", "PART_EXTENDED_COST", "dataType", "number")),
    ncProject (Map.of("dbName", "NONCONFORM", "columnName1", "NC_PROJECT", "dataType", "string")),
    ncProjectDesc (Map.of("dbName", "G_PROJECT", "columnName1", "PROJECT_DESC", "dataType", "string")),
    ncPriority (Map.of("dbName", "NONCONFORM", "columnName1", "NC_PRIORITY", "dataType", "string")),
    ncProgramcode (Map.of("dbName", "NONCONFORM", "columnName1", "NC_PROGRAMCODE", "dataType", "string")),
    ncRev (Map.of("dbName", "NONCONFORM", "columnName1", "NC_REV", "dataType", "string")),
    planner (Map.of("dbName", "NONCONFORM", "columnName1", "PLANNER", "dataType", "string")),
    manufacturer (Map.of("dbName", "NONCONFORM", "columnName1", "MANUFACTURER", "dataType", "string")),
    lastEscLoginid (Map.of("dbName", "NONCONFORM", "columnName1", "LAST_ESC_LOGINID", "dataType", "string")),
    nextEscDate (Map.of("dbName", "NONCONFORM", "columnName1", "NEXT_ESC_DATE", "dataType", "date")),
    customerNumber (Map.of("dbName", "NONCONFORM", "columnName1", "CUSTOMER_NUMBER", "dataType", "string")),
    customerName (Map.of("dbName", "G_CUSTOMER", "columnName1", "CUSTOMER_NAME", "dataType", "string")),
    ncDateCca (Map.of("dbName", "NONCONFORM", "columnName1", "NC_DATE_CCA", "dataType", "date")),
    ncDatePre (Map.of("dbName", "NONCONFORM", "columnName1", "NC_DATE_PRE", "dataType", "date")),
    ncDateDis (Map.of("dbName", "NONCONFORM", "columnName1", "NC_DATE_DIS", "dataType", "date")),
    ncDateAppr (Map.of("dbName", "NONCONFORM", "columnName1", "NC_DATE_APPR", "dataType", "date")),
    dateModified (Map.of("dbName", "NONCONFORM", "columnName1", "DATE_MODIFIED", "dataType", "date")),
    dueDate (Map.of("dbName", "NONCONFORM", "columnName1", "DUE_DATE", "dataType", "date")),
    ncDocumentPriority (Map.of("dbName", "NONCONFORM", "columnName1", "NC_DOCUMENT_PRIORITY", "dataType", "string")),
    customerNcnumber (Map.of("dbName", "NONCONFORM", "columnName1", "CUSTOMER_NCNUMBER", "dataType", "string")),
    ncFailChain (Map.of("dbName", "NONCONFORM", "columnName1", "NC_FAIL_CHAIN", "dataType", "string")),
    ncFailChainLvl (Map.of("dbName", "NONCONFORM", "columnName1", "NC_FAIL_CHAIN_LVL", "dataType", "number")),
    binLocationCode (Map.of("dbName", "NONCONFORM", "columnName1", "BIN_LOCATION_CODE", "dataType", "string")),
    lotNumber (Map.of("dbName", "NONCONFORM", "columnName1", "LOT_NUMBER", "dataType", "string")),
    productGroup (Map.of("dbName", "NONCONFORM", "columnName1", "PRODUCT_GROUP", "dataType", "string")),
    productSubgroup (Map.of("dbName", "NONCONFORM", "columnName1", "PRODUCT_SUBGROUP", "dataType", "string")),
    owner (Map.of("dbName", "NONCONFORM", "columnName1", "OWNER", "dataType", "string")),
    ncQtyInsp (Map.of("dbName", "NONCONFORM", "columnName1", "NC_QTY_INSP", "dataType", "number")),
    ncEndItemSn (Map.of("dbName", "NONCONFORM", "columnName1", "NC_END_ITEM_SN", "dataType", "string")),
    ncModelNumber (Map.of("dbName", "NONCONFORM", "columnName1", "NC_MODEL_NUMBER", "dataType", "string")),
    ncHold (Map.of("dbName", "NC_HOLD_REL", "columnName1", "IS_ON_HOLD", "dataType", "string")),
    assetNumber (Map.of("dbName", "NONCONFORM", "columnName1", "NC_TOOL_NUM", "dataType", "string"));


    private Map<String, String> ncRecordListColumnIndicator;

    private NcRecordColumns(Map<String, String> ncRecordListColumnIndicator) {
        this.ncRecordListColumnIndicator = ncRecordListColumnIndicator;
    }

    public  Map<String, String> getNcRecordListColumnIndicator() {
        return ncRecordListColumnIndicator;
    }

    public static Map<String, String> getMappedColumn(String key) {
        for (NcRecordColumns mapper : NcRecordColumns.values()) {
            if (mapper.name().equalsIgnoreCase(key)) {
                return mapper.getNcRecordListColumnIndicator();
            }
        }
        return null;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(
                        Enum::name,
                        NcRecordColumns::getNcRecordListColumnIndicator
                ));
    }
}
