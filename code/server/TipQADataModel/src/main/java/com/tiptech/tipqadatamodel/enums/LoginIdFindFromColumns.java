package com.tiptech.tipqadatamodel.enums;
import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;
public enum LoginIdFindFromColumns {
    // Bug 2441819: Added dataType information for case-insensitive sorting support
    // All fields verified as String type from AcIds.java and AcIdsBum.java domain entities
    loginId(Map.of("dbName", "AC", "columnName1", "LOGINID", "dataType", "string")),
    firstName(Map.of("dbName", "AC", "columnName1", "FIRSTNAME", "dataType", "string")),
    lastName(Map.of("dbName", "AC", "columnName1", "LASTNAME", "dataType", "string")),
    inspStamp(Map.of("dbName", "AC", "columnName1", "INSP_STAMP_ID", "dataType", "string")),
    phone(Map.of("dbName", "AC", "columnName1", "PHONE", "dataType", "string")),
    phoneExtension(Map.of("dbName", "AC", "columnName1", "PHONE_EXTENSION", "dataType", "string")),
    email(Map.of("dbName", "AC", "columnName1", "EMAIL", "dataType", "string")),
    partBuyer(Map.of("dbName", "AC", "columnName1", "PART_BUYER", "dataType", "string")),
    partPlanner(Map.of("dbName", "AC", "columnName1", "PART_PLANNER", "dataType", "string")),
    deptNum(Map.of("dbName", "AB", "columnName1", "DEPT_NUM", "dataType", "string"));
    private  Map<String, String> loginIdlistColumnIndicator;
    private LoginIdFindFromColumns( Map<String, String> loginIdlistColumnIndicator) {
        this.loginIdlistColumnIndicator = loginIdlistColumnIndicator;
    }
    public  Map<String, String> getLoginIdlistColumnIndicator() {
        return loginIdlistColumnIndicator;
    }
    public static  Map<String, String> getMappedColumn(String key){
        for (LoginIdFindFromColumns mapper : LoginIdFindFromColumns.values()) {
            if (mapper.name().equalsIgnoreCase(key)) {
                return mapper.getLoginIdlistColumnIndicator();
            }
        }
        return null;
    }
    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(
                        Enum::name,
                        LoginIdFindFromColumns::getLoginIdlistColumnIndicator
                ));
    }
}