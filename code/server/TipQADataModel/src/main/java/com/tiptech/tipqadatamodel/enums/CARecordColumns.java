package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum CARecordColumns {
    siteCode(Map.of("dbName", "CORRECT", "columnName1", "SITE_CODE")),
    businessUnit(Map.of("dbName", "CORRECT", "columnName1", "BUSINESS_UNIT")),
    caType(Map.of("dbName", "CORRECT", "columnName1", "CA_TYPE")),
    canumber(Map.of("dbName", "CORRECT", "columnName1", "CANUMBER")),
    caStatus(Map.of("dbName", "CORRECT", "columnName1", "CA_STATUS")),
    mfgPartNumber(Map.of("dbName", "CORRECT", "columnName1", "MFG_PART_NUMBER")),
    caDateCreat(Map.of("dbName", "CORRECT", "columnName1", "CA_DATE_CREAT", "forceDateToConvertTimezone", "true")),
    caDateReq(Map.of("dbName", "CORRECT", "columnName1", "CA_DATE_REQ", "skipDateConversion", "true")),
    caSummary(Map.of("dbName", "CORRECT", "columnName1", "CA_SUMMARY")),
    casn(Map.of("dbName", "CORRECT", "columnName1", "CASN")),
    typeRev(Map.of("dbName", "CORRECT", "columnName1", "TYPE_REV")),
    caPn(Map.of("dbName", "CORRECT", "columnName1", "CA_PN")),
    caPo(Map.of("dbName", "CORRECT", "columnName1", "CA_PO")),
    caLn(Map.of("dbName", "CORRECT", "columnName1", "CA_LN")),
    releaseNum(Map.of("dbName", "CORRECT", "columnName1", "RELEASE_NUM")),
    revision(Map.of("dbName", "CORRECT", "columnName1", "REVISION")),
    whoModified(Map.of("dbName", "CORRECT", "columnName1", "WHO_MODIFIED")),
    dateModified(Map.of("dbName", "CORRECT", "columnName1", "DATE_MODIFIED")),
    caWhoResp(Map.of("dbName", "CORRECT", "columnName1", "CA_WHO_RESP")),
    caSupplier(Map.of("dbName", "CORRECT", "columnName1", "CA_SUPPLIER")),
    processDateCls(Map.of("dbName", "CORRECT", "columnName1", "PROCESS_DATE_CLS")),
    customerNumber(Map.of("dbName", "CORRECT", "columnName1", "CUSTOMER_NUMBER")),
    caQtyNc(Map.of("dbName", "CORRECT", "columnName1", "CA_QTY_NC")),
    caLotQty(Map.of("dbName", "CORRECT", "columnName1", "CA_LOT_QTY")),
    caQtyInsp(Map.of("dbName", "CORRECT", "columnName1", "CA_QTY_INSP")),
    dateIdentified(Map.of("dbName", "CORRECT", "columnName1", "DATE_IDENTIFIED", "skipDateConversion", "true")),
    workOrder(Map.of("dbName", "CORRECT", "columnName1", "WORK_ORDER")),
    caInspector(Map.of("dbName", "CORRECT", "columnName1", "CA_INSPECTOR")),
    caSupPn(Map.of("dbName", "CORRECT", "columnName1", "CA_SUP_PN")),
    dateResponseReceived(Map.of("dbName", "CORRECT", "columnName1", "DATE_RESPONSE_RECEIVED", "skipDateConversion", "true")),
    caFlwActionDue(Map.of("dbName", "CORRECT", "columnName1", "CA_FLW_ACTION_DUE", "skipDateConversion", "true")),
    caCommodity(Map.of("dbName", "CORRECT", "columnName1", "CA_COMMODITY")),
    caContract(Map.of("dbName", "CORRECT", "columnName1", "CA_CONTRACT")),
    caProject(Map.of("dbName", "CORRECT", "columnName1", "CA_PROJECT")),
    caPriority(Map.of("dbName", "CORRECT", "columnName1", "CA_PRIORITY")),
    caNcnumber(Map.of("dbName", "CORRECT", "columnName1", "CA_NCNUMBER")),
    caActionBy(Map.of("dbName", "CORRECT", "columnName1", "CA_ACTION_BY")),
    caDateEff(Map.of("dbName", "CORRECT", "columnName1", "CA_DATE_EFF", "skipDateConversion", "true")),
    caEffectUnit(Map.of("dbName", "CORRECT", "columnName1", "CA_EFFECT_UNIT")),
    caFlwOk(Map.of("dbName", "CORRECT", "columnName1", "CA_FLW_OK")),
    caFlwDate(Map.of("dbName", "CORRECT", "columnName1", "CA_FLW_DATE", "skipDateConversion", "true")),
    caExtension(Map.of("dbName", "CORRECT", "columnName1", "CA_EXTENSION")),
    caFactoryCode(Map.of("dbName", "CORRECT", "columnName1", "CA_FACTORY_CODE")),
    caLocation(Map.of("dbName", "CORRECT", "columnName1", "CA_LOCATION")),
    caPnRev(Map.of("dbName", "CORRECT", "columnName1", "CA_PN_REV")),
    caProgramcode(Map.of("dbName", "CORRECT", "columnName1", "CA_PROGRAMCODE")),
    repeatDiscrepancy(Map.of("dbName", "CORRECT", "columnName1", "REPEAT_DISCREPANCY")),
    planner(Map.of("dbName", "CORRECT", "columnName1", "PLANNER")),
    flwWhoModified(Map.of("dbName", "CORRECT", "columnName1", "FLW_WHO_MODIFIED")),
    flwDateModified(Map.of("dbName", "CORRECT", "columnName1", "FLW_DATE_MODIFIED")),
    assignedToName (Map.of("dbName", "AC_IDS1", "columnName1", "FIRSTNAME", "aliasName1" ,"ASSIGNED_TO_FIRSTNAME", "columnName2", "LASTNAME", "aliasName2" ,"ASSIGNED_TO_LASTNAME")),
    authorName (Map.of("dbName", "AC_IDS2", "columnName1", "FIRSTNAME", "aliasName1" ,"AUTHOR_FIRSTNAME", "columnName2", "LASTNAME", "aliasName2" ,"AUTHOR_LASTNAME")),
    supplierName(Map.of("dbName", "G_VENDOR", "columnName1", "V_NAME")),
    customerName(Map.of("dbName", "G_CUSTOMER", "columnName1", "CUSTOMER_NAME")),
    partDesc(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_DESC")),
    partOnHold(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_IS_ON_HOLD")),
    totalDelayMin(Map.of("dbName", "CA_AGING", "columnName1", "DELAY_MIN")),
    newCaLetter(Map.of("dbName", "CALINE_D", "columnName1", "CA_LETTER")),
    caCategory(Map.of("dbName", "CALINE_D", "columnName1", "CA_CATEGORY")),
    caCategoryDesc(Map.of("dbName", "CA_CATEGORY", "columnName1", "CA_CATEGORY_DESC")),
    processCode(Map.of("dbName", "CALINE_D", "columnName1", "PROCESS_CODE")),
    processDesc(Map.of("dbName", "G_PROCESS_CODES", "columnName1", "PROCESS_DESC")),
    defectLocation(Map.of("dbName", "CALINE_D", "columnName1", "DEFECT_LOCATION")),
    d2ProblemDefined(Map.of("dbName", "CALINE_D", "columnName1", "D2_PROBLEM_DEFINED")),
    eraImplemented(Map.of("dbName", "CALINE_D", "columnName1", "ERA_IMPLEMENTED")),
    eraPerformedBy(Map.of("dbName", "CALINE_D", "columnName1", "ERA_PERFORMED_BY")),
    dateEraComplete(Map.of("dbName", "CALINE_D", "columnName1", "DATE_ERA_COMPLETE", "skipDateConversion", "true")),
    containImplemented(Map.of("dbName", "CALINE_D", "columnName1", "CONTAIN_IMPLEMENTED")),
    containPerformedBy(Map.of("dbName", "CALINE_D", "columnName1", "CONTAIN_PERFORMED_BY")),
    dateContainComplete(Map.of("dbName", "CALINE_D", "columnName1", "DATE_CONTAIN_COMPLETE", "skipDateConversion", "true")),
    dateContainmentDue(Map.of("dbName", "CALINE_D", "columnName1", "DATE_CONTAINMENT_DUE", "skipDateConversion", "true")),
    wcaCaLetter(Map.of("dbName", "CALINE_CA_CO", "columnName1", "CA_LETTER")),
    causeCode(Map.of("dbName", "CALINE_CA_CO", "columnName1", "CAUSE_CODE")),
    causeLongDesc(Map.of("dbName", "G_CAUSE_CODES", "columnName1", "CAUSE_LONG_DESC")),
    correctCode(Map.of("dbName", "CALINE_CA_CO", "columnName1", "CORRECT_CODE")),
    correctLongDesc(Map.of("dbName", "G_CA_CODE", "columnName1", "CORRECT_LONG_DESC")),
    actionDueDate(Map.of("dbName", "CALINE_CA_CO", "columnName1", "ACTION_DUE_DATE", "skipDateConversion", "true")),
    costOfQuality(Map.of("dbName", "CALINE_CA_CO", "columnName1", "COST_OF_QUALITY")),
    detailTaskPlanReq(Map.of("dbName", "CALINE_CA_CO", "columnName1", "DETAIL_TASK_PLAN_REQ")),
    preventiveAction(Map.of("dbName", "CALINE_CA_CO", "columnName1", "PREVENTIVE_ACTION")),
    correctiveAction(Map.of("dbName", "CALINE_CA_CO", "columnName1", "CORRECTIVE_ACTION")),
    wcaFirstPassYield(Map.of("dbName", "CALINE_CA_CO", "columnName1", "FIRST_PASS_YIELD")),
    wcaFirstPassApprovalDate(Map.of("dbName", "CALINE_CA_CO", "columnName1", "FIRST_PASS_APPROVAL_DATE", "skipDateConversion", "true")),
    rcaDefined(Map.of("dbName", "CALINE_CA_CO", "columnName1", "RCA_DEFINED")),
    rcaPerformedBy(Map.of("dbName", "CALINE_CA_CO", "columnName1", "RCA_PERFORMED_BY")),
    dateRcaDefined(Map.of("dbName", "CALINE_CA_CO", "columnName1", "DATE_RCA_DEFINED", "skipDateConversion", "true")),
    pcaDefined(Map.of("dbName", "CALINE_CA_CO", "columnName1", "PCA_DEFINED")),
    pcaPerformedBy(Map.of("dbName", "CALINE_CA_CO", "columnName1", "PCA_PERFORMED_BY")),
    datePcaDefined(Map.of("dbName", "CALINE_CA_CO", "columnName1", "DATE_PCA_DEFINED", "skipDateConversion", "true")),
    humanFactorContribution(Map.of("dbName", "CALINE_CA_CO", "columnName1", "HUMAN_FACTOR_CONTRIBUTION")),
    humanFactorCategory(Map.of("dbName", "CALINE_CA_CO", "columnName1", "HUMAN_FACTOR_CATEGORY")),
    subtierSupplier(Map.of("dbName", "CALINE_CA_CO", "columnName1", "SUBTIER_SUPPLIER")),
    wclCaLetter(Map.of("dbName", "CALINE_CLS", "columnName1", "CA_LETTER")),
    teamRecognized(Map.of("dbName", "CALINE_CLS", "columnName1", "TEAM_RECOGNIZED")),
    teamRecognizedBy(Map.of("dbName", "CALINE_CLS", "columnName1", "TEAM_RECOGNIZED_BY")),
    dateTeamRecognized(Map.of("dbName", "CALINE_CLS", "columnName1", "DATE_TEAM_RECOGNIZED", "skipDateConversion", "true")),
    caDeptResp(Map.of("dbName", "CORRECT", "columnName1", "CA_DEPT_RESP")),
    caModelNumber(Map.of("dbName", "CORRECT", "columnName1", "CA_MODEL_NUMBER")),
    caDrawNum(Map.of("dbName", "CORRECT", "columnName1", "CA_DRAW_NUM")),
    caDrawRev(Map.of("dbName", "CORRECT", "columnName1", "CA_DRAW_REV")),
    caEffectQty(Map.of("dbName", "CORRECT", "columnName1", "CA_EFFECT_QTY")),
    caReinOh(Map.of("dbName", "CORRECT", "columnName1", "CA_REIN_OH")),
    caReinAcc(Map.of("dbName", "CORRECT", "columnName1", "CA_REIN_ACC")),
    caReinDiscr(Map.of("dbName", "CORRECT", "columnName1", "CA_REIN_DISCR")),
    caFlwWho(Map.of("dbName", "CORRECT", "columnName1", "CA_FLW_WHO")),
    customerDueDate(Map.of("dbName", "CORRECT", "columnName1", "CUSTOMER_DUE_DATE", "skipDateConversion", "true")),
    dateSubmitToCust(Map.of("dbName", "CORRECT", "columnName1", "DATE_SUBMIT_TO_CUST", "skipDateConversion", "true")),
    modLinkFrom(Map.of("dbName", "CORRECT", "columnName1", "MOD_LINK_FROM")),
    modLinkSn(Map.of("dbName", "CORRECT", "columnName1", "MOD_LINK_SN")),
    caEndItemSn(Map.of("dbName", "CORRECT", "columnName1", "CA_END_ITEM_SN")),
    fracasIdentifier(Map.of("dbName", "CORRECT", "columnName1", "FRACAS_IDENTIFIER")),
    nextEscDate(Map.of("dbName", "CORRECT", "columnName1", "NEXT_ESC_DATE", "skipDateConversion", "true")),
    lastEscLoginid(Map.of("dbName", "CORRECT", "columnName1", "LAST_ESC_LOGINID")),
    customerCanumber(Map.of("dbName", "CORRECT", "columnName1", "CUSTOMER_CANUMBER")),
    caPartCriticality(Map.of("dbName", "CORRECT", "columnName1", "CA_PART_CRITICALITY")),
    productGroup(Map.of("dbName", "CORRECT", "columnName1", "PRODUCT_GROUP")),
    productSubgroup(Map.of("dbName", "CORRECT", "columnName1", "PRODUCT_SUBGROUP")),
    workSupervisor(Map.of("dbName", "CORRECT", "columnName1", "WORK_SUPERVISOR")),
    lotNumber(Map.of("dbName", "CORRECT", "columnName1", "LOT_NUMBER")),
    firstPassYield(Map.of("dbName", "CORRECT", "columnName1", "FIRST_PASS_YIELD")),
    firstPassApprovalDate(Map.of("dbName", "CORRECT", "columnName1", "FIRST_PASS_APPROVAL_DATE", "skipDateConversion", "true")),
    workCenter(Map.of("dbName", "CORRECT", "columnName1", "WORK_CENTER")),
    pcaEffectivityVerified(Map.of("dbName", "CORRECT", "columnName1", "PCA_EFFECTIVITY_VERIFIED")),
    pcaVerifiedBy(Map.of("dbName", "CORRECT", "columnName1", "PCA_VERIFIED_BY")),
    datePcaVerified(Map.of("dbName", "CORRECT", "columnName1", "DATE_PCA_VERIFIED", "skipDateConversion", "true")),
    effectVerified(Map.of("dbName", "CORRECT", "columnName1", "EFFECT_VERIFIED")),
    effectVerifiedBy(Map.of("dbName", "CORRECT", "columnName1", "EFFECT_VERIFIED_BY")),
    dateEffectVerified(Map.of("dbName", "CORRECT", "columnName1", "DATE_EFFECT_VERIFIED", "skipDateConversion", "true")),
    caDocumentPriority(Map.of("dbName", "CORRECT", "columnName1", "CA_DOCUMENT_PRIORITY")),
    salesOrderNumber(Map.of("dbName", "CORRECT", "columnName1", "SALES_ORDER_NUMBER")),
    salesOrderLineNumber(Map.of("dbName", "CORRECT", "columnName1", "SALES_ORDER_LINE_NUMBER")),
    totalCostIncurred(Map.of("dbName", "SUPREC", "columnName1", "TOTAL_COST_INCURRED")),
    totalCostRecovered(Map.of("dbName", "SUPREC", "columnName1", "TOTAL_COST_RECOVERED")),
    recoveryPct(Map.of("dbName", "SUPREC", "columnName1", "RECOVERY_PCT")),
    workCenterDesc(Map.of("dbName", "G_WORK_CENTER", "columnName1", "WC_DESC")),
    proprietary(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PROPRIETARY")),
    countryCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "COUNTRY_CODE")),
    owner(Map.of("dbName", "CORRECT", "columnName1", "OWNER")),
    processDateAppr(Map.of("dbName", "CORRECT", "columnName1", "PROCESS_DATE_APPR")),
    dateEffectivenessDue(Map.of("dbName", "CORRECT", "columnName1", "DATE_EFFECTIVENESS_DUE", "skipDateConversion", "true")),
    caProjectDesc(Map.of("dbName", "G_PROJECT", "columnName1", "PROJECT_DESC")),
    effectMtsn(Map.of("dbName", "CORRECT", "columnName1", "EFFECT_MTSN")),
    caBuyer(Map.of("dbName", "CORRECT", "columnName1", "CA_BUYER"));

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
