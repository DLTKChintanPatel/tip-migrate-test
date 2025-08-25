package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum LoginIdListColumns {
    loginid(Map.of("dbName", "AC_IDS", "columnName1", "LOGINID")),
    businessUnit(Map.of("dbName", "AC_IDS_BUM", "columnName1", "BUSINESS_UNIT")),
    firstname(Map.of("dbName", "AC_IDS", "columnName1", "FIRSTNAME")),
    lastname(Map.of("dbName", "AC_IDS", "columnName1", "LASTNAME")),
    dfltBusinessUnit(Map.of("dbName", "AC_IDS", "columnName1", "DFLT_BUSINESS_UNIT")),
    departmentNum(Map.of("dbName", "AC_IDS_BUM", "columnName1", "DEPT_NUM")),
    supervisor(Map.of("dbName", "AC_IDS_BUM", "columnName1", "SUPERVISOR")),
    inspStampId(Map.of("dbName", "AC_IDS", "columnName1", "INSP_STAMP_ID")),
    restrictAccessToCustomer(Map.of("dbName", "AC_IDS_BUM", "columnName1", "RESTRICT_CUSTOMER")),
    customerName(Map.of("dbName", "G_CUSTOMER", "columnName1", "CUSTOMER_NAME")),
    lastLoggedInDate(Map.of("dbName", "AC_IDS", "columnName1", "LAST_LOGGED_IN_DATE", "skipDateConversion", "true")),
    failedLogins(Map.of("dbName", "AC_IDS", "columnName1", "FAILED_LOGINS")),
    forceChangeNextLogin(Map.of("dbName", "AC_IDS", "columnName1", "CHG_PW_NEXT_LOGIN")),
    partBuyer(Map.of("dbName", "AC_IDS", "columnName1", "PART_BUYER")),
    partPlanner(Map.of("dbName", "AC_IDS", "columnName1", "PART_PLANNER")),
    loginidAlias(Map.of("dbName", "AC_IDS", "columnName1", "LOGINID_ALIAS")),
    personnelId(Map.of("dbName", "AC_IDS", "columnName1", "PERSONNEL_ID")),
    workShift(Map.of("dbName", "AC_IDS_BUM", "columnName1", "WORK_SHIFT")),
    showPartCost(Map.of("dbName", "AC_IDS_BUM", "columnName1", "SHOW_PART_COST")),
    printPartCost(Map.of("dbName", "AC_IDS_BUM", "columnName1", "PRINT_PART_COST")),
    rstatus(Map.of("dbName", "AC_IDS", "columnName1", "R_STATUS")),
    email(Map.of("dbName", "AC_IDS", "columnName1", "EMAIL")),
    phone(Map.of("dbName", "AC_IDS", "columnName1", "PHONE")),
    lastLogon(Map.of("dbName", "AC_IDS", "columnName1", "LAST_LOGON")),
    passwordDate(Map.of("dbName", "AC_IDS", "columnName1", "PASSWORD_DATE")),
    expiryDate(Map.of("dbName", "AC_IDS", "columnName1", "EXPIRY_DATE")),
    empId(Map.of("dbName", "TM_PERSONNEL", "columnName1", "EMPID"));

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