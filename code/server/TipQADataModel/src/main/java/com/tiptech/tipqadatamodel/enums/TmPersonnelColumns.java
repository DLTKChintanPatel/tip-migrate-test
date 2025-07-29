package com.tiptech.tipqadatamodel.enums;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public enum TmPersonnelColumns {
    
    pisn(Map.of("dbName", "TM_PERSONNEL", "columnName1", "PISN")),
    
    personnelId(Map.of("dbName", "TM_PERSONNEL", "columnName1", "PERSONNEL_ID")),
    
    loginId(Map.of("dbName", "TM_PERSONNEL", "columnName1", "LOGINID")),
    
    firstname(Map.of("dbName", "TM_PERSONNEL", "columnName1", "FIRSTNAME")),
    
    firstInitial(Map.of("dbName", "TM_PERSONNEL", "columnName1", "FIRST_INITIAL")),
    
    lastname(Map.of("dbName", "TM_PERSONNEL", "columnName1", "LASTNAME")),
    
    businessUnit(Map.of("dbName", "TM_PERSONNEL_BUM", "columnName1", "BUSINESS_UNIT")),
    
    supervisor(Map.of("dbName", "TM_PERSONNEL_BUM", "columnName1", "SUPERVISOR")),
    
    deptNum(Map.of("dbName", "TM_PERSONNEL_BUM", "columnName1", "DEPT_NUM")),
    
    inspStampId(Map.of("dbName", "TM_PERSONNEL", "columnName1", "INSP_STAMP_ID")),
    
    rStatus(Map.of("dbName", "TM_PERSONNEL", "columnName1", "R_STATUS"));
    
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