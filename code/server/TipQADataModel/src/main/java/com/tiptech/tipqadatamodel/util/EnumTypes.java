// LINT_TAG A72408466172265627B0FBD7F22361CDB6B125DEF1EBB17642B68CB0CA5905B2
package com.tiptech.tipqadatamodel.util;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.TimeZone;
import java.util.concurrent.ConcurrentHashMap;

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
        CHECK_OUT_CUSTOMER,
        CHECK_OUT_TRANSFER,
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
    
    public static enum GT_RECORD_TYPE {
        CALIBRATION,
        PREVENTIVE_MAINTENANCE,
    };
    
    public enum EMAIL_TYPE {
        WARN_USER, ASSIGN, APPROVALS, ESCALATION
    };

    public enum MODULE_NAME {
        AM, CA, NC, RI, SI, CH, DM, SPR, TM, IP, SR, SFE, FAI, RI_FAI, GT_MASTER, GT, TCM, SN, CA_SUPREC, APQ, FME,
        RSK, SPC, CM, IM, WO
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

        public static SUPPLIER_PERFORMANCE_ACTIVITY_TYPE getByStringValue (String stringValue) {
            for (SUPPLIER_PERFORMANCE_ACTIVITY_TYPE activity : values()) {
                if (activity.value.equals(stringValue)) {
                    return activity;
                }
            }
            return null;
        }
    };
              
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
        AC, AM, CA, CH, DM, G, GT, IP, NC, RI, SN, SPC, SR, TM, TCM, APQ, FME, RSK, CM;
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
                case "APQ":
                case "FME":
                case "RSK":
                case "CM":
                    isSupported = true;
                default:
                    break;
            }

            return isSupported;
        }
    };

    public static enum INFO_DRILLDOWN_TYPE {
        ASSIGNTO(0),
        ITEMMASTER(1),
        BUYER(2),
        PLANNER(3),
        SUPERVISOR(4),
        PARTNUMBER(5),
        WORKORDER(6),
        SPCCRITERIA(7),
        SUPPLIER(8),
        COMMODITY(9),
        CUSTOMER(10),
        MANUFACTURER(11),

        DEPARTMENT(12);
        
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
    
    public static enum MRP_TYPE {
        DELTEK ("DELTEK", "IDeltek"),
        INFOR ("INFOR", "IInfor"),
        MANUGISTICS ("MANU", "IManu"),
        ORACLE ("ORACLE", "IOracle"),
        SAP ("SAP", "ISAP"),
        D365 ("D365", "ID365"),
        CRONS ("CRONS", "Crons"),
        REPORTS("REPORTS", "Reports"),
        TIPQA ("TIPQA", "IGeneric");

        private final String value;
        private final String interfaceKeyId;
        private static final Map<String, MRP_TYPE> ENUM_MAP;

        private MRP_TYPE(String value, String interfaceKeyId) {
            this.value = value;
            this.interfaceKeyId = interfaceKeyId;
        }

        public String getInterfaceKeyId() {
            return interfaceKeyId;
        }
        
        public String getValue() {
            return value;
        }

        static {
            Map<String, MRP_TYPE> map = new ConcurrentHashMap<String, MRP_TYPE>();
            for (MRP_TYPE instance : MRP_TYPE.values()) {
                map.put(instance.getValue(), instance);
            }
            ENUM_MAP = Collections.unmodifiableMap(map);
        }

        public static MRP_TYPE getType(String value) {
            return ENUM_MAP.get(value);
        }
        
        public static List<String> getNamedMRPTypes() {
            List<String> namedMRPTypes = new ArrayList<String> ();
            for(MRP_TYPE mrpType : MRP_TYPE.values()) {
                if(!mrpType.equals(MRP_TYPE.TIPQA)) {
                    namedMRPTypes.add(mrpType.getValue());
                }
            }
            return namedMRPTypes;
        }
        
        public static List<String> getInterfaceKeyIds() {
            List<String> interfaceKeyIds = new ArrayList<String> ();
            for(MRP_TYPE mrpType : MRP_TYPE.values()) {
                if(!(mrpType.equals(MRP_TYPE.CRONS) || mrpType.equals(MRP_TYPE.REPORTS)) ) {
                    interfaceKeyIds.add(mrpType.getInterfaceKeyId());
                }
            }
            return interfaceKeyIds;
        }
        
        public static List<String> getAllMRPTypes() {
            List<String> namedMRPTypes = new ArrayList<String>();
            for (MRP_TYPE mrpType : MRP_TYPE.values()) {
                namedMRPTypes.add(mrpType.getValue());
            }
            return namedMRPTypes;
        }
    };
    
    public static enum INTERFACE_TYPE {
        DELTEKTOQA ("DELTEKTOQA"),
        QATODELTEK ("QATODELTEK"),
        INFORTOQA ("INFORTOQA"),
        QATOINFOR ("QATOINFOR"),
        QAVALIDATION ("QAVALIDATION"),    //Infor To QA
        QATRANSACTION ("QATRANSACTION"),  //QA To Infor
        ORACLETOQA ("ORACLETOQA"),
        QATOORACLE ("QATOORACLE"),
        SAPTOQA ("SAPTOQA"),
        QATOSAP ("QATOSAP"),
        HOSTTOQA ("HOSTTOQA"),
        QATOHOST ("QATOHOST"),
        REPORTS ("REPORTS"),
        CRONS ("CRONS"),
        MSDAXTOQA ("MSDAXTOQA"),
        QATOMSDAX ("QATOMSDAX"),
        D365TOQA("D365TOQA"),
        QATOD365("QATOD365");

        private final String value;
        private INTERFACE_TYPE(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
        
        //public MRP_TYPE getType(String value) {
        //    return this;
        //}
    };
    
    public static enum MRP_VERSION {
        V70(MRP_TYPE.DELTEK, "V7.0"),
        V71(MRP_TYPE.DELTEK, "V7.1"),
        V71142(MRP_TYPE.DELTEK, "V7.1.1.42"),
        V80(MRP_TYPE.DELTEK, "V8.0"),
        BAAN22b(MRP_TYPE.INFOR, "BAAN 2.2b"),
        BAAN71c(MRP_TYPE.INFOR, "BAAN 7.1c"),
        ERPLNFP3(MRP_TYPE.INFOR, "ERP LN FP3"),
        ERPLNFP5(MRP_TYPE.INFOR, "ERP LN FP5"),
        ERPLN104(MRP_TYPE.INFOR, "ERPLN 10.4"),
        ERPLN104DIR(MRP_TYPE.INFOR, "ERPLN 10.4 DIR"),
        S4HANA1909CLOUD(MRP_TYPE.SAP, "S/4 HANA - 1909 Cloud"),
        D365FAO(MRP_TYPE.D365, "Finance & Operations"),
        ECC60EHP7(MRP_TYPE.SAP, "ECC6.0-EhP7"),
        V11 (MRP_TYPE.ORACLE, "V11.5.10"),
        R12 (MRP_TYPE.ORACLE, "R12"),
        R1225 (MRP_TYPE.ORACLE, "R12.2.5"),
        CCV22 (MRP_TYPE.MANUGISTICS, "CC V2.2"),
        CCV5X (MRP_TYPE.MANUGISTICS, "CC V5.X"),
        CCV6X (MRP_TYPE.MANUGISTICS, "CC V6.X"),
        CCV7X (MRP_TYPE.MANUGISTICS, "CC V7.X"),
        MTOV7X (MRP_TYPE.MANUGISTICS, "MTO V7.X"),
        GENERIC(MRP_TYPE.TIPQA, "N/A");
        
        private final String versionText;
        private final MRP_TYPE mrpType;
        
        private MRP_VERSION(MRP_TYPE mrpType, String versionText) {
            this.mrpType = mrpType;
            this.versionText = versionText;
        }
        
        public String getValue() {
            return this.versionText;
        }
        
        public MRP_TYPE getType() {
            return this.mrpType;
        }
    }
    
    public static enum MRP_ORACLE_VERSION {
        V11 ("V11.0"),
        R12 ("R12"),
        R1225 ("R12.2.5");

        private final String value;
        private MRP_ORACLE_VERSION(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    };
    
    public static enum BACKGROUND_AGENT {
        ASL ("ASL"),
        BOM ("BOM"),
        COMMODITY ("Commodity"),
        CONTRACT ("Contract"),
        PROJECT ("Project"),
        CUSTOMER ("Customer"),
        ITEM_MASTER ("ItemMaster"),
        PO_LINE ("POLine"),
        RECEIVER ("Receiver"),
        REPAIR_ORDER ("RepairOrder"),
        RI_ROUTINGS ("RIROUTINGS"),
        RIWARNING ("RIWARNING"),
        ROUTING ("Routing"),
        SN_ASSIGN ("SNAssign"),
        VENDOR ("Vendor"),
        WORK_ORDER ("WorkOrder"),
        ASL_OUT ("ASLOut"),
        RCEIVER_OUT ("ReceiverOut"),
        DEPARTMENT ("Department"),
        OPERATION ("Operation"),
        WORK_CENTER ("WorkCenter"),
        SR_MONTHLY_RESULT("SRMNTHRSLT"),
        ESCALATION("ESCALATION"),
        DPM_RESULTS("DPM"),
        PODETAIL("PODETAIL"),
	    PERSONNEL("Personnel"),
        INVENTORY("Inventory"),
        MATERIAL_TRANSACTIONS("MaterialTransactions"),
        AUTOSAMP ("AUTOSAMP"),
        VENDOR_APPROVAL ("VendorApproval"),
        RECEIVER_STOCK ("ReceiverStock"),
        NONCONFORMANCE ("NC"),
        SPECIFIC_CRITERIA("SpecificCriteria"),
        GT_CALIBRATION ("GtCalibration"),
	    SN_ASSING_OUT ("SNAssignOut"),
        SN_CONFIG ("SNConfig"),
        GT_MASTER ("Gage"),
        PO_CLAUSE ("POClause"),
        SR_LETTER_DISTRIBUTION ("SRLETTERDIST"),
        WORK_ORDER_BOM("WorkOrderBOM"),
        WORK_ORDER_PICKLIST("WorkOrderPickList"),
        WORK_ORDER_ROUTING("WorkOrderRouting"),
        LABOR_DATA_SYNC("LaborDataSync");

        private final String value;

        private static final Map<String, BACKGROUND_AGENT> ENUM_MAP;

        private BACKGROUND_AGENT(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }

        static {
            Map<String, BACKGROUND_AGENT> map = new ConcurrentHashMap<String, BACKGROUND_AGENT>();
            for (BACKGROUND_AGENT instance : BACKGROUND_AGENT.values()) {
                map.put(instance.getValue(), instance);
            }
            ENUM_MAP = Collections.unmodifiableMap(map);
        }

        public static BACKGROUND_AGENT getType(String value) {
            return ENUM_MAP.get(value);
        }
    };
    
    public static enum D365_AGENT_TABLE {
        ASL ("ASL"),
        BOMUPPERSVERSIONV3 ("BillOfMaterialsVersionsV3"),
        PRODUCTIONBILLOFMATERIALSLINES("ProductionBillOfMaterialsLines"),
        BOMLOWERLINESV3("BillOfMaterialsLinesV3"),
        PRODUCTIONORDERS("ProductionOrders"),
        RELEASEDPRODUCTSV2("ReleasedProductsV2"),
        TRACKINGDIMENSIONGROUPS("TrackingDimensionGroups"),
        TRACKINGNUMBERGROUPENTITY("TTrackingNumberGroupEntity"),
        COMMODITY ("Commodity"),
        CONTRACT ("Contract"),
        PROJECT ("Project"),
        PROJECT_MANAGEMENT("ProjectManagement"),
        CUSTOMER ("Customer"),
        ITEM_MASTER ("ItemMaster"),
        ITEM_MASTER_RELEASED_PRODUCTS_V2 ("ItemMasterReleasedProductsV2"),
        ITEM_MASTER_PRODUCT_DEFAULT_ORDER_SETTINGS_V3 ("ItemMasterProductDefaultOrderSettingsV3"),
        ITEM_MASTER_TRACKING_DIMENSION_GROUPS ("ItemMasterTrackingDimensionGroups"),
        ITEM_MASTER_TRACKING_NUMBER_GROUP_ENTITY ("ItemMasterTrackingNumberGroupEntity"),
        ITEM_MASTER_PRODUCT_CATEGORY_ENTITY ("ItemMasterProductCategoryEntity"),
        ITEM_MASTER_PRODUCT_SAFETY_DATA_SHEET_ENTITY ("ItemMasterProductSafetyDataSheetEntity"),
        ITEM_MASTER_QUALITY_ASSOCIATION_ENTITY ("ItemMasterQualityAssociationEntity"),
        PO_LINE ("POLine"),
        RECEIVER ("Receiver"),
        REPAIR_ORDER ("RepairOrder"),
        RI_ROUTINGS ("RIROUTINGS"),
        RIWARNING ("RIWARNING"),
        ROUTING ("Routing"),
        SN_ASSIGN ("SNAssign"),
        VENDOR ("Vendor"),
        WORK_ORDER ("WorkOrder"),
        ASL_OUT ("ASLOut"),
        RECEIVER_OUT_CREATE ("ReceiverOutCreate"),
        RECEIVER_OUT_UPDATE ("ReceiverOutUpdate"),
        OPERATION_OUT_CREATE ("OperationOutCreate"),
        OPERATION_OUT_UPDATE ("OperationOutUpdate"),
        OPERATION_OUT_ROUTE_CLOSE_STEP ("OperationOutRouteCloseStep"),
        OPERATION_OUT_WO_CLOSE ("OperationOutWoClose"),
        DEPARTMENT ("Department"),
        OPERATION ("Operation"),
        QUALITYASSOCIATIONENTITY("TTQualityAssociationEntity"),
        WORK_CENTER ("WorkCenter"),
        SR_MONTHLY_RESULT("SRMNTHRSLT"),
        ESCALATION("ESCALATION"),
        DPM_RESULTS("DPM"),
        PODETAIL("PODETAIL"),
        PERSONNEL("Personnel"),
        WORKER("Worker"),
        USER_INFORMATION ("UserInformation"),
        USER_TO_PERSON ("UserToPerson"),
        EMPLOYMENT("EmploymentV2"),
        INVENTORY("Inventory"),
        MATERIAL_TRANSACTIONS("MaterialTransactions"),
        AUTOSAMP ("AUTOSAMP"),
        VENDOR_APPROVAL ("VendorApproval"),
        RECEIVER_STOCK ("ReceiverStock"),
        NONCONFORMANCE ("NC"),
        SPECIFIC_CRITERIA("SpecificCriteria"),
        GT_CALIBRATION ("GtCalibration"),
        SN_ASSING_OUT ("SNAssignOut"),
        SN_CONFIG ("SNConfig"),
        GT_MASTER ("Gage"),
        PO_CLAUSE ("POClause"),
        SR_LETTER_DISTRIBUTION ("SRLETTERDIST"),
        WORK_ORDER_BOM("WorkOrderBOM"),
        WORK_ORDER_PICKLIST("WorkOrderPickList"),
        WORK_ORDER_ROUTING("WorkOrderRouting"),
        LABOR_DATA_SYNC("LaborDataSync"),

        PRODUCTION_ORDERS ("ProductionOrders"),
        PRODUCTION_BILL_OF_MAT_LINES ("ProductionBillOfMatLines"),
        PRODUCTION_ROUTE_OPERATIONS ("ProductionRouteOperations"),
        TT_PRODUCTION_ORDER_ATTACHMENT ("TTProductionOrderAttachment"),
        TT_PRODUCTION_COST_ENTITY("TTProductionCostEntity"),
        RELEASE_PRODUCTS("ReleaseProducts"),
        ROUTE_VERSION("RouteVersion"),
        ROUTE_OPERATION("RouteOperation"),
        TT_ROUTE_OPERATION_PROPERTIES_RESOURCE_REQUIREMENT_ENTITY("TTRouteOperationPropertiesResourceRequirementEntity"),
        TT_RESOURCE_ENTITY("TTResourceEntity"),
        TT_PRODUCTION_ORDER_PICKING_LIST_ENTITY ("TTProductionOrderPickingListEntity"),
        TT_PICKING_LIST_INVENTORY_TRANSACTIONS ("TTPickingListInventoryTransactions"),
        TT_REPORT_AS_FINISHED_INVENTORY_TRANS("TTReportAsFinishedInventoryTrans"),
        REC_PUR_LINE_V2("PurchaseOrderLinesV2"),
        REC_PUR_HEADER_V2("PurchaseOrderHeadersV2"),
        REC_TRANSACTION_ENTITY("ProductReceiptTransactions"),
        REC_QUALITY_ASSO_ENTITY("QualityAssociations"),
        REC_VEND_RECEIPT_LINES("TTVendPackingSlipLine"),
        REC_VEND_RECEIPT("TTVendPackingSlipJours"),
        PURCHASE_ORDER_HEADER_V2("PurchaseOrderHeaderV2"),
        PURCHASE_ORDER_LINE_V2("PurchaseOrderLineV2"),
        TT_QUALITY_ASSOCIATION_ENTITY("TTQualityAssociationEntity"),
        TT_PURCHASE_RETURN_ORDER_HEADERS("TTPurchaseReturnOrderHeaders"),
        TT_PURCHASE_RETURN_ORDER_LINES("TTPurchaseReturnOrderLines"),
        TT_PURCHASE_ORDER_LINE_NOTES("TT_Lines_Notes");
        
        private final String value;
        
        private static final Map<String, D365_AGENT_TABLE> ENUM_MAP;
        
        private D365_AGENT_TABLE(String value) {
            this.value = value;
        }
        
        public String getValue() {
            return value;
        }
        
        static {
            Map<String, D365_AGENT_TABLE> map = new ConcurrentHashMap<String, D365_AGENT_TABLE>();
            for (D365_AGENT_TABLE instance : D365_AGENT_TABLE.values()) {
                map.put(instance.getValue(), instance);
            }
            ENUM_MAP = Collections.unmodifiableMap(map);
        }
        
        public static D365_AGENT_TABLE getType(String value) {
            return ENUM_MAP.get(value);
        }
    };
    
    public static enum BACKGROUND_AGENT_LOG_LEVEL {
        FATAL (0),
        EXCEPTION (1),
        ERROR (2),
        WARNING (3),
        DETAIL (4),
        DEBUG (5);

        private final int value;
        
        private static final Map<Integer, BACKGROUND_AGENT_LOG_LEVEL> ENUM_MAP;

        private BACKGROUND_AGENT_LOG_LEVEL(int value) {
            this.value = value;
        }

        public int getValue() {
            return value;
        }
        
        static {
            Map<Integer, BACKGROUND_AGENT_LOG_LEVEL> map = new ConcurrentHashMap<Integer, BACKGROUND_AGENT_LOG_LEVEL>();
            for (BACKGROUND_AGENT_LOG_LEVEL instance : BACKGROUND_AGENT_LOG_LEVEL.values()) {
                map.put(instance.getValue(), instance);
            }
            ENUM_MAP = Collections.unmodifiableMap(map);
        }

        public static BACKGROUND_AGENT_LOG_LEVEL getType(int value) {
            return ENUM_MAP.get(value);
        }
    };

    public enum EXPORT_IMPORT_LOG_LEVEL {
        FATAL (0),
        EXCEPTION (1),
        ERROR (2),
        WARNING (3),
        DETAIL (4),
        DEBUG (5);

        private final int value;

        EXPORT_IMPORT_LOG_LEVEL(int value) {
            this.value = value;
        }

        public int getValue() {
            return value;
        }

    }
    
    public static enum BACKGROUND_AGENT_LOG_OPTION {
        ERROR ("Errors"),
        WARNING ("Warnings"),
        DETAIL ("Detailed"),
        DEBUG ("Debugging");

        private final String value;

        private static final Map<String, BACKGROUND_AGENT_LOG_OPTION> ENUM_MAP;

        private BACKGROUND_AGENT_LOG_OPTION(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
        
        static {
            Map<String, BACKGROUND_AGENT_LOG_OPTION> map = new ConcurrentHashMap<String, BACKGROUND_AGENT_LOG_OPTION>();
            for (BACKGROUND_AGENT_LOG_OPTION instance : BACKGROUND_AGENT_LOG_OPTION.values()) {
                map.put(instance.getValue(), instance);
            }
            ENUM_MAP = Collections.unmodifiableMap(map);
        }

        public static BACKGROUND_AGENT_LOG_OPTION getType(String value) {
            return ENUM_MAP.get(value);
        }

        public int getIntValue() {
            int response = 6;  //DEBUG
            switch (value) {
                case "Errors":
                    response = 3;
                    break;
                case "Warnings":
                    response = 4;
                    break;
                case "Detailed":
                    response = 5;
                    break;
                case "Debugging":
                    response = 6;
                    break;
                default:
                    response = -1;
                    break;
            }
            return response;
        }
    };
    
    public static enum AGENT_STAT {
        SUCCESS (0),
        WARNING (1),
        FAILURE (2);

        private final int value;

        private AGENT_STAT(int value) {
            this.value = value;
        }

        public int getValue() {
            return value;
        }
    };

    public static enum LOG_MESSAGE {
        SYSTEM ("system");

        private final String value;
        private LOG_MESSAGE(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    };
    
    public static enum BACKGROUND_AGENT_STATUS {
        ACTIVE ("Active"),
        RUNNING ("Running"),
        STOPPED ("Stopped"),
        RUNONCE ("RunOnce");

        private final String value;
        private BACKGROUND_AGENT_STATUS(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    };

    public static enum WO_SUBAGENT_LOTCODE {
        DEFAULT_ASSIGN_OPERATION ("ASSIGN"),
        DEFAULT_REASSIGN_OPERATION ("REASSIGN"),
        DEFAULT_UNASSIGN_OPERATION ("UNASSIGN");

        private final String value;
        private WO_SUBAGENT_LOTCODE(String value) {
            this.value = value;
        }
        public String getValue() {
            return value;
        }
    };

    public static enum INTERFACE_DB_TYPE {
        MSSQL ("MSSQL"),
        ORACLE ("Oracle");

        private final String value;
        private static final Map<String, INTERFACE_DB_TYPE> ENUM_MAP;

        private INTERFACE_DB_TYPE(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }

        static {
            Map<String, INTERFACE_DB_TYPE> map = new ConcurrentHashMap<String, INTERFACE_DB_TYPE>();
            for (INTERFACE_DB_TYPE instance : INTERFACE_DB_TYPE.values()) {
                map.put(instance.getValue(), instance);
            }
            ENUM_MAP = Collections.unmodifiableMap(map);
        }

        public static INTERFACE_DB_TYPE getType(String value) {
            return ENUM_MAP.get(value);
        }
    };
    
    public static enum ASSOCIATION_TYPE {
        BUYER ("BUYER"),
        PLANNER ("PLANNER"),
        ENGINEER ("ENGINEER");

        private final String value;
        private ASSOCIATION_TYPE(String value) {
            this.value = value;
        }
        public String getValue() {
            return value;
        }
    }
    
    public static enum GT_NOTIFICATION_TYPE {
        CALIBRATION,
        TRANSACTION,
        PREVENTIVE_MAINTENANCE,
    };
    
    public static enum DELTEK_SOAP_RESPONSE_MSG_SEVERITY {
        ERROR,
        WARNING,
        SUCCESS,
    };

    public static enum DELTEK_OUTBOUND_OBJECT_TRANS_TYPE {
        SELECT ("SELECT"),
        UPDATE ("UPDATE"),
        DELETE ("DELETE"),
        INSERT ("INSERT"),

        MERGE("MERGE");

        private final String value;
        private DELTEK_OUTBOUND_OBJECT_TRANS_TYPE(String value) {
            this.value = value;
        }
        public String getValue() {
            return value;
        }
    };

    public static enum RECEIVER_TRANSACTION_TYPE {
        RECEIVE("RECEIVE"),
        CORRECT("CORRECT"),
        TRANSFER("TRANSFER"),
        RETURN_TO_RECEIVING("RETURN TO RECEIVING");
        private final String value;

        private RECEIVER_TRANSACTION_TYPE(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }

    public static enum DEFAULT_NOTIFICATION_TEMPLATE {
        DASHBOARD("Default <Type> Alert Notification");
        private final String value;

        private DEFAULT_NOTIFICATION_TEMPLATE(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }

    public static enum DASHBO_NOTIFICATION_TYPE {
        HIGH("High"),
        LOW("Low");
        private final String value;

        private DASHBO_NOTIFICATION_TYPE(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }

    public static enum ERROR_CODE {
        INTERFACE_CHILD_FAILED(9, "One or more child records failed. Please review the child table record for details"),
        HOST_CONNECTION_FAILED(8, "No Host System connectivity detected, skipping record processing. Please have your admin check connectivity before the next run.");
        private Integer errorCode;
        private  String errorMsg;

        ERROR_CODE(Integer errorCode, String errorMsg) {
            this.errorCode = errorCode;
            this.errorMsg = errorMsg;
        }
        public Integer getErrorCode() { return errorCode; }
        public String getErrorMsg() { return errorMsg; }
    }

    public static enum DELTEK_SERIAL_LOT_ASSIGNMENT_AT_OPTIONS {
        RECEIPT("Receipt"),
        ACCEPT("Accept");
        private final String value;

        DELTEK_SERIAL_LOT_ASSIGNMENT_AT_OPTIONS(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }

    public static enum APQ_SCREEN_NAME {
        APQ_IDENTIFICATION("apqIdentification"),
        APQ_PROCESSING("apqProcessing"),
        APQ_CLOSURE("apqClosure");

        private final String value;

        private APQ_SCREEN_NAME(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }

    public static enum FME_SCREEN_NAME {
        FME_IDENTIFICATION("fmeIdentification"),
        FME_PROCESSING("fmeProcessing"),
        FME_CLOSURE("fmeClosure");

        private final String value;

        private FME_SCREEN_NAME(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }

    public static enum RSK_SCREEN_NAME {
        RSK_IDENTIFICATION("rskIdentification"),
        RSK_PROCESSING("rskProcessing"),
        RSK_CLOSURE("rskClosure");

        private final String value;

        private RSK_SCREEN_NAME(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }

	public enum PLAN_APPROVAL_STATUS {
        NEW("NEW"),
        WAITING("WAITING"),
        APPROVED("APPROVED");

        private final String value;

        PLAN_APPROVAL_STATUS(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }

    public enum SAP_MSGFN {
        DELETE("003"),
        CHANGE("004"),
        REPLACE("005"),
        ORIGINAL("009");

        private final String value;

        SAP_MSGFN(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }

    public enum SR_UPDATE_TYPE {
        ADDED("ADDED"),
        UPDATED("UPDATED"),
        DELETED("DELETED");

        private final String value;

        SR_UPDATE_TYPE(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }

    public enum QUERY_RELATION {
        AND ("AND"),
        OR ("OR");
        private final String value;

        QUERY_RELATION(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }

    public enum TIMEZONE_ID {
        UTC("UTC"),
        DEFAULT(TimeZone.getDefault().getID());

        private final String value;
        TIMEZONE_ID(String value) {
            this.value = value;
        }
        public String getValue() {
            return value;
        }
    }

    public enum CM_RECORD_STATUS {
        NEW("NEW"),
        WP("WP"),
        WA("WA"),
        WCL("WCL"),
        CLS("CLS"),
        VD("VD");
        private final String value;

        CM_RECORD_STATUS(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }

        public static CM_RECORD_STATUS from(String value) {
            return Arrays.stream(CM_RECORD_STATUS.values())
                    .filter(r -> r.getValue().equals(value))
                    .findFirst()
                    .orElse(null);
        }

        public CM_RECORD_STATUS getNext() {
            return this.ordinal() < CM_RECORD_STATUS.values().length - 1
                    ? CM_RECORD_STATUS.values()[this.ordinal() + 1]
                    : null;
        }
    }

    public static enum CM_SCREEN_NAME {
        CM_IDENTIFICATION("cmIdentification"),
        CM_PROCESSING("cmProcessing"),
        CM_CLOSURE("cmClosure");

        private final String value;

        private CM_SCREEN_NAME(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }

    public enum COMMON_BUSINESS_UNITS {
        UNSPECIFIC_BU ("???");
        private final String value;

        COMMON_BUSINESS_UNITS(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }

    public static enum CONDITIONAL_FORMAT_MODULE_NAMES {
        CONDITIONAL_FORMAT_EMAIL_TEMPLATE_MODULE_TYPE ("CONDITIONAL_FORMAT"),
        
        TCM_INVENTORY_MASTER ("TCM_INVENTORY_MASTER"),
        TCM_VIEW_TRANSACTION ("TCM_VIEW_TRANSACTION"),
        TCM_VIEW_ALLOCATION ("TCM_VIEW_ALLOCATION"),
        SFE_SHOP_FLOOR_LIST ("SN"),
        FLEET_MANAGEMENT ("FM");
        private final String value;

        private CONDITIONAL_FORMAT_MODULE_NAMES(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }

    public static enum CONDITIONAL_FORMAT_EMAIL_HIST_REF_TABLE_NAMES {
        TCM_INVENTORY ("TCM_INVENTORY"),
        TCM_TRANSACTION ("TCM_TRANSACTION"),
        IM_MATERIAL_ALLOCATION ("IM_MATERIAL_ALLOCATION"),
        G_WORK_ORDERS ("G_WORK_ORDERS"),
        G_WORK_ORDER_OPERATION_STEPS ("G_WORK_ORDER_OPERATION_STEPS"),
        SN_LOG_EVENT_SUMMARY ("SN_LOG_EVENT_SUMMARY"),
        G_ITEM_MASTER_INT_CONTROL ("G_ITEM_MASTER_INT_CONTROL"),
        G_ITEM_MASTER_REL_SEGMENT ("G_ITEM_MASTER_REL_SEGMENT"),
        SN_CUSTOM_DATA ("SN_CUSTOM_DATA");
        private final String value;

        private CONDITIONAL_FORMAT_EMAIL_HIST_REF_TABLE_NAMES(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }

    public static enum CM_TYPE_STYLE {
        ENGINEERING_CHANGE_REQUEST ("engineeringChangeRequest"),
        DOCUMENT_MANAGEMENT_CHANGE_REQUEST ("documentManagementChangeRequest"),
        MANUFACTUING_OR_QUALITY_CHANGE_REQUEST ("manufacturingOrQualityChangeRequest"),
        MANUFACTURING_PLAN_CHANGE_REQUEST ("manufacturingPlanChangeRequest"),
        STANDARD_CHANGE_REQUEST ("standardChangeRequest"),
        SUPPLIER_CHANGE_REQUEST ("supplierChangeRequest");

        private final String value;
        private CM_TYPE_STYLE(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }

        public static CM_TYPE_STYLE from(String value) {
            return Arrays.stream(CM_TYPE_STYLE.values())
                    .filter(r -> r.getValue().equals(value))
                    .findFirst()
                    .orElse(null);
        }

    };

    public static enum FIND_FORM_USE_CASE {
        CM_TYPE_SELECT ("cmTypeSelect");

        private final String value;
        private FIND_FORM_USE_CASE(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }

        public static FIND_FORM_USE_CASE from(String value) {
            return Arrays.stream(FIND_FORM_USE_CASE.values())
                    .filter(r -> r.getValue().equals(value))
                    .findFirst()
                    .orElse(null);
        }
    };

    public static enum PW_ADMIN {
        AM_PW_ADMIN("AmPwadmin");

        private final String value;
        public String getValue() {
            return value;
        }

        PW_ADMIN(String value) {
            this.value = value;
        }

        public static PW_ADMIN from(String value) {
            return Arrays.stream(PW_ADMIN.values())
                    .filter(r -> r.getValue().equals(value))
                    .findFirst()
                    .orElse(null);
        }
    }

   public static enum MAT_ALLOC_FUNC_ON_OP_COMPLETION {
        MAT_HANDLE_LIFE_FUNC ("materialHandlingLifeFunction"),
        MARK_AS_CURED_FUNC ("markAsCuredFunction");

        private final String value;
        private MAT_ALLOC_FUNC_ON_OP_COMPLETION(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }

        public static MAT_ALLOC_FUNC_ON_OP_COMPLETION from(String value) {
            return Arrays.stream(MAT_ALLOC_FUNC_ON_OP_COMPLETION.values())
                    .filter(r -> r.getValue().equals(value))
                    .findFirst()
                    .orElse(null);
        }
    };

    public static enum SERIAL_ASSIGNMENT_OPERATIONS {
        NOOP_FOUND ("NOOP FOUND");

        private final String value;
        private SERIAL_ASSIGNMENT_OPERATIONS(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    };

    public enum CHAR_MANAGEMENT_MODULES {
        RI("RI"),
        IP("IP");

        private final String value;
        CHAR_MANAGEMENT_MODULES(String value) {
            this.value = value;
        }
        public String getValue() {
            return value;
        }
    }

    public static enum RECORD_ASSET_INPUT_TYPE {
        ASSET_NUMBER ("assetNumber"),
        ASSET_FAMILY ("assetFamily"),
        UNDEFINED ("undefined");

        private final String value;
        private RECORD_ASSET_INPUT_TYPE(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }

        public static RECORD_ASSET_INPUT_TYPE from(String value) {
            return Arrays.stream(RECORD_ASSET_INPUT_TYPE.values())
                    .filter(r -> r.getValue().equals(value))
                    .findFirst()
                    .orElse(null);
        }
    };

    public static enum BACKGROUND_AGENT_SUBAGENT_NAME {
        WORK_ORDER ("Work Order"),
        WO_BOM_UPPER("WOBOM Upper"),
        WO_BOM_LOWER("WOBOM Lower"),
        WO_ROUTING("WO Routing"),
        WO_ROUTING_OPERATION("WORouting Operation"),
        WO_OPERATION("WO Operation"),
        WO_SNASSIGN("WO SnAssign"),
        WO_PICKLIST("WO PickList"),
        WO_CLS_CPM_UPDATE("WO CLS/CMP Update"),
        BOM_UPPER("BOM Upper"),
        BOM_LOWER("BOM Lower"),
        WO_CUSTOMER("WO Customer");

        private final String value;
        private BACKGROUND_AGENT_SUBAGENT_NAME(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    };

    public static enum MENU_ACCESS_TYPE {
        NO_ACCESS ("N"),
        VIEW_ONLY_ACCESS ("V"),
        EDIT_ACCESS ("E");
        private final String value;

        private MENU_ACCESS_TYPE(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }

        public static MENU_ACCESS_TYPE getByStringValue (String stringValue) {
            MENU_ACCESS_TYPE result = MENU_ACCESS_TYPE.NO_ACCESS;
            for (MENU_ACCESS_TYPE activity : values()) {
                if (activity.value.equals(stringValue)) {
                    result = activity;
                    break;
                }
            }
            return result;
        }
    };

    public static enum  SHELF_LIFE_CALC_DATE_TYPE{
        I(PropertyUtil.getString("DATE_OF_INVENTORY")),
        M(PropertyUtil.getString("DATE_OF_MANUFACTURE")),
        R(PropertyUtil.getString("DATE_OF_RECEIPT")),
        S(PropertyUtil.getString("DATE_OF_SHIPPED"));

        private final String displayValue;

        SHELF_LIFE_CALC_DATE_TYPE(String displayValue) {
            this.displayValue = displayValue;
        }

        public static String getDisplayValue(String shelfLifeCalcDateType) {
            try {
                if(StringHelper.isNullorEmpty(shelfLifeCalcDateType)) {
                    return "-";
                } else {
                    return SHELF_LIFE_CALC_DATE_TYPE.valueOf(shelfLifeCalcDateType).displayValue;
                }
            } catch (IllegalArgumentException e) {
                return "-";
            }
        }
    }

    public enum TIP_POPUPS_TYPES {
        NC_CA_POPUP (11),
        NC_PREDISP_POPUP_1(12),
        NC_PREDISP_POPUP_2(13),
        NC_PREDISP_POPUP_4(15),
	    NC_DISP_POPUP_1 (16),
        NC_DIS_POPUP_2 (20),
        NC_DISP_POPUP_3(21),
        NC_DIS_POPUP_4 (22),
	    NC_PREDISP_POPUP_7(36),
        NC_CONCLUSION_POPUP(46),
        NC_PREDISP_POPUP_3(14),
        NC_GENERIC_POPUP_2(32),
        NC_MARINE_LOCATION_POPUP_64(64),
        NC_CONC_PROD_PERMIT_POPUP(19),
        NC_CLOSURE_POPUP4(31),
        NC_PURCHASING_POPUP_1(23),
        NC_GENERIC_POPUP_1(24),
        CA_CONCLUSION_POPUP(59),
        NC_PREDISP_POPUP_9(40),
        NC_CLOSURE_POPUP_1(17),
        NC_FAILURE_LEVEL_POPUP(62),
        CA_DISCREPANCY_POPUP_1(34),
        FIVE_WHY_POPUP(84),
        CA_GENERIC_POPUP_2(35),
        NC_CUST_INTERFACE_POPUP(63),
        NC_CUSTOMER_INTERFACE_POPUP_2(79),
        NC_PREDISP_POPUP_13(61),
	    CA_MARINE_LOCATION_POPUP(65),
        NC_WORK_CENTER_POPUP(70),
        NC_DISP_POPUP_7(33),
        AM_MARINE_LOCATION_POPUP(1001),
        SUPPLIER_RECOVERY_POPUP (78),
        CA_6M_POPUP(81),
        CA_FIVE_WHY_POPUP(82),
        NC_DEVICE_HISTORY_POPUP(45),
        CA_ENVIRONMENTAL_POPUP(56),
        NC_GENERIC_POPUP_4(44);

        private final long value;
        private TIP_POPUPS_TYPES(long value) {
            this.value = value;
        }

        public long getValue() {
            return value;
        }

    }

    public enum G_DLL_CODE_TYPE_SN {
        NC_PREDISP_ESCAPE_TYPE (10L),
        NC_PREDISP_INSP_TYPE(9L),
        NC_PREDISP_OBSER_CODE(15L),
        NC_CONCLUSION_POPUP_METHOD_CODE(16L),
        NC_CONCLUSION_POPUP_RESULT_CODE(17L),
        NC_CONCLUSION_POPUP_CONCLUSION_CODE(18L),
        NC_CLOSURE_POPUP_4_TEST_TYPE_CODE (3),
        NC_CLOSURE_POPUP_4_ACTIVITY_CODE(4),
        NC_CLOSURE_POPUP_4_TEMPERATURE_CODE(5),
        NC_CLOSURE_POPUP_4_FAULT_CORRECTED_CODE(6),
        NC_CONCLUSION_POPUP_REMEDIAL_ACTION_CODE(19L),
        NC_GEN_POP_1_ENV (1L),
        NC_GEN_POP_1_SYMPTOM(2L),
        CA_CONCLUSION_POPUP_VALIDATION_REQUIRED(25L),
        CA_CONCLUSION_POPUP_VERIFIED(26L),
        CA_CONCLUSION_POPUP_CA_EFFECTIVITY_REQUIRED(27L),
        CA_CONCLUSION_POPUP_ADVERSE_EFFECT_ON_DEVICE(28L),
        NC_CUSTOMER_INTERFACE_POPUP_2_END_CATEGORY(58L),
        NC_CUSTOMER_INTERFACE_POPUP_2_CLASS_CODE(59L),
        NC_CUSTOMER_INTERFACE_POPUP_2_CLIFS_CODE(60L),
        NC_PREDISP_POPUP_13_ESCAPE_TYPE(32L),
        NC_CUST_INTERFACE_POPUP_END_CATEGORY(34l),
        NC_CUST_INTERFACE_POPUP_CLASS_CODE(35L),
        NC_CUST_INTERFACE_POPUP_DEFECT_CLASS_CODE(36L),
        NC_PREDISP_POPUP_13_DEPERTMENT_RESPONSIBLE(33L),
        NC_PREDISP_POPUP_9_POST_MORTEM_ANALYSIS_CODE(14),
        NC_DISP_POPUP_7_SITE_CODE(7),
        NC_DISP_POPUP_7_INSPECTION_CODE(8);


        private final long value;
        private G_DLL_CODE_TYPE_SN(long value) {
            this.value = value;
        }

        public long getValue() {
            return value;
        }
    }

    public enum FIELD_NAME {
        BUSINESS_UNIT("businessUnit"),
        WHO_MODIFIED("whoModified"),
        DATE_MODIFIED("dateModified"),
        REVISION("revision"),
        PART_NUMBER("partNumber"),
        PART_REVISION("partRevision"),
        PART_FAMILY("partFamily"),
        SUPPLIER("supplier"),
        SITE_CODE("siteCode"),
        MANUFACTURER("manufacturer");

        private final String value;

        FIELD_NAME(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }
    }

    public enum AUTO_RECEIVED_METHOD_TYPE {
        CERTIFIED_SUP_PART("CERTIFIED"),
        SOURCE_INSPECTION("SOURCE"),
        SKIP_LOT("SKIPPED"),
        WAREHOUSE("WAREHOUSE"),
        NO_INSPECT("NO INSPECT");

        private final String value;

        AUTO_RECEIVED_METHOD_TYPE(String value) {
            this.value = value;
        }

        public String getValue() {
            return value;
        }

        /**
         * Maps automation type string to AUTO_RECEIVED_METHOD value
         * @param automatedUsing The automation type parameter used in service methods
         * @return The corresponding AUTO_RECEIVED_METHOD value, or null if not found
         */
        public static String getMethodValue(String automatedUsing) {
            if (automatedUsing == null || automatedUsing.trim().isEmpty()) {
                return null;
            }

            for (AUTO_RECEIVED_METHOD_TYPE type : values()) {
                if (type.name().equals(automatedUsing)) {
                    return type.getValue();
                }
            }

            return null;
        }
    }

}
