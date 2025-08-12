package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum DmDocumentColumns {
    dmsn(Map.of("dbName", "DM_DOCUMENT", "columnName2", "DMSN")),
    documentIdentifier(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DOCUMENT_IDENTIFIER")),
    docRev(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DOC_REV")),
    parentDocument(Map.of("dbName", "DM_DOCUMENT", "columnName1", "PARENT_DOCUMENT")),
    dmStatus(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DM_STATUS")),
    whoResp(Map.of("dbName", "DM_DOCUMENT", "columnName1", "WHO_RESP")),
    docTitle(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DOC_TITLE")),
    docAuthor(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DOC_AUTHOR")),
    owner(Map.of("dbName", "DM_DOCUMENT", "columnName1", "OWNER")),
    dmCategory(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DM_CATEGORY")),
    dmTypeCode(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DM_TYPE_CODE")),
    deptNumber(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DEPT_NUMBER")),
    checkedoutBy(Map.of("dbName", "DM_DOCUMENT", "columnName1", "CHECKEDOUT_BY")),
    dateCheckedin(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DATE_CHECKEDIN")),
    factoryCode(Map.of("dbName", "DM_DOCUMENT", "columnName1", "FACTORY_CODE")),
    location(Map.of("dbName", "DM_DOCUMENT", "columnName1", "LOCATION")),
    dmReferenceDoc(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DM_REFERENCE_DOC")),
    documentRevision(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DOCUMENT_REVISION")),
    docSuperseded(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DOC_SUPERSEDED")),
    businessUnit(Map.of("dbName", "DM_DOCUMENT", "columnName1", "BUSINESS_UNIT")),
    docReviewDate(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DOC_REVIEW_DATE")),
    nextEscDate(Map.of("dbName", "DM_DOCUMENT", "columnName1", "NEXT_ESC_DATE")),
    lastEscLoginid(Map.of("dbName", "DM_DOCUMENT", "columnName1", "LAST_ESC_LOGINID")),
    poNumber(Map.of("dbName", "DM_DOCUMENT", "columnName1", "PO_NUMBER")),
    releaseNum(Map.of("dbName", "DM_DOCUMENT", "columnName1", "RELEASE_NUM")),
    poLine(Map.of("dbName", "DM_DOCUMENT", "columnName1", "PO_LINE")),
    dateCreate(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DATE_CREATE")),
    contract(Map.of("dbName", "DM_DOCUMENT", "columnName1", "CONTRACT")),
    project(Map.of("dbName", "DM_DOCUMENT", "columnName1", "PROJECT")),
    projectDesc(Map.of("dbName", "G_PROJECT", "columnName1", "PROJECT_DESC")),
    priorityRating(Map.of("dbName", "DM_DOCUMENT", "columnName1", "PRIORITY_RATING")),
    dateReleased(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DATE_RELEASED")),
    productGroup(Map.of("dbName", "DM_DOCUMENT", "columnName1", "PRODUCT_GROUP")),
    productSubgroup(Map.of("dbName", "DM_DOCUMENT", "columnName1", "PRODUCT_SUBGROUP")),
    fracasIdentifier(Map.of("dbName", "DM_DOCUMENT", "columnName1", "FRACAS_IDENTIFIER")),
    programCode(Map.of("dbName", "DM_DOCUMENT", "columnName1", "PROGRAM_CODE")),
    detailTaskPlanReq(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DETAIL_TASK_PLAN_REQ")),
    dmDocumentPk(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DM_DOCUMENT_PK"));


    private Map<String, String> dmDocListColumnIndicator;

    private DmDocumentColumns(Map<String, String> dmDocListColumnIndicator) {
        this.dmDocListColumnIndicator = dmDocListColumnIndicator;
    }

    public  Map<String, String> getDmDocumentListColumnIndicator() {
        return dmDocListColumnIndicator;
    }

    public static Map<String, String> getMappedColumn(String key) {
        for (DmDocumentColumns mapper : DmDocumentColumns.values()) {
            if (mapper.name().equalsIgnoreCase(key)) {
                return mapper.getDmDocumentListColumnIndicator();
            }
        }
        return null;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(
                        Enum::name,
                        DmDocumentColumns::getDmDocumentListColumnIndicator
                ));
    }
}
