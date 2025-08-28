package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum TmPersonnelColumns {
    
    // Bug 2441819: Added dataType information for case-insensitive sorting support
    pisn(Map.of("dbName", "TM_PERSONNEL", "columnName1", "PISN", "dataType", "number")),
    
    personnelId(Map.of("dbName", "TM_PERSONNEL", "columnName1", "PERSONNEL_ID", "dataType", "string")),
    
    loginId(Map.of("dbName", "TM_PERSONNEL", "columnName1", "LOGINID", "dataType", "string")),
    
    firstname(Map.of("dbName", "TM_PERSONNEL", "columnName1", "FIRSTNAME", "dataType", "string")),
    
    firstInitial(Map.of("dbName", "TM_PERSONNEL", "columnName1", "FIRST_INITIAL", "dataType", "string")),
    
    lastname(Map.of("dbName", "TM_PERSONNEL", "columnName1", "LASTNAME", "dataType", "string")),
    
    businessUnit(Map.of("dbName", "TM_PERSONNEL_BUM", "columnName1", "BUSINESS_UNIT", "dataType", "string")),
    
    supervisor(Map.of("dbName", "TM_PERSONNEL_BUM", "columnName1", "SUPERVISOR", "dataType", "string")),
    
    deptNum(Map.of("dbName", "TM_PERSONNEL_BUM", "columnName1", "DEPT_NUM", "dataType", "string")),
    
    inspStampId(Map.of("dbName", "TM_PERSONNEL", "columnName1", "INSP_STAMP_ID", "dataType", "string")),
    
    rStatus(Map.of("dbName", "TM_PERSONNEL", "columnName1", "R_STATUS", "dataType", "string"));
    
    private final Map<String, String> value;
    
    TmPersonnelColumns(Map<String, String> value) {
        this.value = value;
    }
    
    public Map<String, String> getTmPersonnelColumnIndicator() {
        return value;
    }

    public static Map<String, Map<String, String>> toMap() {
        return Arrays.stream(values())
                .collect(Collectors.toMap(
                        Enum::name,
                        TmPersonnelColumns::getTmPersonnelColumnIndicator
                ));
    }
}