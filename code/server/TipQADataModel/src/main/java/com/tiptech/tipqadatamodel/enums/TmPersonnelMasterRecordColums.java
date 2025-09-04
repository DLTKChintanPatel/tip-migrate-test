package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum TmPersonnelMasterRecordColums {
    pisn (Map.of("dbName", "TM_PERSONNEL", "columnName1", "PISN", "dataType", "number")),
    personnelId (Map.of("dbName", "TM_PERSONNEL", "columnName1", "PERSONNEL_ID", "dataType", "string")),
    businessUnit (Map.of("dbName", "TM_PERSONNEL_BUM", "columnName1", "BUSINESS_UNIT", "dataType", "string")),
    firstname (Map.of("dbName", "TM_PERSONNEL", "columnName1", "FIRSTNAME", "dataType", "string")),
    firstInitial (Map.of("dbName", "TM_PERSONNEL", "columnName1", "FIRST_INITIAL", "dataType", "string")),
    lastname (Map.of("dbName", "TM_PERSONNEL", "columnName1", "LASTNAME", "dataType", "string")),
    loginid (Map.of("dbName", "TM_PERSONNEL", "columnName1", "LOGINID", "dataType", "string")),
    phone (Map.of("dbName", "TM_PERSONNEL", "columnName1", "PHONE", "dataType", "string")),
    phoneExtension (Map.of("dbName", "TM_PERSONNEL", "columnName1", "PHONE_EXTENSION", "dataType", "string")),
    email (Map.of("dbName", "TM_PERSONNEL", "columnName1", "EMAIL", "dataType", "string")),
    deptNum (Map.of("dbName", "TM_PERSONNEL_BUM", "columnName1", "DEPT_NUM", "dataType", "string")),
    inspStampId (Map.of("dbName", "TM_PERSONNEL", "columnName1", "INSP_STAMP_ID", "dataType", "string")),
    supervisor (Map.of("dbName", "TM_PERSONNEL_BUM", "columnName1", "SUPERVISOR", "dataType", "string")),
    supervisorName (Map.of("dbName", "AC_IDSS", "columnName1", "FIRSTNAME", "aliasName1", "SUPER_FIRST", "columnName2", "LASTNAME", "aliasName2", "SUPER_LAST", "dataType", "string")),
    dateHired (Map.of("dbName", "TM_PERSONNEL", "columnName1", "DATE_HIRED", "skipDateConversion", "true", "dataType", "date")),
    dateAssigned (Map.of("dbName", "TM_PERSONNEL", "columnName1", "DATE_ASSIGNED", "dataType", "date")),
    nextAssessmentDate (Map.of("dbName", "TM_PERSONNEL", "columnName1", "NEXT_ASSESSMENT_DATE", "dataType", "date", "skipDateConversion", "true")),
    locationCode (Map.of("dbName", "TM_PERSONNEL_BUM", "columnName1", "LOCATION_CODE", "dataType", "string")),
    personnelClass (Map.of("dbName", "TM_PERSONNEL", "columnName1", "PERSONNEL_CLASS", "dataType", "string")),
    personnelType (Map.of("dbName", "TM_PERSONNEL", "columnName1", "PERSONNEL_TYPE", "dataType", "string")),
    devPlanCreated (Map.of("dbName", "TM_PERSONNEL", "columnName1", "DEV_PLAN_CREATED", "dataType", "string")),
    validDl (Map.of("dbName", "TM_PERSONNEL", "columnName1", "VALID_DL", "dataType", "string")),
    workCenter (Map.of("dbName", "TM_PERSONNEL", "columnName1", "WORK_CENTER", "dataType", "string")),
    workShift (Map.of("dbName", "TM_PERSONNEL_BUM", "columnName1", "WORK_SHIFT", "dataType", "string")),
    instructor (Map.of("dbName", "TM_PERSONNEL_BUM", "columnName1", "INSTRUCTOR", "dataType", "string")),
    instructorType (Map.of("dbName", "TM_PERSONNEL_BUM", "columnName1", "INSTRUCTOR_TYPE", "dataType", "string")),
    supplier (Map.of("dbName", "TM_PERSONNEL_BUM", "columnName1", "SUPPLIER", "dataType", "string"));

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