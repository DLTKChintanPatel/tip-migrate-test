package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum CARecordColumns {
    // Bug 2441819: Added dataType information for case-insensitive sorting support
    // Data types verified from Correct.java and related CA domain entities
    siteCode(Map.of("dbName", "CORRECT", "columnName1", "SITE_CODE", "dataType", "string")),
    businessUnit(Map.of("dbName", "CORRECT", "columnName1", "BUSINESS_UNIT", "dataType", "string")),
    caType(Map.of("dbName", "CORRECT", "columnName1", "CA_TYPE", "dataType", "string")),
    canumber(Map.of("dbName", "CORRECT", "columnName1", "CANUMBER", "dataType", "string")),
    caStatus(Map.of("dbName", "CORRECT", "columnName1", "CA_STATUS", "dataType", "string")),
    mfgPartNumber(Map.of("dbName", "CORRECT", "columnName1", "MFG_PART_NUMBER", "dataType", "string")),
    caDateCreat(Map.of("dbName", "CORRECT", "columnName1", "CA_DATE_CREAT", "dataType", "date")),
    caDateReq(Map.of("dbName", "CORRECT", "columnName1", "CA_DATE_REQ", "dataType", "date", "skipDateConversion", "true")),
    caSummary(Map.of("dbName", "CORRECT", "columnName1", "CA_SUMMARY", "dataType", "string")),
    casn(Map.of("dbName", "CORRECT", "columnName1", "CASN", "dataType", "number")),
    typeRev(Map.of("dbName", "CORRECT", "columnName1", "TYPE_REV", "dataType", "number")),
    caPn(Map.of("dbName", "CORRECT", "columnName1", "CA_PN", "dataType", "string")),
    caPo(Map.of("dbName", "CORRECT", "columnName1", "CA_PO", "dataType", "string")),
    caLn(Map.of("dbName", "CORRECT", "columnName1", "CA_LN", "dataType", "number")),
    releaseNum(Map.of("dbName", "CORRECT", "columnName1", "RELEASE_NUM", "dataType", "number")),
    revision(Map.of("dbName", "CORRECT", "columnName1", "REVISION", "dataType", "number")),
    whoModified(Map.of("dbName", "CORRECT", "columnName1", "WHO_MODIFIED", "dataType", "string")),
    dateModified(Map.of("dbName", "CORRECT", "columnName1", "DATE_MODIFIED", "dataType", "date")),
    caWhoResp(Map.of("dbName", "CORRECT", "columnName1", "CA_WHO_RESP", "dataType", "string")),
    caSupplier(Map.of("dbName", "CORRECT", "columnName1", "CA_SUPPLIER", "dataType", "string")),
    processDateCls(Map.of("dbName", "CORRECT", "columnName1", "PROCESS_DATE_CLS", "dataType", "date")),
    customerNumber(Map.of("dbName", "CORRECT", "columnName1", "CUSTOMER_NUMBER", "dataType", "string")),
    caQtyNc(Map.of("dbName", "CORRECT", "columnName1", "CA_QTY_NC", "dataType", "number")),
    caLotQty(Map.of("dbName", "CORRECT", "columnName1", "CA_LOT_QTY", "dataType", "number")),
    caQtyInsp(Map.of("dbName", "CORRECT", "columnName1", "CA_QTY_INSP", "dataType", "number")),
    dateIdentified(Map.of("dbName", "CORRECT", "columnName1", "DATE_IDENTIFIED", "dataType", "date", "skipDateConversion", "true")),
    workOrder(Map.of("dbName", "CORRECT", "columnName1", "WORK_ORDER", "dataType", "string")),
    caInspector(Map.of("dbName", "CORRECT", "columnName1", "CA_INSPECTOR", "dataType", "string")),
    caSupPn(Map.of("dbName", "CORRECT", "columnName1", "CA_SUP_PN", "dataType", "string")),
    dateResponseReceived(Map.of("dbName", "CORRECT", "columnName1", "DATE_RESPONSE_RECEIVED", "dataType", "date", "skipDateConversion", "true")),
    caFlwActionDue(Map.of("dbName", "CORRECT", "columnName1", "CA_FLW_ACTION_DUE", "dataType", "date", "skipDateConversion", "true")),
    caCommodity(Map.of("dbName", "CORRECT", "columnName1", "CA_COMMODITY", "dataType", "string")),
    caContract(Map.of("dbName", "CORRECT", "columnName1", "CA_CONTRACT", "dataType", "string")),
    caProject(Map.of("dbName", "CORRECT", "columnName1", "CA_PROJECT", "dataType", "string")),
    caPriority(Map.of("dbName", "CORRECT", "columnName1", "CA_PRIORITY", "dataType", "string")),
    caNcnumber(Map.of("dbName", "CORRECT", "columnName1", "CA_NCNUMBER", "dataType", "string")),
    caActionBy(Map.of("dbName", "CORRECT", "columnName1", "CA_ACTION_BY", "dataType", "string")),
    caDateEff(Map.of("dbName", "CORRECT", "columnName1", "CA_DATE_EFF", "dataType", "date", "skipDateConversion", "true")),
    caEffectUnit(Map.of("dbName", "CORRECT", "columnName1", "CA_EFFECT_UNIT", "dataType", "string")),
    caFlwOk(Map.of("dbName", "CORRECT", "columnName1", "CA_FLW_OK", "dataType", "string")),
    caFlwDate(Map.of("dbName", "CORRECT", "columnName1", "CA_FLW_DATE", "dataType", "date", "skipDateConversion", "true")),
    caExtension(Map.of("dbName", "CORRECT", "columnName1", "CA_EXTENSION", "dataType", "string", "skipDateConversion", "true")),
    caFactoryCode(Map.of("dbName", "CORRECT", "columnName1", "CA_FACTORY_CODE", "dataType", "string")),
    caLocation(Map.of("dbName", "CORRECT", "columnName1", "CA_LOCATION", "dataType", "string")),
    caPnRev(Map.of("dbName", "CORRECT", "columnName1", "CA_PN_REV", "dataType", "string")),
    caProgramcode(Map.of("dbName", "CORRECT", "columnName1", "CA_PROGRAMCODE", "dataType", "string")),
    repeatDiscrepancy(Map.of("dbName", "CORRECT", "columnName1", "REPEAT_DISCREPANCY", "dataType", "string")),
    planner(Map.of("dbName", "CORRECT", "columnName1", "PLANNER", "dataType", "string")),
    flwWhoModified(Map.of("dbName", "CORRECT", "columnName1", "FLW_WHO_MODIFIED", "dataType", "string")),
    flwDateModified(Map.of("dbName", "CORRECT", "columnName1", "FLW_DATE_MODIFIED", "dataType", "date")),
    assignedToName (Map.of("dbName", "AC_IDS1", "columnName1", "FIRSTNAME", "aliasName1" ,"ASSIGNED_TO_FIRSTNAME", "columnName2", "LASTNAME", "aliasName2" ,"ASSIGNED_TO_LASTNAME", "dataType", "string")),
    authorName (Map.of("dbName", "AC_IDS2", "columnName1", "FIRSTNAME", "aliasName1" ,"AUTHOR_FIRSTNAME", "columnName2", "LASTNAME", "aliasName2" ,"AUTHOR_LASTNAME", "dataType", "string")),
    supplierName(Map.of("dbName", "G_VENDOR", "columnName1", "V_NAME", "dataType", "string")),
    customerName(Map.of("dbName", "G_CUSTOMER", "columnName1", "CUSTOMER_NAME", "dataType", "string")),
    partDesc(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_DESC", "dataType", "string")),
    partOnHold(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_IS_ON_HOLD", "dataType", "number")),
    totalDelayMin(Map.of("dbName", "CA_AGING", "columnName1", "DELAY_MIN", "dataType", "number")),
    newCaLetter(Map.of("dbName", "CALINE_D", "columnName1", "CA_LETTER", "dataType", "string")),
    caCategory(Map.of("dbName", "CALINE_D", "columnName1", "CA_CATEGORY", "dataType", "string")),
    caCategoryDesc(Map.of("dbName", "CA_CATEGORY", "columnName1", "CA_CATEGORY_DESC", "dataType", "string")),
    processCode(Map.of("dbName", "CALINE_D", "columnName1", "PROCESS_CODE", "dataType", "string")),
    processDesc(Map.of("dbName", "G_PROCESS_CODES", "columnName1", "PROCESS_DESC", "dataType", "string")),
    defectLocation(Map.of("dbName", "CALINE_D", "columnName1", "DEFECT_LOCATION", "dataType", "string")),
    d2ProblemDefined(Map.of("dbName", "CALINE_D", "columnName1", "D2_PROBLEM_DEFINED", "dataType", "string")),
    eraImplemented(Map.of("dbName", "CALINE_D", "columnName1", "ERA_IMPLEMENTED", "dataType", "string")),
    eraPerformedBy(Map.of("dbName", "CALINE_D", "columnName1", "ERA_PERFORMED_BY", "dataType", "string")),
    dateEraComplete(Map.of("dbName", "CALINE_D", "columnName1", "DATE_ERA_COMPLETE", "dataType", "date", "skipDateConversion", "true")),
    containImplemented(Map.of("dbName", "CALINE_D", "columnName1", "CONTAIN_IMPLEMENTED", "dataType", "string")),
    containPerformedBy(Map.of("dbName", "CALINE_D", "columnName1", "CONTAIN_PERFORMED_BY", "dataType", "string")),
    dateContainComplete(Map.of("dbName", "CALINE_D", "columnName1", "DATE_CONTAIN_COMPLETE", "dataType", "date", "skipDateConversion", "true")),
    dateContainmentDue(Map.of("dbName", "CALINE_D", "columnName1", "DATE_CONTAINMENT_DUE", "dataType", "date", "skipDateConversion", "true")),
    wcaCaLetter(Map.of("dbName", "CALINE_CA_CO", "columnName1", "CA_LETTER", "dataType", "string")),
    causeCode(Map.of("dbName", "CALINE_CA_CO", "columnName1", "CAUSE_CODE", "dataType", "string")),
    causeLongDesc(Map.of("dbName", "G_CAUSE_CODES", "columnName1", "CAUSE_LONG_DESC", "dataType", "string")),
    correctCode(Map.of("dbName", "CALINE_CA_CO", "columnName1", "CORRECT_CODE", "dataType", "string")),
    correctLongDesc(Map.of("dbName", "G_CA_CODE", "columnName1", "CORRECT_LONG_DESC", "dataType", "string")),
    actionDueDate(Map.of("dbName", "CALINE_CA_CO", "columnName1", "ACTION_DUE_DATE", "dataType", "date", "skipDateConversion", "true")),
    costOfQuality(Map.of("dbName", "CALINE_CA_CO", "columnName1", "COST_OF_QUALITY", "dataType", "number")),
    detailTaskPlanReq(Map.of("dbName", "CALINE_CA_CO", "columnName1", "DETAIL_TASK_PLAN_REQ", "dataType", "string")),
    preventiveAction(Map.of("dbName", "CALINE_CA_CO", "columnName1", "PREVENTIVE_ACTION", "dataType", "string")),
    correctiveAction(Map.of("dbName", "CALINE_CA_CO", "columnName1", "CORRECTIVE_ACTION", "dataType", "string")),
    wcaFirstPassYield(Map.of("dbName", "CALINE_CA_CO", "columnName1", "FIRST_PASS_YIELD", "dataType", "string")),
    wcaFirstPassApprovalDate(Map.of("dbName", "CALINE_CA_CO", "columnName1", "FIRST_PASS_APPROVAL_DATE", "dataType", "date", "skipDateConversion", "true")),
    rcaDefined(Map.of("dbName", "CALINE_CA_CO", "columnName1", "RCA_DEFINED", "dataType", "string")),
    rcaPerformedBy(Map.of("dbName", "CALINE_CA_CO", "columnName1", "RCA_PERFORMED_BY", "dataType", "string")),
    dateRcaDefined(Map.of("dbName", "CALINE_CA_CO", "columnName1", "DATE_RCA_DEFINED", "dataType", "date", "skipDateConversion", "true")),
    pcaDefined(Map.of("dbName", "CALINE_CA_CO", "columnName1", "PCA_DEFINED", "dataType", "string")),
    pcaPerformedBy(Map.of("dbName", "CALINE_CA_CO", "columnName1", "PCA_PERFORMED_BY", "dataType", "string")),
    datePcaDefined(Map.of("dbName", "CALINE_CA_CO", "columnName1", "DATE_PCA_DEFINED", "dataType", "date", "skipDateConversion", "true")),
    humanFactorContribution(Map.of("dbName", "CALINE_CA_CO", "columnName1", "HUMAN_FACTOR_CONTRIBUTION", "dataType", "string")),
    humanFactorCategory(Map.of("dbName", "CALINE_CA_CO", "columnName1", "HUMAN_FACTOR_CATEGORY", "dataType", "string")),
    subtierSupplier(Map.of("dbName", "CALINE_CA_CO", "columnName1", "SUBTIER_SUPPLIER", "dataType", "string")),
    wclCaLetter(Map.of("dbName", "CALINE_CLS", "columnName1", "CA_LETTER", "dataType", "string")),
    teamRecognized(Map.of("dbName", "CALINE_CLS", "columnName1", "TEAM_RECOGNIZED", "dataType", "string")),
    teamRecognizedBy(Map.of("dbName", "CALINE_CLS", "columnName1", "TEAM_RECOGNIZED_BY", "dataType", "string")),
    dateTeamRecognized(Map.of("dbName", "CALINE_CLS", "columnName1", "DATE_TEAM_RECOGNIZED", "dataType", "date", "skipDateConversion", "true")),
    caDeptResp(Map.of("dbName", "CORRECT", "columnName1", "CA_DEPT_RESP", "dataType", "string")),
    caModelNumber(Map.of("dbName", "CORRECT", "columnName1", "CA_MODEL_NUMBER", "dataType", "string")),
    caDrawNum(Map.of("dbName", "CORRECT", "columnName1", "CA_DRAW_NUM", "dataType", "string")),
    caDrawRev(Map.of("dbName", "CORRECT", "columnName1", "CA_DRAW_REV", "dataType", "string")),
    caEffectQty(Map.of("dbName", "CORRECT", "columnName1", "CA_EFFECT_QTY", "dataType", "number")),
    caReinOh(Map.of("dbName", "CORRECT", "columnName1", "CA_REIN_OH", "dataType", "number")),
    caReinAcc(Map.of("dbName", "CORRECT", "columnName1", "CA_REIN_ACC", "dataType", "number")),
    caReinDiscr(Map.of("dbName", "CORRECT", "columnName1", "CA_REIN_DISCR", "dataType", "number")),
    caFlwWho(Map.of("dbName", "CORRECT", "columnName1", "CA_FLW_WHO", "dataType", "string")),
    customerDueDate(Map.of("dbName", "CORRECT", "columnName1", "CUSTOMER_DUE_DATE", "dataType", "date", "skipDateConversion", "true")),
    dateSubmitToCust(Map.of("dbName", "CORRECT", "columnName1", "DATE_SUBMIT_TO_CUST", "dataType", "date", "skipDateConversion", "true")),
    modLinkFrom(Map.of("dbName", "CORRECT", "columnName1", "MOD_LINK_FROM", "dataType", "string")),
    modLinkSn(Map.of("dbName", "CORRECT", "columnName1", "MOD_LINK_SN", "dataType", "number")),
    caEndItemSn(Map.of("dbName", "CORRECT", "columnName1", "CA_END_ITEM_SN", "dataType", "string")),
    fracasIdentifier(Map.of("dbName", "CORRECT", "columnName1", "FRACAS_IDENTIFIER", "dataType", "string")),
    nextEscDate(Map.of("dbName", "CORRECT", "columnName1", "NEXT_ESC_DATE", "dataType", "date", "skipDateConversion", "true")),
    lastEscLoginid(Map.of("dbName", "CORRECT", "columnName1", "LAST_ESC_LOGINID", "dataType", "string")),
    customerCanumber(Map.of("dbName", "CORRECT", "columnName1", "CUSTOMER_CANUMBER", "dataType", "string")),
    caPartCriticality(Map.of("dbName", "CORRECT", "columnName1", "CA_PART_CRITICALITY", "dataType", "string")),
    productGroup(Map.of("dbName", "CORRECT", "columnName1", "PRODUCT_GROUP", "dataType", "string")),
    productSubgroup(Map.of("dbName", "CORRECT", "columnName1", "PRODUCT_SUBGROUP", "dataType", "string")),
    workSupervisor(Map.of("dbName", "CORRECT", "columnName1", "WORK_SUPERVISOR", "dataType", "string")),
    lotNumber(Map.of("dbName", "CORRECT", "columnName1", "LOT_NUMBER", "dataType", "string")),
    firstPassYield(Map.of("dbName", "CORRECT", "columnName1", "FIRST_PASS_YIELD", "dataType", "string")),
    firstPassApprovalDate(Map.of("dbName", "CORRECT", "columnName1", "FIRST_PASS_APPROVAL_DATE", "dataType", "date", "skipDateConversion", "true")),
    workCenter(Map.of("dbName", "CORRECT", "columnName1", "WORK_CENTER", "dataType", "string")),
    pcaEffectivityVerified(Map.of("dbName", "CORRECT", "columnName1", "PCA_EFFECTIVITY_VERIFIED", "dataType", "string")),
    pcaVerifiedBy(Map.of("dbName", "CORRECT", "columnName1", "PCA_VERIFIED_BY", "dataType", "string")),
    datePcaVerified(Map.of("dbName", "CORRECT", "columnName1", "DATE_PCA_VERIFIED", "dataType", "date", "skipDateConversion", "true")),
    effectVerified(Map.of("dbName", "CORRECT", "columnName1", "EFFECT_VERIFIED", "dataType", "string")),
    effectVerifiedBy(Map.of("dbName", "CORRECT", "columnName1", "EFFECT_VERIFIED_BY", "dataType", "string")),
    dateEffectVerified(Map.of("dbName", "CORRECT", "columnName1", "DATE_EFFECT_VERIFIED", "dataType", "date", "skipDateConversion", "true")),
    caDocumentPriority(Map.of("dbName", "CORRECT", "columnName1", "CA_DOCUMENT_PRIORITY", "dataType", "string")),
    salesOrderNumber(Map.of("dbName", "CORRECT", "columnName1", "SALES_ORDER_NUMBER", "dataType", "string")),
    salesOrderLineNumber(Map.of("dbName", "CORRECT", "columnName1", "SALES_ORDER_LINE_NUMBER", "dataType", "string")),
    totalCostIncurred(Map.of("dbName", "SUPREC", "columnName1", "TOTAL_COST_INCURRED", "dataType", "number")),
    totalCostRecovered(Map.of("dbName", "SUPREC", "columnName1", "TOTAL_COST_RECOVERED", "dataType", "number")),
    recoveryPct(Map.of("dbName", "SUPREC", "columnName1", "RECOVERY_PCT", "dataType", "number")),
    workCenterDesc(Map.of("dbName", "G_WORK_CENTER", "columnName1", "WC_DESC", "dataType", "string")),
    proprietary(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PROPRIETARY", "dataType", "number")),
    countryCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "COUNTRY_CODE", "dataType", "number")),
    owner(Map.of("dbName", "CORRECT", "columnName1", "OWNER", "dataType", "string")),
    processDateAppr(Map.of("dbName", "CORRECT", "columnName1", "PROCESS_DATE_APPR", "dataType", "date")),
    dateEffectivenessDue(Map.of("dbName", "CORRECT", "columnName1", "DATE_EFFECTIVENESS_DUE", "dataType", "date", "skipDateConversion", "true")),
    caProjectDesc(Map.of("dbName", "G_PROJECT", "columnName1", "PROJECT_DESC", "dataType", "string")),
    effectMtsn(Map.of("dbName", "CORRECT", "columnName1", "EFFECT_MTSN", "dataType", "number")),
    caBuyer(Map.of("dbName", "CORRECT", "columnName1", "CA_BUYER", "dataType", "string"));


    private final Map<String, String> columnMapping;

    CARecordColumns(Map<String, String> columnMapping) {
        this.columnMapping = columnMapping;
    }

    public Map<String, String> getColumnMapping() {
        return columnMapping;
    }

    public static Map<String, String> getMappedColumn(String key) {
        for (CARecordColumns column : values()) {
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
                        CARecordColumns::getColumnMapping
                ));
    }
}
