package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public  enum PartNumberFindFromColumns {
    partNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_NUMBER")),
    partDesc(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_DESC")),
    commRefNum(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "COMM_REF_NUM")),
    classCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "AMCLASS_CODESN")),
    invCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "INV_CODE")),
    partBuyer(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_BUYER")),
    partCriticalityCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_CRITICALITY_CODE")),
    partPlanner(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_PLANNER")),
    prodGroup(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "V_NAMEPROD_GROUP")),
    rStatus(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "R_STATUS")),
    routCodeSn(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "ROUTE_CODE_SN")),
    shelfLife(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "shelfLife")),
    snPatternNumber(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PATTERN_NUMBER")),
    tarrifCode(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "TARIFF_CODE")),
    partGroup(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_GROUP")),
    partRevision(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "PART_REVISION")), // F4
    itemMake(Map.of("dbName", "G_ITEM_MASTER", "columnName1" , "ITEM_MAKE")),
    itemBuy(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "ITEM_BUY")), // F1 & L1
    inspRequired(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "INSP_REQUIRED")),
    riPlanningRequired(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "RI_PLANNING_REQUIRED")),
    itemType(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "ITEM_TYPE")), // F3 & L3
    customerReportable(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "CUSTOMER_REPORTABLE")),
    businessUnit(Map.of("dbName", "G_ITEM_MASTER", "columnName1", "BUSINESS_UNIT"));

    private  Map<String, String> itemMasterlistColumnIndicator;

    private PartNumberFindFromColumns( Map<String, String> auditlistColumnIndicator) {
        this.itemMasterlistColumnIndicator = auditlistColumnIndicator;
    }

    public  Map<String, String> getPartNumberlistColumnIndicator() {
        return itemMasterlistColumnIndicator;
    }

    public static  Map<String, String> getMappedColumn(String key){
        for (PartNumberFindFromColumns mapper : PartNumberFindFromColumns.values()) {
            if (mapper.name().equalsIgnoreCase(key)) {
                return mapper.getPartNumberlistColumnIndicator();
            }
        }
        return null;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(
                        Enum::name,
                        PartNumberFindFromColumns::getPartNumberlistColumnIndicator
                ));
    }
}