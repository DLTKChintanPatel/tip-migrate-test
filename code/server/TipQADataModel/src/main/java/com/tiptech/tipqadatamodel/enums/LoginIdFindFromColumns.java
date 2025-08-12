package com.tiptech.tipqadatamodel.enums;
import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;
public enum LoginIdFindFromColumns {
    loginId(Map.of("dbName", "AC", "columnName1", "LOGINID")),
    firstName(Map.of("dbName", "AC", "columnName1", "FIRSTNAME")),
    lastName(Map.of("dbName", "AC", "columnName1", "LASTNAME")),
    inspStamp(Map.of("dbName", "AC", "columnName1", "INSP_STAMP_ID")),
    phone(Map.of("dbName", "AC", "columnName1", "PHONE")),
    phoneExtension(Map.of("dbName", "AC", "columnName1", "PHONE_EXTENSION")),
    email(Map.of("dbName", "AC", "columnName1", "EMAIL")),
    partBuyer(Map.of("dbName", "AC", "columnName1", "PART_BUYER")),
    partPlanner(Map.of("dbName", "AC", "columnName1", "PART_PLANNER")),
    deptNum(Map.of("dbName", "AB", "columnName1", "DEPT_NUM"));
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