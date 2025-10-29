package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum DmDocumentColumns {
    dmsn(Map.of("dbName", "DM_DOCUMENT", "columnName2", "DMSN", "dataType", "number")),
    documentIdentifier(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DOCUMENT_IDENTIFIER", "dataType", "string")),
    docRev(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DOC_REV", "dataType", "string")),
    parentDocument(Map.of("dbName", "DM_DOCUMENT", "columnName1", "PARENT_DOCUMENT", "dataType", "string")),
    dmStatus(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DM_STATUS", "dataType", "string")),
    whoResp(Map.of("dbName", "DM_DOCUMENT", "columnName1", "WHO_RESP", "dataType", "string")),
    docTitle(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DOC_TITLE", "dataType", "string")),
    docAuthor(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DOC_AUTHOR", "dataType", "string")),
    owner(Map.of("dbName", "DM_DOCUMENT", "columnName1", "OWNER", "dataType", "string")),
    dmCategory(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DM_CATEGORY", "dataType", "string")),
    dmTypeCode(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DM_TYPE_CODE", "dataType", "string")),
    deptNumber(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DEPT_NUMBER", "dataType", "string")),
    checkedoutBy(Map.of("dbName", "DM_DOCUMENT", "columnName1", "CHECKEDOUT_BY", "dataType", "string")),
    dateCheckedin(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DATE_CHECKEDIN", "dataType", "date")),
    factoryCode(Map.of("dbName", "DM_DOCUMENT", "columnName1", "FACTORY_CODE", "dataType", "string")),
    location(Map.of("dbName", "DM_DOCUMENT", "columnName1", "LOCATION", "dataType", "string")),
    dmReferenceDoc(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DM_REFERENCE_DOC", "dataType", "string")),
    documentRevision(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DOCUMENT_REVISION", "dataType", "string")),
    docSuperseded(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DOC_SUPERSEDED", "dataType", "string")),
    businessUnit(Map.of("dbName", "DM_DOCUMENT", "columnName1", "BUSINESS_UNIT", "dataType", "string")),
    docReviewDate(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DOC_REVIEW_DATE", "dataType", "date")),
    nextEscDate(Map.of("dbName", "DM_DOCUMENT", "columnName1", "NEXT_ESC_DATE", "dataType", "date")),
    lastEscLoginid(Map.of("dbName", "DM_DOCUMENT", "columnName1", "LAST_ESC_LOGINID", "dataType", "string")),
    poNumber(Map.of("dbName", "DM_DOCUMENT", "columnName1", "PO_NUMBER", "dataType", "string")),
    releaseNum(Map.of("dbName", "DM_DOCUMENT", "columnName1", "RELEASE_NUM", "dataType", "number")),
    poLine(Map.of("dbName", "DM_DOCUMENT", "columnName1", "PO_LINE", "dataType", "number")),
    dateCreate(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DATE_CREATE", "dataType", "date")),
    contract(Map.of("dbName", "DM_DOCUMENT", "columnName1", "CONTRACT", "dataType", "string")),
    project(Map.of("dbName", "DM_DOCUMENT", "columnName1", "PROJECT", "dataType", "string")),
    projectDesc(Map.of("dbName", "G_PROJECT", "columnName1", "PROJECT_DESC", "dataType", "string")),
    priorityRating(Map.of("dbName", "DM_DOCUMENT", "columnName1", "PRIORITY_RATING", "dataType", "string")),
    dateReleased(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DATE_RELEASED", "dataType", "date")),
    productGroup(Map.of("dbName", "DM_DOCUMENT", "columnName1", "PRODUCT_GROUP", "dataType", "string")),
    productSubgroup(Map.of("dbName", "DM_DOCUMENT", "columnName1", "PRODUCT_SUBGROUP", "dataType", "string")),
    fracasIdentifier(Map.of("dbName", "DM_DOCUMENT", "columnName1", "FRACAS_IDENTIFIER", "dataType", "string")),
    programCode(Map.of("dbName", "DM_DOCUMENT", "columnName1", "PROGRAM_CODE", "dataType", "string")),
    detailTaskPlanReq(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DETAIL_TASK_PLAN_REQ", "dataType", "string")),
    dmDocumentPk(Map.of("dbName", "DM_DOCUMENT", "columnName1", "DM_DOCUMENT_PK", "dataType", "number"));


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
