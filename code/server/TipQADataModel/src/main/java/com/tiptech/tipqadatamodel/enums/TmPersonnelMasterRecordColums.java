package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum TmPersonnelMasterRecordColums {
    pisn (Map.of("dbName", "TM_PERSONNEL", "columnName1", "PISN")),
    personnelId (Map.of("dbName", "TM_PERSONNEL", "columnName1", "PERSONNEL_ID")),
    businessUnit (Map.of("dbName", "TM_PERSONNEL_BUM", "columnName1", "BUSINESS_UNIT")),
    firstname (Map.of("dbName", "TM_PERSONNEL", "columnName1", "FIRSTNAME")),
    firstInitial (Map.of("dbName", "TM_PERSONNEL", "columnName1", "FIRST_INITIAL")),
    lastname (Map.of("dbName", "TM_PERSONNEL", "columnName1", "LASTNAME")),
    loginid (Map.of("dbName", "TM_PERSONNEL", "columnName1", "LOGINID")),
    phone (Map.of("dbName", "TM_PERSONNEL", "columnName1", "PHONE")),
    phoneExtension (Map.of("dbName", "TM_PERSONNEL", "columnName1", "PHONE_EXTENSION")),
    email (Map.of("dbName", "TM_PERSONNEL", "columnName1", "EMAIL")),
    deptNum (Map.of("dbName", "TM_PERSONNEL_BUM", "columnName1", "DEPT_NUM")),
    inspStampId (Map.of("dbName", "TM_PERSONNEL", "columnName1", "INSP_STAMP_ID")),
    supervisor (Map.of("dbName", "TM_PERSONNEL_BUM", "columnName1", "SUPERVISOR")),
    supervisorName (Map.of("dbName", "AC_IDSS", "columnName1", "FIRSTNAME", "aliasName1", "SUPER_FIRST",
            "columnName2", "LASTNAME", "aliasName2", "SUPER_LAST")),
    dateHired (Map.of("dbName", "TM_PERSONNEL", "columnName1", "DATE_HIRED", "skipDateConversion", "true")),
    dateAssigned (Map.of("dbName", "TM_PERSONNEL", "columnName1", "DATE_ASSIGNED")),
    nextAssessmentDate (Map.of("dbName", "TM_PERSONNEL", "columnName1", "NEXT_ASSESSMENT_DATE", "skipDateConversion", "true")),
    locationCode (Map.of("dbName", "TM_PERSONNEL_BUM", "columnName1", "LOCATION_CODE")),
    personnelClass (Map.of("dbName", "TM_PERSONNEL", "columnName1", "PERSONNEL_CLASS")),
    personnelType (Map.of("dbName", "TM_PERSONNEL", "columnName1", "PERSONNEL_TYPE")),
    devPlanCreated (Map.of("dbName", "TM_PERSONNEL", "columnName1", "DEV_PLAN_CREATED")),
    validDl (Map.of("dbName", "TM_PERSONNEL", "columnName1", "VALID_DL")),
    workCenter (Map.of("dbName", "TM_PERSONNEL", "columnName1", "WORK_CENTER")),
    workShift (Map.of("dbName", "TM_PERSONNEL_BUM", "columnName1", "WORK_SHIFT")),
    instructor (Map.of("dbName", "TM_PERSONNEL_BUM", "columnName1", "INSTRUCTOR")),
    instructorType (Map.of("dbName", "TM_PERSONNEL_BUM", "columnName1", "INSTRUCTOR_TYPE")),
    supplier (Map.of("dbName", "TM_PERSONNEL_BUM", "columnName1", "SUPPLIER"));

    private final Map<String, String> tmPersonnelMasterRecordListColumnIndicator;

    TmPersonnelMasterRecordColums(Map<String, String> tmPersonnelMasterRecordListColumnIndicator) {
        this.tmPersonnelMasterRecordListColumnIndicator = tmPersonnelMasterRecordListColumnIndicator;
    }

    public Map<String, String> getTmPersonnelMasterRecordListColumnIndicator() {
        return tmPersonnelMasterRecordListColumnIndicator;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(
                        Enum::name,
                        TmPersonnelMasterRecordColums::getTmPersonnelMasterRecordListColumnIndicator
                ));
    }
}