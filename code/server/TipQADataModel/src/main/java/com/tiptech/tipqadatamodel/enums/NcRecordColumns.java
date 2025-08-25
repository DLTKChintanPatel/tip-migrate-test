package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum NcRecordColumns {
    ncsn (Map.of("dbName", "NONCONFORM", "columnName1", "NCSN")),
    operationCode (Map.of("dbName", "NONCONFORM", "columnName1", "OPERATION_CODE")),
    stepOrder (Map.of("dbName", "NONCONFORM", "columnName1", "STEP_ORDER")),
    stepOrderSub (Map.of("dbName", "NONCONFORM", "columnName1", "STEP_ORDER_SUB")),
    workCenter (Map.of("dbName", "NONCONFORM", "columnName1", "WORK_CENTER")),
    workCenterDesc (Map.of("dbName", "G_WORK_CENTER", "columnName1", "WC_DESC")),
    ncSupplier (Map.of("dbName", "NONCONFORM", "columnName1", "NC_SUPPLIER")),
    siteCode (Map.of("dbName", "NONCONFORM", "columnName1", "SITE_CODE")),
    ncNumber (Map.of("dbName", "NONCONFORM", "columnName1", "NCNUMBER")),
    supplierName (Map.of("dbName", "G_VENDOR", "columnName1", "V_NAME")),
    ncType (Map.of("dbName", "NONCONFORM", "columnName1", "NC_TYPE")),
    ncStatus (Map.of("dbName", "NONCONFORM", "columnName1", "NC_STATUS")),
    ncPartNumber (Map.of("dbName", "NONCONFORM", "columnName1", "NC_PN")),
    partDescription (Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_DESC")),
    ncDateCreated (Map.of("dbName", "NONCONFORM", "columnName1", "NC_DATE_CREAT", "forceDateToConvertTimezone", "true")),
    delayMin (Map.of("dbName", "NC_AGING", "columnName1", "DELAY_MIN")),
    ncDateClosed (Map.of("dbName", "NONCONFORM", "columnName1", "NC_DATE_CLS", "forceDateToConvertTimezone", "true")),
    ncSummary (Map.of("dbName", "NONCONFORM", "columnName1", "NC_SUMMARY")),
    ncPo (Map.of("dbName", "NONCONFORM", "columnName1", "NC_PO")),
    ncLn (Map.of("dbName", "NONCONFORM", "columnName1", "NC_LN")),
    releaseNum (Map.of("dbName", "NONCONFORM", "columnName1", "RELEASE_NUM")),
    dateCheckedOut (Map.of("dbName", "NONCONFORM", "columnName1", "DATE_CHECKED_OUT", "forceDateToConvertTimezone", "true")),
    checkedOutBy (Map.of("dbName", "NONCONFORM", "columnName1", "CHECKED_OUT_BY")),
    dateCheckedIn (Map.of("dbName", "NONCONFORM", "columnName1", "DATE_CHECKED_IN", "forceDateToConvertTimezone", "true")),
    checkedInBy (Map.of("dbName", "NONCONFORM", "columnName1", "CHECKED_IN_BY")),
    dateReleased (Map.of("dbName", "NONCONFORM", "columnName1", "DATE_RELEASED", "forceDateToConvertTimezone", "true")),
    releasedBy (Map.of("dbName", "NONCONFORM", "columnName1", "RELEASED_BY")),
    checkedStatus (Map.of("dbName", "NONCONFORM", "columnName1", "CHECKED_STATUS")),
    physicalAccountability (Map.of("dbName", "NC_TYPE_HIST", "columnName1", "PHYSICAL_ACCOUNTABILITY")),
    ncLotQty (Map.of("dbName", "NONCONFORM", "columnName1", "NC_LOT_QTY")),
    ncQtyNc (Map.of("dbName", "NONCONFORM", "columnName1", "NC_QTY_NC")),
    ncWhoResp (Map.of("dbName", "NONCONFORM", "columnName1", "NC_WHO_RESP")),
    assignedToName (Map.of("dbName", "AC_IDS1", "columnName1", "FIRSTNAME", "aliasName1" ,"ASSIGNED_TO_FIRSTNAME", "columnName2", "LASTNAME", "aliasName2" ,"ASSIGNED_TO_LASTNAME")),
    ncInspector (Map.of("dbName", "NONCONFORM", "columnName1", "NC_INSPECTOR")),
    authorName (Map.of("dbName", "AC_IDS2", "columnName1", "FIRSTNAME", "aliasName1" ,"AUTHOR_FIRSTNAME", "columnName2", "LASTNAME", "aliasName2" ,"AUTHOR_LASTNAME")),
    ncPnRev (Map.of("dbName", "NONCONFORM", "columnName1", "NC_PN_REV")),
    ncBuyer (Map.of("dbName", "NONCONFORM", "columnName1", "NC_BUYER")),
    ncRecNum (Map.of("dbName", "NONCONFORM", "columnName1", "NC_REC_NUM")),
    workOrder (Map.of("dbName", "NONCONFORM", "columnName1", "WORK_ORDER")),
    ncCommodity (Map.of("dbName", "NONCONFORM", "columnName1", "NC_COMMODITY")),
    ncFactoryCode (Map.of("dbName", "NONCONFORM", "columnName1", "NC_FACTORY_CODE")),
    ncLocation (Map.of("dbName", "NONCONFORM", "columnName1", "NC_LOCATION")),
    ncContract (Map.of("dbName", "NONCONFORM", "columnName1", "NC_CONTRACT")),
    ncPnCost (Map.of("dbName", "NONCONFORM", "columnName1", "NC_PN_COST")),
    partExtendedCost (Map.of("dbName", "NONCONFORM", "columnName1", "PART_EXTENDED_COST")),
    ncProject (Map.of("dbName", "NONCONFORM", "columnName1", "NC_PROJECT")),
    ncProjectDesc (Map.of("dbName", "G_PROJECT", "columnName1", "PROJECT_DESC")),
    ncPriority (Map.of("dbName", "NONCONFORM", "columnName1", "NC_PRIORITY")),
    ncProgramcode (Map.of("dbName", "NONCONFORM", "columnName1", "NC_PROGRAMCODE")),
    ncRev (Map.of("dbName", "NONCONFORM", "columnName1", "NC_REV")),
    planner (Map.of("dbName", "NONCONFORM", "columnName1", "PLANNER")),
    manufacturer (Map.of("dbName", "NONCONFORM", "columnName1", "MANUFACTURER")),
    lastEscLoginid (Map.of("dbName", "NONCONFORM", "columnName1", "LAST_ESC_LOGINID")),
    nextEscDate (Map.of("dbName", "NONCONFORM", "columnName1", "NEXT_ESC_DATE", "forceDateToConvertTimezone", "true")),
    customerNumber (Map.of("dbName", "NONCONFORM", "columnName1", "CUSTOMER_NUMBER")),
    customerName (Map.of("dbName", "G_CUSTOMER", "columnName1", "CUSTOMER_NAME")),
    ncDateCca (Map.of("dbName", "NONCONFORM", "columnName1", "NC_DATE_CCA", "forceDateToConvertTimezone", "true")),
    ncDatePre (Map.of("dbName", "NONCONFORM", "columnName1", "NC_DATE_PRE", "forceDateToConvertTimezone", "true")),
    ncDateDis (Map.of("dbName", "NONCONFORM", "columnName1", "NC_DATE_DIS", "forceDateToConvertTimezone", "true")),
    ncDateAppr (Map.of("dbName", "NONCONFORM", "columnName1", "NC_DATE_APPR", "forceDateToConvertTimezone", "true")),
    dateModified (Map.of("dbName", "NONCONFORM", "columnName1", "DATE_MODIFIED", "forceDateToConvertTimezone", "true")),
    dueDate (Map.of("dbName", "NONCONFORM", "columnName1", "DUE_DATE", "forceDateToConvertTimezone", "true")),
    ncDocumentPriority (Map.of("dbName", "NONCONFORM", "columnName1", "NC_DOCUMENT_PRIORITY")),
    customerNcnumber (Map.of("dbName", "NONCONFORM", "columnName1", "CUSTOMER_NCNUMBER")),
    ncFailChain (Map.of("dbName", "NONCONFORM", "columnName1", "NC_FAIL_CHAIN")),
    ncFailChainLvl (Map.of("dbName", "NONCONFORM", "columnName1", "NC_FAIL_CHAIN_LVL")),
    binLocationCode (Map.of("dbName", "NONCONFORM", "columnName1", "BIN_LOCATION_CODE")),
    lotNumber (Map.of("dbName", "NONCONFORM", "columnName1", "LOT_NUMBER")),
    productGroup (Map.of("dbName", "NONCONFORM", "columnName1", "PRODUCT_GROUP")),
    productSubgroup (Map.of("dbName", "NONCONFORM", "columnName1", "PRODUCT_SUBGROUP")),
    owner (Map.of("dbName", "NONCONFORM", "columnName1", "OWNER")),
    ncQtyInsp (Map.of("dbName", "NONCONFORM", "columnName1", "NC_QTY_INSP")),
    ncEndItemSn (Map.of("dbName", "NONCONFORM", "columnName1", "NC_END_ITEM_SN")),
    ncModelNumber (Map.of("dbName", "NONCONFORM", "columnName1", "NC_MODEL_NUMBER")),
    ncHold (Map.of("dbName", "NC_HOLD_REL", "columnName1", "IS_ON_HOLD")),
    assetNumber (Map.of("dbName", "NONCONFORM", "columnName1", "NC_TOOL_NUM"));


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
