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
    
    public static enum SUPPLIER_PERFORMANCE_BY_CALC_TYPE {
        SUPPLIER,
        PART_NUMBER,
        COMMODITY
    };
    
    public static enum SUPPLIER_PERFORMANCE_BY_RATING_TYPE {
        ALL,
        RECEIVING,
        PURCHASE_ORDER,
        NONCONFORM,
        CORRECTIVE_ACTION,
        BLENED
    };
    
    public static enum SUPPLIER_PERFORMANCE_BY_MONTH_TYPE {
        PREVIOUS,
        SPECIFIC,
        RANGE
    };
    
    public static enum SUPPLIER_PERFORMANCE_BY_PROCESS_TYPE {
        UI,
        CRON
    };
    
    public static enum SUPPLIER_PERFORMANCE_ACTIVITY_TYPE {
        NONE,
        RECEIVE,
        QUALITY,
        PO,
        ACTIVITY_NC, //used for NC Activity
        DORMANT
    }
            
    public static enum SUPPLIER_PERFORMANCE_SR_SCALE_TYPE {
        RECEIVE,
        NC,
        PO
    };
    
}
