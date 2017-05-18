package com.tiptech.tipqadatamodel.util;

public final class EnumTypes {
    
    public static enum MESSAGE_TYPE {
        INFO,
        ERROR
    };
    
    public static enum AM_TRANSACTION_TYPE {
        auditSave,
        auditCriteriaSave,
        auditReassign
    };
    
    //mob 11/1/2016 #32049
    public static enum ASSET_TRANSACTION_TYPE {
        NONE,
        CHECK_IN_EMPLOYEE,
        CHECK_IN_SUPPLIER,
        CHECK_OUT_EMPLOYEE,
        CHECK_OUT_SUUPLIER,
        UPDATE_LOCATION_EMPLOYEE
    };
    
    public static enum APPLICATION_ID {
        HANDHELD_ASSET,
        IFRAME,
        SFS,
        SFS_AUTHENTICATED,
        SQM,
        SQM_AUTHENTICATED,
    };
    
    public static enum HANDHELD_ASSET_TRANSACTION_TYPE {
        NONE,
        TOOL_CHECK_IN,
        TOOL_CHECK_OUT,
        UPDATE_LOCATION,
        TOOL_USAGE_IP,
        TOOL_USAGE_WO
    };
}
