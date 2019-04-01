// LINT_TAG A75D1CB6787F21EE0B303044B2A6A41B248A34F36DC9294402907718ADBAEECC
package com.tiptech.tipqadatamodel.util;

public final class EnumTypes {
    
    public static enum MESSAGE_TYPE {
        INFO,
        ERROR,
        WARNING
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
        SQM_SUPPLIER,
        SFE,
        SFE_AUTHENTICATED,
        TIPQA
    };
    
    public static enum HANDHELD_ASSET_TRANSACTION_TYPE {
        NONE,
        TOOL_CHECK_IN,
        TOOL_CHECK_OUT,
        UPDATE_LOCATION,
        TOOL_USAGE_IP,
        TOOL_USAGE_WO
    };
    
    public enum EMAIL_TYPE {
        WARN_USER, ASSIGN, APPROVALS, ESCALATION
    };

    public enum MODULE_NAME {
        AM, CA, NC, RI, SI, CH, DM, SPR, TM, IP, SR, SFE, FAI, RI_FAI, GT_MASTER, TCM
    };
    
    public static enum SUPPLIER_PERFORMANCE_BY_CALC_TYPE {
        SUPPLIER ("S"),
        PART_NUMBER ("P"),
        COMMODITY ("C");

        private final String value;
        private SUPPLIER_PERFORMANCE_BY_CALC_TYPE(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
        
    };
    
    public static enum SUPPLIER_PERFORMANCE_BY_RATING_TYPE {
        ALL,
        RECEIVING,
        PURCHASE_ORDER,
        NONCONFORM,
        CORRECTIVE_ACTION,
        BLENED
    };
    
    public static enum CA_PENALTY_TYPES {
        CA_CREATED,
        LATE_RESPONSE,
        LATE_ACTION,
        LATE_ACTION_IN_TASK
    };
    
    public static enum SUPPLIER_PERFORMANCE_BY_MONTH_TYPE {
        PREVIOUS ("P"),
        SPECIFIC ("S"),
        RANGE ("R");
        
        private final String value;
        private SUPPLIER_PERFORMANCE_BY_MONTH_TYPE(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
        
    };
    
    public static enum SUPPLIER_PERFORMANCE_BY_PROCESS_TYPE {
        UI,
        CRON
    };
    
    public static enum SUPPLIER_PERFORMANCE_ACTIVITY_TYPE {
        NONE ("N"),
        RECEIVE ("R"),
        QUALITY ("Q"),
        PO ("P"),
        ACTIVITY_NC ("A"), //used for NC Activity
        DORMANT ("D");
        
        private final String value;
        private SUPPLIER_PERFORMANCE_ACTIVITY_TYPE(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }
              
    public static enum SUPPLIER_PERFORMANCE_SR_SCALE_TYPE {
        RECEIVE,
        NC,
        PO
    };
    
    public static enum SUPPLIER_PERFORMANCE_BLEND_MONTH {
        ONE (1),
        THREE (3),
        SIX (6),
        TWELVE (12);

        private final int value;
        private SUPPLIER_PERFORMANCE_BLEND_MONTH(int value) {
            this.value = value;
        }

        public int getValue() {
            return value;
        }
    };
    
    public static enum STATUS_CODE_TYPE {
        SUPPLIER,
        PART,
        COMMODITY,
        ALL
    };

    public static enum SUPPLIER_PERFORMANCE_SCHEDULE_TYPE {
        MINUTES,
        HOURS,
        DAYS        
    };
    
    public static enum SUPPORTED_ATTACHMENT_MODULETYPES {
        AC, AM, CA, CH, DM, G, GT, IP, NC, RI, SN, SPC, SR, TM, TCM;
        public String toString(SUPPORTED_ATTACHMENT_MODULETYPES moduleType) {
            return moduleType.toString();
        }
        public static boolean isSupported(String moduleType) {
            boolean isSupported =false;
            String upperCaseModType = moduleType.toUpperCase();
            switch (upperCaseModType) {
                case "AC":
                case "AM":
                case "CA":
                case "CH":
                case "DM":
                case "G":
                case "GT":
                case "IP":
                case "NC":
                case "RI":
                case "SN":
                case "SPC":
                case "SR":
                case "TM":
                case "TCM":
                    isSupported = true;
                default:
                    break;
            }

            return isSupported;
        }
    }

    public static enum INFO_DRILLDOWN_TYPE {
        ASSIGNTO(0),
        ITEMMASTER(1),
        BUYER(2),
        PLANNER(3),
        SUPERVISOR(4),
        PARTNUMBER(5),
        WORKORDER(6),
        SPCCRITERIA(7);
        
        private final int value;
        private INFO_DRILLDOWN_TYPE(int value) {
            this.value = value;
        }

        public int getValue() {
            return value;
        }        
    };

    public static enum APPROVAL_GROUP_LOGIN_REL {
        AM ("AM"),
        CA ("CA"),
        CH ("CH"),
        NC ("NC");
        
        private final String value;
        private APPROVAL_GROUP_LOGIN_REL(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    };

    public static enum INSP_PLAN_CRIT_TYPE {
        SPECIFIC ('S'),
        COMMODITY ('C'),
        PART_GROUP ('P'),
        CLAUSE_CODE ('Q');

        private final char value;
        private INSP_PLAN_CRIT_TYPE(char value) {
            this.value = value;
        }

        public char getValue() {
            return value;
        }
        
    };

    public enum INVENTORY_STATUS_TYPE {
        IN("I"),
        OUT("O"),
        INVENTORY("INV");

        private final String value;

        INVENTORY_STATUS_TYPE(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }
}
