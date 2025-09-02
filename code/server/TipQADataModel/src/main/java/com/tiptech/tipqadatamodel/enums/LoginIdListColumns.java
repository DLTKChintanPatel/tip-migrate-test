package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum LoginIdListColumns {

    // Bug 2441819: Added dataType information for case-insensitive sorting support
    // Data types verified from AcIds.java, AcIdsBum.java, GCustomer.java, TmPersonnel.java domain entities
    loginid(Map.of("dbName", "AC_IDS", "columnName1", "LOGINID", "dataType", "string")),
    businessUnit(Map.of("dbName", "AC_IDS_BUM", "columnName1", "BUSINESS_UNIT", "dataType", "string")),
    firstname(Map.of("dbName", "AC_IDS", "columnName1", "FIRSTNAME", "dataType", "string")),
    lastname(Map.of("dbName", "AC_IDS", "columnName1", "LASTNAME", "dataType", "string")),
    dfltBusinessUnit(Map.of("dbName", "AC_IDS", "columnName1", "DFLT_BUSINESS_UNIT", "dataType", "string")),
    departmentNum(Map.of("dbName", "AC_IDS_BUM", "columnName1", "DEPT_NUM", "dataType", "string")),
    supervisor(Map.of("dbName", "AC_IDS_BUM", "columnName1", "SUPERVISOR", "dataType", "string")),
    inspStampId(Map.of("dbName", "AC_IDS", "columnName1", "INSP_STAMP_ID", "dataType", "string")),
    restrictAccessToCustomer(Map.of("dbName", "AC_IDS_BUM", "columnName1", "RESTRICT_CUSTOMER", "dataType", "string")),
    customerName(Map.of("dbName", "G_CUSTOMER", "columnName1", "CUSTOMER_NAME", "dataType", "string")),
    lastLoggedInDate(Map.of("dbName", "AC_IDS", "columnName1", "LAST_LOGGED_IN_DATE", "dataType", "date", "skipDateConversion", "true")),
    failedLogins(Map.of("dbName", "AC_IDS", "columnName1", "FAILED_LOGINS", "dataType", "number")),
    forceChangeNextLogin(Map.of("dbName", "AC_IDS", "columnName1", "CHG_PW_NEXT_LOGIN", "dataType", "string")),
    partBuyer(Map.of("dbName", "AC_IDS", "columnName1", "PART_BUYER", "dataType", "string")),
    partPlanner(Map.of("dbName", "AC_IDS", "columnName1", "PART_PLANNER", "dataType", "string")),
    loginidAlias(Map.of("dbName", "AC_IDS", "columnName1", "LOGINID_ALIAS", "dataType", "string")),
    personnelId(Map.of("dbName", "AC_IDS", "columnName1", "PERSONNEL_ID", "dataType", "string")),
    workShift(Map.of("dbName", "AC_IDS_BUM", "columnName1", "WORK_SHIFT", "dataType", "string")),
    showPartCost(Map.of("dbName", "AC_IDS_BUM", "columnName1", "SHOW_PART_COST", "dataType", "string")),
    printPartCost(Map.of("dbName", "AC_IDS_BUM", "columnName1", "PRINT_PART_COST", "dataType", "string")),
    rstatus(Map.of("dbName", "AC_IDS", "columnName1", "R_STATUS", "dataType", "string")),
    email(Map.of("dbName", "AC_IDS", "columnName1", "EMAIL", "dataType", "string")),
    phone(Map.of("dbName", "AC_IDS", "columnName1", "PHONE", "dataType", "string")),
    lastLogon(Map.of("dbName", "AC_IDS", "columnName1", "LAST_LOGON", "dataType", "date")),
    passwordDate(Map.of("dbName", "AC_IDS", "columnName1", "PASSWORD_DATE", "dataType", "date")),
    expiryDate(Map.of("dbName", "AC_IDS", "columnName1", "EXPIRY_DATE", "dataType", "date")),
    empId(Map.of("dbName", "TM_PERSONNEL", "columnName1", "EMPID", "dataType", "string"));

    private Map<String, String> loginIdListColumnIndicator;

    private LoginIdListColumns(Map<String, String> loginIdListColumnIndicator) {
        this.loginIdListColumnIndicator = loginIdListColumnIndicator;
    }

    public Map<String, String> getLoginIdListColumnIndicator() {
        return loginIdListColumnIndicator;
    }

    public static Map<String, String> getMappedColumn(String key) {
        for (LoginIdListColumns mapper : LoginIdListColumns.values()) {
            if (mapper.name().equalsIgnoreCase(key)) {
                return mapper.getLoginIdListColumnIndicator();
            }
        }
        return null;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(
                        Enum::name,
                        LoginIdListColumns::getLoginIdListColumnIndicator
                ));
    }
}