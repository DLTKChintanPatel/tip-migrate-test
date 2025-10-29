package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum PoNumberFindFormColumns {
    // Bug 2441819: Added dataType information for case-insensitive sorting support
    // Field types verified from RiPoLineItem.java and GItemMaster.java domain entities
    poNumber(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "PO_NUMBER", "dataType", "string")),
    releaseNum(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "RELEASE_NUM", "dataType", "number")),
    poLine(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "PO_LINE", "dataType", "number")),
    partNumber(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "PART_NUMBER", "dataType", "string")),
    supplier(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "SUPPLIER", "dataType", "string")),
    routeCode(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "ROUTE_CODE_SN", "dataType", "string")),
    businessUnit(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "BUSINESS_UNIT", "dataType", "string")),
    commodity(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "COMM_REF_NUM", "dataType", "string")),
    partGroup(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_GROUP", "dataType", "string")),
    siteCode(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "SITE_CODE", "dataType", "string")),
    partRevision(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "PART_REVISION", "dataType", "string"));

    private Map<String, String> poLineItemColumnIndicator;

    private PoNumberFindFormColumns(Map<String, String> poLineItemColumnIndicator) {
        this.poLineItemColumnIndicator = poLineItemColumnIndicator;
    }

    public Map<String, String> getPoLineItemColumnIndicator() {
        return poLineItemColumnIndicator;
    }

    public static Map<String, String> getMappedColumn(String key) {
        for (PoNumberFindFormColumns mapper : PoNumberFindFormColumns.values()) {
            if (mapper.name().equalsIgnoreCase(key)) {
                return mapper.getPoLineItemColumnIndicator();
            }
        }
        return null;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(
                        Enum::name,
                        PoNumberFindFormColumns::getPoLineItemColumnIndicator
                ));
    }
}