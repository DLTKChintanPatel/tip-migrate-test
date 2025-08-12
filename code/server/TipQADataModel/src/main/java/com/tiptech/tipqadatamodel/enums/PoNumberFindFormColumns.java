package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum PoNumberFindFormColumns {
    poNumber(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "PO_NUMBER")),
    releaseNum(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "RELEASE_NUM")),
    poLine(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "PO_LINE")),
    partNumber(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "PART_NUMBER")),
    supplier(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "SUPPLIER")),
    routeCode(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "ROUTE_CODE_SN")),
    businessUnit(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "BUSINESS_UNIT")),
    commodity(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "COMM_REF_NUM")),
    partGroup(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_GROUP")),
    siteCode(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "SITE_CODE")),
    partRevision(Map.of("dbName", "RI_PO_LINE_ITEM", "columnName1", "PART_REVISION"));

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