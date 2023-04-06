// LINT_TAG D4FFFD0E0559AB1A082AD0B33C2666BFFAFF6DF84BD35CEEB42521B502A073F3
'use strict';

class Enums {
    constructor () {
        /**Module Names*/
        this.MODULE_NAME = {};
        this.MODULE_NAME.AM = 'AM';
        this.MODULE_NAME.NC = 'NC';
        this.MODULE_NAME.CA = 'CA';
        this.MODULE_NAME.CH = 'CH';
        this.MODULE_NAME.DM = 'DM';
        this.MODULE_NAME.SFE = 'SFE';
        this.MODULE_NAME.APQ = 'APQ';
        this.MODULE_NAME.FME = 'FME';
        this.MODULE_NAME.RSK = 'RSK';
        this.MODULE_NAME.CM = 'CM';

        /**auditProcess*/
        this.AUDIT_RESULT_GRID_CONTAINER = 'AuditResultGridContainer';
        this.AUDIT_RESULT_GRID_GENERIC_NAME = 'auditResult';
        this.AUDIT_LIST_GRID_CONTAINER = 'gridContainer';
        this.AUDIT_LIST_GRID_GENERIC_NAME = 'auditlist';
        this.AUDIT_PROCESS_CODE_GRID_CONTAINER = 'gridContainer1';
        this.AUDIT_PROCESS_CODE_GRID_GENERIC_NAME = 'auditprocesscodelist';
        this.AUDIT_COMMODITY_CODE_GRID_CONTAINER = 'gridContainer2';
        this.AUDIT_COMMODITY_CODE_GRID_GENERIC_NAME = 'auditcommoditycodelist';
        this.AUDIT_PART_GROUP_GRID_CONTAINER = 'gridContainer3';
        this.AUDIT_PART_GROUP_GRID_GENERIC_NAME = 'auditpartgrouplist';
        this.AUDIT_PART_NUMBER_GRID_CONTAINER = 'gridContainer4';
        this.AUDIT_PART_NUMBER_GRID_GENERIC_NAME = 'auditpartnumberlist';
        this.AUDIT_TO_CA_LIST_GRID_CONTAINER = 'auditToCaListGridContainer';
        this.AUDIT_TO_CA_LIST_GRID_GENERIC_NAME = 'auditToCaList';
        this.AM_LIST_PIVOT_CONTAINER = 'amListPivotContainer';
        this.AM_LIST_PIVOT_GENERIC_NAME = 'amListPivotGenericName';

        /**Supplier Master */
        this.SUPPLIER_RECOVERY_GRID_CONTAINER = 'gridContainer';
        this.SUPPLIER_RECOVERY_GRID_GENERIC_NAME = 'supplierrecovery';
        this.PROCESS_CAPABILITY_GRID_CONTAINER = 'smProcessCapabilityGridContainer';
        this.PROCESS_CAPABILITY_GRID_GENERIC_NAME = 'processcapability';
        this.PROCESS_CODES_SELECT_GRID_CONTAINER = 'processCodesSelectGridContainer';
        this.PROCESS_CODES_SELECT_GRID_GENERIC_NAME = 'processcodeselect';
        this.SUPPLIER_STATUS_GRID_CONTAINER = 'smSupplierStatusGridContainer';
        this.SUPPLIER_STATUS_GRID_GENERIC_NAME = 'supplierstatus';
        this.CORRECTIVE_ACTION_LIST_GENERIC_NAME = 'calist';
        this.NONCONFORMANCE_LIST_GENERIC_NAME = 'nclist';
        this.SOURCE_INSPECTION_LIST_GENERIC_NAME = 'silist';
        this.SOURCE_INSPECTION_RESULT_GENERIC_NAME = 'siresult';
        this.SOURCE_NC_GENERIC_NAME = 'sourcenccriteriaselect';
        this.SUPPLIER_MASTER_QUERY_GENERIC_NAME_SITE_MANAGED = 'smquerysitemanaged';
        this.SUPPLIER_MASTER_QUERY_GENERIC_NAME_NON_SITE_MANAGED = 'smquerynonsitemanaged';
        this.SUPPLIER_MASTER_RATINGHIST_GENERIC_NAME = 'smratehist';
        this.SUPPLIER_MASTER_QUALITATIVE_GENERIC_NAME = 'smqualanalysis';
        this.SUPPLIER_MASTER_PARTS_STATUS_GENERIC_NAME = 'smpartstatus';
        this.SUPPLIER_MASTER_COMMODITY_GENERIC_NAME = 'smcommodity';
        this.SUPPLIER_MASTER_PART_CERT_GENERIC_NAME = 'smpartcert';
        this.SUPPLIER_MASTER_DOCUMENTS_GENERIC_NAME = 'smdocuments';
        this.SUPPLIER_MASTER_SUBTIERS_GENERIC_NAME = 'smsubtiers';
        this.SUPPLIER_MASTER_LIST_PIVOT_CONTAINER = 'smListPivotContainer';
        this.SUPPLIER_MASTER_LIST_PIVOT_GENERIC_NAME = 'smListPivotGenericName';

        this.SUPPLIER_BID_CALCULATOR_GENERIC_NAME = 'supplierbidcalc';
        this.SUPPLIER_LETTER_DISTRIBUTION_GRID_CONTAINER = "smLetterDistributionGridContainer";
        this.SUPPLIER_LETTER_DISTRIBUTION_GENERIC_NAME = "smLetterDistributionGenericName";
        this.SM_LETTER_TYPE_GENERIC_NAME = "smLetterTypeGenericName";
        this.SUPPLIER_TYPE_LIST_GRID_CONTAINER = 'supplierTypeListGridContainer';
        this.SUPPLIER_TYPE_LIST_GRID_GENERIC_NAME = 'supplierTypeList';
        this.CAPABILITY_CODE_LIST_GRID_CONTAINER = 'capabilityCodeListGridContainer';
        this.CAPABILITY_CODE_LIST_GRID_GENERIC_NAME = 'capabilityCodeListGridGenericName';
        this.SUPPLIER_STATUS_LIST_GENERIC_NAME = 'supplierStatusListGridGenericName';
        this.SUPPLIER_STATUS_LIST_GRID_CONTAINER = 'supplierStatusListGridContainer';

        //DM Grids
        this.DOCUMENT_MANAGMENT_LIST_GENERIC_NAME = 'dmlist';
        this.DM_LIST_PIVOT_CONTAINER = 'dmListPivotContainer';
        this.DM_LIST_PIVOT_GENERIC_NAME = 'dmListPivotGenericName';

        //CH Grids
        this.COMPLAINT_HANDLING_LIST_GENERIC_NAME = 'chlist';
        this.CH_TYPE_LIST_GRID_CONTAINER = 'chTypeListGridContainer';
        this.CH_TYPE_LIST_GRID_GENERIC_NAME = 'chtypelist';
        this.COMPLAINT_HANDLING_ACTION_HISTORY_GRID_CONTAINER = "chActionHistoryGridContainer";
        this.COMPLAINT_HANDLING_ACTION_HISTORY_GENERIC_NAME = "chActionHistoryGenericName";
        // PMR ProcessMonthlyResults
        this.SUPPLIER_PMR_DELIVERY_GENERIC_NAME = 'suppmrdelivery';
        this.SUPPLIER_PMR_QUALITY_GENERIC_NAME = 'suppmrquality';
        this.SUPPLIER_PMR_PODELIVERY_GENERIC_NAME = 'suppmrpodelivery';
        this.SUPPLIER_PMR_CORRECTIVE_GENERIC_NAME = 'suppmrcorrect';
        this.SUPPLIER_PMR_NONCOMFORMANCE_GENERIC_NAME = 'suppmnnc';

        this.SUPPLIER_PURCHASE_GRID_GENERIC_NAME = 'suppurchasegrid';
        this.SUPPLIER_PURCHASE_CLAUSE_GENERIC_NAME = 'suppurchaseclause';
        this.SUPPLIER_PURCHASE_RECEIPT_GENERIC_NAME = 'suppurchasereceipts';
        this.SUPPLIER_PURCHASE_SHIPMENTS_GENERIC_NAME = 'suppurchaseshipments';

        this.SUPPLIER_VIEWMONTH_LIST_GENERIC_NAME = 'supviewmonthlist';
        this.SUPPLIER_VIEWMONTH_BYSUPPLIER_GENERIC_NAME = 'supviewmonthbysupplier';
        this.SUPPLIER_VIEWMONTH_BYPART_GENERIC_NAME = 'supviewmonthbypart';
        this.SUPPLIER_VIEWMONTH_BYCOMMODITY_GENERIC_NAME = 'supviewmonthbycommodity';

        //IP Grids
        this.IP_LIST_GRID_CONTAINER = 'ipGridContainer';
        this.IP_LIST_GRID_GENERIC_NAME = 'iplist';
        this.IP_TRACEABLE_GRID_CONTAINER = 'ipTraceGridContainer';
        this.IP_TRACEABLE_GRID_GENERIC_NAME = 'ipTraceList';
        this.IP_RESULT_TRACEABLE_CONTAINER = 'ipResultTraceGridContainer';
        this.IP_RESULT_TRACEABLE_GENERIC_NAME = 'ipResultTraceList';
        this.FAI_LIST_GRID_CONTAINER = 'faiGridContainer';
        this.FAI_LIST_GRID_GENERIC_NAME = 'failist';
        this.IP_SETUP_HISTORY_LIST_GRID_CONTAINER = "ipSetupHistoryListGridContainer";
        this.IP_SETUP_HISTORY_LIST_GRID_GENERIC_NAME = "ipSetupHistoryListGridGenericName";
        this.IP_SETUP_TYPE_LIST_GRID_CONTAINER = "ipTypeSetupListGridContainer";
        this.IP_SETUP_TYPE_LIST_GRID_GENERIC_NAME = "ipTypeSetupListGridGenericName";
        this.IP_SERIAL_GRID_CONTAINER = 'ipSerialGridContainer';
        this.IP_SERIAL_GRID_GENERIC_NAME = 'ipSerialGridGenericName';
        this.IP_INSPECT_LIST_PIVOT_CONTAINER = 'ipInspectListPivotContainer';
        this.IP_INSPECT_LIST_PIVOT_GENERIC_NAME = 'ipInspectListPivotGenericName';

        //RI Grids
        this.RI_FAI_LIST_GRID_CONTAINER = 'riFaiGridContainer';
        this.RI_FAI_LIST_GRID_GENERIC_NAME = 'rifailist';
        //TC grids
        this.TC_LIST_GRID_CONTAINER = 'tcGridContainer';
        this.TC_LIST_GRID_GENERIC_NAME = 'tclist';
        this.TC_LOWER_LEVEL_GRID_CONTAINER = 'tcLowerLevelGridContainer';
        this.TC_LOWER_LEVEL_GRID_GENERIC_NAME = 'tclowerlevel';
        this.TC_LOWER_AUDIT_GRID_CONTAINER = 'tcLowerAuditGridContainer';
        this.TC_LOWER_AUDIT_GRID_GENERIC_NAME = 'tcloweraudit';
        this.TC_UPPER_LEVEL_GRID_CONTAINER = 'tcUpperLevelGridContainer';
        this.TC_UPPER_LEVEL_GRID_GENERIC_NAME = 'tcUpperLevel';

        //SFE Grids
        this.SFE_REQUIRED_TOOL_LISTING_GRID_CONTAINER = "sfeRequiredToolListingGridContainer";
        this.SFE_LIST_GENERIC_NAME_WO = "shopfloorexecutionlistwo";
        this.SFE_LIST_GENERIC_NAME_TI = "shopfloorexecutionlistti";
        this.SFE_LIST_GENERIC_NAME_WO_ROUTE = "shopfloorexecutionlistworoute";

        this.SFE_OPERATIONS_LIST_GENERIC_NAME = "shopfloorexecutionoperationslist";

        this.SNASSIGN_GENERIC_NAME = "serialassignlist";
        this.SNASSIGN_GRID_CONTAINER = "serialassigngrid";

        this.SFE_SNONLY_GENERIC_NAME = "sfeserialonlylist";
        this.SFE_SNONLY_GRID_CONTAINER = "sfeserialonlygrid";
        this.SFE_SNREASSIGN_GENERIC_NAME = "sfeserialreassignlist";
        this.SFE_SNREASSIGN_GRID_CONTAINER = "sfeserialreassigngrid";
        this.SFE_SNRANGE_GENERIC_NAME = "sfeserialrangelist";
        this.SFE_SNRANGE_GRID_CONTAINER = "sfeserialrangegrid";
        this.SFE_OPERATION_MIN_GRID_CONTAINER = 'sfeOperationQuickGridContainer';
        this.SFE_OPERATION_MIN_GENERIC_NAME = 'sfeOperationMinimizedView';
        this.SFE_INTCUSTDATA_GENERIC_NAME = 'sfeinternalcustdatalist';
        this.SFE_INTCUSTDATA_GRID_CONTAINER = 'sfeinternalcustomergrid';
        this.SFE_TRANSACTIONS_GENERIC_NAME = 'sfetransactions';
        this.SFE_TRANSACTIONS_GRID_CONTAINER = 'transGridContainer';
        this.SFE_TIME_LAPSE_INFO_GRID_CONTAINER = 'sfetimelapseinfogridcontainer';
        this.SFE_TIME_LAPSE_INFO_GRID_GENERIC_NAME = 'sfetimelapseinfogridgenericname';
        this.SFE_TIME_LAPSE_COMPLETION_GRID_CONTAINER = 'sfetimelapsecompeltiongridcontainer';
        this.SFE_TIME_LAPSE_COMMENCEMENT_GRID_CONTAINER = 'sfetimelapsecommencementgridcontainer';
        this.SFE_TRANSACTION_MATERIAL_GRID_CONTAINER = 'sfeTransactMaterialGridContainer';
        this.SFE_TRANSACTION_MATERIAL_GRID_GENERIC_NAME = 'sfeTransactMaterialGridGenericName';
        this.MFG_PLAN_REPORT_OP_STEP_GRID_CONTAINER = 'mfgPlanReportOpStepGridContainer';
        this.MFG_PLAN_REPORT_OP_STEP_GRID_GENERIC_NAME = 'mfgPlanReportOpStepGridGenericName';

        this.MATERIAL_ALLOCATION_UPPER_GRID = 'materialAllocationUpperGrid';
        this.MATERIAL_ALLOCATION_LOWER_GRID = 'materialAllocationLowerGrid';
        this.DUPLICATE_INVENTORY_FOR_MAT_ALLOC_GRID_CONTAINER = 'duplicateInventoryForMatAllocGridContainer';
        this.DUPLICATE_INVENTORY_FOR_MAT_ALLOC_GRID_GENERIC_NAME = 'duplicateInventoryForMatAllocGridGenericName';

        // GT grids
        this.GT_MASTER_LIST_GRID_CONTAINER = 'gtMasterListGridContainer';
        this.GT_MASTER_LIST_GENERIC_NAME = 'gtMasterList';

        this.GT_PROCESS_LIST_GRID_CONTAINER = 'gtProcessListGridContainer';
        this.GT_PROCESS_LIST_GENERIC_NAME = 'gtProcessList';

        this.GT_ASSET_TRANS_GRID_CONTAINER = 'gtAssetTransGridContainter';
        this.GT_ASSET_TRANS_GENERIC_NAME = 'gtAssetTransactionsList';

        this.GT_MASTER_TEST_LIST_GRID_CONTAINER = 'gtMasterTestListGridContainer';
        this.GT_MASTER_TEST_LIST_GENERIC_NAME = 'gtMasterTestList';
        this.TEST_STATION_AUDIT_TRAIL_CONTAINER = 'testStationAuditTrailGridContainer';
        this.TEST_STATION_AUDIT_TRAIL_GENERIC_NAME = 'testStationAuditTrailGenericName';

        this.GT_MASTER_ASSET_TO_STOCK_ROOM_RELATION_GRID_CONTAINER = 'gtMasterAssetToStockRoomLocationGridContainer';
        this.GT_MASTER_ASSET_TO_STOCK_ROOM_RELATION_GRID_GENERIC_NAMER = 'gtMasterAssetToStockRoomLocationGridGenericName';

        this.GT_MASTER_STANDARD_GRID_CONTAINER = 'gtMasterStandardListGridContainer';
        this.GT_MASTER_STANDARD_GENERIC_NAME = 'gtMasterStandardList';

        this.GT_PREVENTIVE_MAINTENANCE_GRID_CONTAINER = 'preventiveMaintenanceGridContainer';
        this.GT_PREVENTIVE_MAINTENANCE_GENERIC_NAME = 'preventiveMaintenanceList';

        this.GT_MASTER_REVISION_LIST_GRID_CONTAINER = 'gtMasterRevisionHistoryListGridContainer';
        this.GT_MASTER_REVISION_LIST_GENERIC_NAME = 'gtMasterRevisionHistoryList';

        this.GT_TOOL_CRITERIA_GRID_CONTAINER = 'gtToolCriteriaGridContainer';
        this.GT_TOOL_CRITERIA_GENERIC_NAME = 'gtToolCriteriaGenericName';
        this.GT_REQUIRED_TOOL_LISTING_GRID_CONTAINER = 'gtRequiredToolListingGridContainer';

        this.GT_STD_TOOL_NUM_CONTAINER = "stdToolNumGridContainer";
        this.GT_STD_TOOL_NUM_GENERIC_NAME = "stdToolNumGenericName";
        this.MAINT_SCHEDULING_CONTAINER = "maintSchedulingContainer";
        this.MAINT_SCHEDULING_GENERIC_NAME = "maintSchedulingGenericName";
        this.GT_PREVIEW_CRIT_GRID_CONTAINER = "gtPreviewCritGridContainer";

        this.GT_MASTER_LIST_PIVOT_CONTAINER = 'gtMasterListPivotContainer';
        this.GT_MASTER_LIST_PIVOT_GENERIC_NAME = 'gtMasterListPivotGenericName';

        //SN
        this.SN_RANGE_GRID_CONTAINER = 'snRangeGridContainer';
        this.SN_RANGE_GENERIC_NAME = 'snRangeGenericName';
        this.VIEW_DPM_RESULTS_LIST_GRID_CONTAINER = 'viewDpmResultsListGridContainer';
        this.VIEW_DPM_RESULTS_LIST_GENERIC_NAME = 'viewDpmResultsListGenericName';
        this.VIEW_DPM_RESULTS_IP_RECORD_LIST_GRID_CONTAINER = 'viewDpmResultsIpRecordGridContainer';
        this.VIEW_DPM_RESULTS_IP_RECORD_LIST_GENERIC_NAME = 'viewDpmResultsIpRecordGenericName';
        this.SN_SETUP_LIST_GRID_CONTAINER = "snSetupListGridContainer";
        this.SN_SETUP_LIST_GRID_GENERIC_NAME = "snSetupListGridGenericName";
        this.SN_PROC_REPORT_TYPE_LIST_GRID_CONTAINER = "snProcReportTypeListGridContainer";
        this.SN_PROC_REPORT_TYPE_LIST_GENERIC_NAME = "snProcReportTypeListGenericName";
        this.INTERNAL_CUST_SN_REL_LIST_GRID_CONTAINER = "internalCustSnRelListGridContainer";
        this.INTERNAL_CUST_SN_REL_LIST_GENERIC_NAME = "internalCustSnRelListGenericName";
        this.INTERNAL_CUST_SN_REL_HISTORY_LIST_GRID_CONTAINER = "internalCustSnRelHistoryListGridContainer";
        this.INTERNAL_CUST_SN_REL_HISTORY_LIST_GENERIC_NAME = "internalCustSnRelHistoryListGenericName";
        this.TRACE_ELEMENT_STATUS_HISTORY_LIST_GRID_CONTAINER = "traceElementStatusHistoryListGridContainer";
        this.TRACE_ELEMENT_STATUS_HISTORY_LIST_GENERIC_NAME = "traceElementStatusHistoryListGenericName";
        this.TRACE_ELEMENT_TRANS_HISTORY_LIST_GRID_CONTAINER = "traceElementTransHistoryListGridContainer";
        this.TRACE_ELEMENT_TRANS_HISTORY_LIST_GENERIC_NAME = "traceElementTransHistoryListGenericName";
        this.SN_SERIAL_ASSIGNS_LIST_GRID_CONTAINER = "serialNumberAssignmentsListGridContainer";
        this.SN_SERIAL_ASSIGNS_LIST_GENERIC_NAME = "serialNumberAssignmentsListGenericName";
        this.SN_SERIAL_ASSIGNS_HIST_LIST_GRID_CONTAINER = "serialNumberAssignmentsHistListGridContainer";
        this.SN_SERIAL_ASSIGNS_HIST_LIST_GENERIC_NAME = "serialNumberAssignmentsHistListGenericName";

        this.GT_TOOL_USAGE_LIST_GRID_CONTAINER = 'gtToolUsageListGridContainer';
        this.GT_TOOL_USAGE_LIST_GENERIC_NAME = 'gtToolUsageList';

        this.GT_CALIB_STD_TOOL_NUM_HISTORY_LIST_GRID_CONTAINER = "gtCalibStdToolNumHistGridContainer";
        this.GT_CALIB_STD_TOOL_NUM_HISTORY_LIST_GENERIC_NAME = "gtCalibStdToolNumHistListGenericName";
        this.GAGE_R_R_LIST_GRID_CONTAINER = "gageRRListGridContainer";
        this.GAGE_R_R_LIST_GENERIC_NAME = "gageRRListGenericName";

        this.DM_VIEWR_BUSINESS_UNIT_GRID_CONTAINER = "dmViewertBusinessunitListGridContainer";

        // MRU
        this.MRUWORKORDER = "workorder";
        this.MRUPARTNUMBER = "partnumber";
        this.MRUCONTRACT = "contract";
        this.MRUPLANNER = "planner";
        this.MRUCUSTOMER = "customer";
        this.MRUPRODUCTGROUP = "prodgroup";
        this.MRUPRODSUBGROUP = "prodsubgroup";
        this.MRUWORKSUPERVISOR = "worksuper";
        this.MRUROUTECODE = "routecode";
        this.MRULASTOPERATION = "lastoperation";
        this.MRUNEXTOPERATION = "nextoperation";
        this.MRUFACTORYCODE = "factorycode";
        this.MRULOCATIONCODE = "locationcode";
        this.MRUOPERATOR = "operator";
        this.MRUNCNUMBER = "ncnumber";
        this.MRUWORKCENTER = "workcenter";
        this.MRUSERIALNUMBER = "serialnumber";

        /** Dashboard */
        this.DATAMANAGER_GRID_GENERIC_NAME = 'datamanagergrid';
        this.CHARTWIZARD_GRID_GENERIC_NAME = 'chartwizardgrid';
        this.DASHBOARD_CNT_GRID_CONTAINER = 'dashboardActionCountContainter';
        this.DASHBOARD_CNT_GRID_GENERIC_NAME = 'dashboardActionCount';
        this.DASHBOARD_TREND_GRID_CONTAINER = 'dashboardTrendContainter';
        this.DASHBOARD_TREND_GRID_GENERIC_NAME = 'dashboardTrend';
        this.DASHBOARD_APPROVAL_GROUP_ASSIGNED_GRID_CONTAINER = 'dashboardApprovalGroupAssignedGridContainer';
        this.DASHBOARD_APPROVAL_GROUP_ASSIGNED_GRID_GENERIC_NAME = 'dashboardApprovalGroupAssignedGridGenericName';
        this.DASHBOARD_SELECT_CONFIG_GRID_CONTAINER = 'dashboardSelectConfigContainter';
        this.DASHBOARD_SELECT_CONFIG_GRID_GENERIC_NAME = 'dashboardSelectConfig';
        this.DASHBOARD_TREND_DRILLDOWN_GRID_CONTAINER = 'dashboardTrendDrillDownContainter';
        this.DASHBOARD_TREND_DRILLDOWN_GRID_GENERIC_NAME = 'dashboardTrendDrillDown';

        this.QEBase = [
            {
                "key":     "WO",
                "display": "WORK_ORDER"
            },
            {
                "key":     "SN",
                "display": "SERIAL_NUMBER"
            },
            {
                "key":     "PN",
                "display": "PART_NUMBER"
            },
            {
                "key":     "LO",
                "display": "LAST_OP_CODE"
            },
            {
                "key":     "NO",
                "display": "NEXT_OP_CODE"
            }, {
                "key":     "PLN",
                "display": "PLAN_NUMBER"
            }, {
                "key":     "PLR",
                "display": "PLAN_REVISION"
            }, {
                "key":     "LC",
                "display": "LOT_CODE"
            }
        ];

        this.gtProcessChoice = [
            {
                "key":     "C",
                "display": "CALIBRATION_STATUS"
            },
            {
                "key":     "P",
                "display": "PREVENTIVE_MAINTENANCE_STATUS"
            }
        ];

        this.gtCalibrationChoice = [
            {
                "key":     "W",
                "display": "WAITING_CALIBRATION"
            },
            {
                "key":     "S",
                "display": "STARTED_CALIBRATION"
            },
            {
                "key":     "C",
                "display": "COMPLETED_CALIBRATION"
            }
        ];

        this.gtPmChoice = [
            {
                "key":     "W",
                "display": "WAITING_PM"
            },
            {
                "key":     "S",
                "display": "STARTED_PM"
            },
            {
                "key":     "C",
                "display": "COMPLETED_PM"
            }
        ];

        this.gtPmType = [
            {
                "key":     "New Article",
                "display": "NEW_ARTICLE"
            },
            {
                "key":     "Weekly",
                "display": "WEEKLY"
            },
            {
                "key":     "Monthly",
                "display": "MONTHLY"
            },
            {
                "key":     "Quarterly",
                "display": "QUARTERLY"
            },
            {
                "key":     "Semi-Annual",
                "display": "SEMI_ANNUAL"
            },
            {
                "key":     "Annual",
                "display": "ANNUAL"
            },
            {
                "key":     "Uses",
                "display": "USES"
            },
            {
                "key":     "Interval",
                "display": "INTERVAL"
            }
        ];

        /**Module Names*/
        this.ITEM_MASTER_HOLD = {
            "CLOSEWORKORDER":        0,
            "ASSIGNSERIALS":         1,
            "COMPLETECONFIGURATION": 2,
            "DEVICEAPPROVAL":        3,
            "ADDLOWERCONFIGURATION": 4,
            "INTERNALSERIALS":       5,
            "SCANTOSTOCK":           6,
            "TESTINSPECTION":        7,
            "COMPLETEIPINSPECTION":  8,
            "COMPLETERIINSPECTION":  9,
            "GIVEWARNING":           10,
            "COMPLETESFEOPERATION":  11,
            "BEGINIPINSPECTION":     12,
            "BEGINRIINSPECTION":     13,
            "BEGINSFEOPERATION":     14
        };

        // Operation Code
        this.OPERATION_CODE_DEFECT_RELATION_LIST_GRID_CONTAINER = "operationCodeDefectRelationGridContainer";
        this.OPERATION_CODE_DEFECT_RELATION_LIST_GENERIC_NAME = "operationCodeDefectRelation";
        this.OPERATION_CODE_LIST_GRID_CONTAINER = "operationCodeListGridContainer";
        this.OPERATION_CODE_LIST_GENERIC_NAME = "operationCodeList";
        this.PIECE_LEVEL_DATA_CAPTURE_GRID = "pieceLevelDataCaptureGridContainer";
        this.OPERATION_CODE_SKILL_LEVEL_RELATION_LIST_GRID_CONTAINER = "operationCodeSkillLevelRelationGridContainer";
        this.OPERATION_CODE_SKILL_LEVEL_RELATION_LIST_GENERIC_NAME = "operationCodeSkillLevelRelation";
        this.OPERATION_CODE_AUDIT_TRAIL_CONTAINER = "operationCodeAuditTrailContainer";
        this.OPERATION_CODE_AUDIT_TRAIL_GENERIC_NAME = "operationCodeDetails";
        this.ROUTE_CODE_TEMPLATE_GENERIC_NAME = "routeCodeTemplate";
        this.ROUTE_CODE_TEMPLATE_CONTAINER = "routeCodeContainer";
        this.OPEN_WORK_ORDER_CONTAINER = "openWorkOrderContainer";
        this.OPEN_WORK_ORDER_GENERIC_NAME = "openWorkOrder";

        this.INFO_DRILLDOWN_TYPE = {
            "ASSIGNTO":     0,
            "ITEMMASTER":   1,
            "BUYER":        2,
            "PLANNER":      3,
            "SUPERVISOR":   4,
            "PARTNUMBER":   5,
            "WORKORDER":    6,
            "SPCCRITERIA":  7,
            "SUPPLIER":     8,
            "COMMODITY":    9,
            "CUSTOMER":     10,
            "MANUFACTURER": 11,
        };

        //MasterData > Data Segment
        this.DATA_SEGMENT_LIST_GRID_CONTAINER = "dataSegmentListGridContainer";
        this.DATA_SEGMENT_LIST_GENERIC_NAME = "dataSegmentList";
        this.DATA_SEGMENT_HISTORY_GRID_CONTAINER = "dataSegmentAuditTrailGridContainer";
        this.DATA_SEGMENT_HISTORY_GENERIC_NAME = "dataSegmentAuditTrail";

        //Program to Plan Approval Relation
        this.PROGRAM_TO_PLAN_APPROVAL_GRID_CONTAINER = "programToPlanApprovalGridContainer";
        this.PROGRAM_TO_PLAN_APPROVAL_GRID_GENERIC_NAME = "programToPlanApprovalGridGenericName";
        this.LOGIN_ID_APPROVAL_GRID_CONTAINER = "loginIdApprovalRelationGridContainer";
        this.LOGIN_ID_APPROVAL_GENERIC_NAME = "loginIdApprovalRelationGridGenericName";

        //Planning Approval Type

        this.PLANNING_APPROVAL_TYPE_GRID_CONTAINER = "planningApprovalTypeGridContainer";
        this.PLANNING_APPROVAL_TYPE_GRID_GENERIC_NAME = "planningApprovalTypeGridGenericName";
        this.APPROVAL_GROUP_RELATION_GRID_CONTAINER = "approvalGroupRelationGridContainer";
        this.APPROVAL_GROUP_RELATION_GRID_GENERIC_NAME = "approvalGroupRelationGridGenericName";

        //PROJECT_TO_PLAN_APPROVAL
        this.PROJECT_TO_PLAN_APPROVAL_GRID_CONTAINER = "projectToPlanApprovalGridContainer";
        this.PROJECT_TO_PLAN_APPROVAL_GRID_GENERIC_NAME = "projectToPlanApprovalGridGenericName";

        //Operation to Common Relation
        this.OPERATION_TO_COMMON_LIST_GRID_CONTAINER = "operationToCommonListGridContainer";
        this.OPERATION_TO_COMMON_LIST_GENERIC_NAME = "operationToCommonList";
        this.OPERATION_TO_COMMON_CRITERIA_GRID_CONTAINER = "operationToCommonCriteriaGridContainer";
        this.OPERATION_TO_COMMON_CRITERIA_GENERIC_NAME = "operationToCommonCriteria";

        //Part Group To Common Relation
        this.PART_GROUP_TO_COMMON_LIST_GRID_CONTAINER = "partGroupToCommonListGridContainer";
        this.PART_GROUP_TO_COMMON_LIST_GENERIC_NAME = "partGroupToCommonList";
        this.PART_GROUP_TO_COMMON_CRITERIA_GRID_CONTAINER = "partGroupToCommonCriteriaGridContainer";
        this.PART_GROUP_TO_COMMON_CRITERIA_GENERIC_NAME = "partGroupToCommonCriteria";

        //Commodity to Common Relation
        this.IP_COMMODITY_LIST_GRID_CONTAINER = "ipCommodityListGridContainer";
        this.IP_COMMODITY_LIST_GENERIC_NAME = "ipCommodityListGenericName";
        this.IP_COMMODITY_TO_COMMON_CRIT_GRID_CONTAINER = "ipCommodityToCommonCriteriaGridContainer";
        this.IP_COMMODITY_TO_COMMON_CRIT_GRID_GENERIC_NAME = "ipCommodityToCommonCriteriaGenericName";

        //Process to Common Relation
        this.PROCESS_TO_COMMON_LIST_GRID_CONTAINER = "processToCommonListGridContainer";
        this.PROCESS_TO_COMMON_LIST_GENERIC_NAME = "processToCommonList";
        this.PROCESS_TO_COMMON_CRITERIA_GRID_CONTAINER = "processToCommonCriteriaGridContainer";
        this.PROCESS_TO_COMMON_CRITERIA_GENERIC_NAME = "processToCommonCriteria";

        // nonconformance
        this.NONCONFORMANCE_ACTION_HISTORY_GRID_CONTAINER = "ncActionHistoryGridContainer";
        this.NONCONFORMANCE_ACTION_HISTORY_GENERIC_NAME = "ncActionHistoryGenericName";

        // specificCriteria
        this.SPECIFIC_CRITERIA_LIST_GRID_CONTAINER = "specificCriteriaListGridContainer";
        this.SPECIFIC_CRITERIA_LIST_GENERIC_NAME = "specificCriteriaList";
        this.SPECIFIC_CRITERIA_HISTORY_LIST_GRID_CONTAINER = "specificCriteriaHistoryListGridContainer";
        this.SPECIFIC_CRITERIA_HISTORY_LIST_GENERIC_NAME = "specificCriteriaHistoryList";
        this.SPEC_CRIT_WIZ_LIST_GRID_CONTAINER = "specCritWizListGridContainer" ;
        this.SPEC_CRIT_WIZ_LIST_GENERIC_NAME = "specCritWizListGenericName";
        this.NEW_SPEC_CRIT_WIZ_LIST_GRID_CONTAINER = "newSpecCritGridContainer";
        this.NEW_SPEC_CRIT_WIZ_LIST_GENERIC_NAME = "newSpecCritGenericName";
        this.PREV_SPEC_CRIT_WIZ_LIST_GRID_CONTAINER = "prevSpecCritGridContainer";
        this.PREV_SPEC_CRIT_WIZ_LIST_GENERIC_NAME = "prevSpecCritGenericName";
        this.SPECIFIC_CRITERIA_USAGE_LIST_GRID_CONTAINER = "specificCriteriaUsageListGridContainer";
        this.SPECIFIC_CRITERIA_USAGE_LIST_GENERIC_NAME = "specificCriteriaUsageList";
        this.REQUIRED_TOOLS_GRID_CONTAINER = "requiredToolsGridContainer";
        this.REQUIRED_TOOLS_GENERIC_NAME = "requiredToolsGenericName";

        // RI Specific Criteria
        this.RI_SPECIFIC_CRITERIA_LIST_GRID_CONTAINER = "riSpecificCriteriaListGridContainer";
        this.RI_SPECIFIC_CRITERIA_LIST_GENERIC_NAME = "riSpecificCriteriaList";
        this.RI_SPECIFIC_CRITERIA_HISTORY_LIST_GRID_CONTAINER = "riSpecificCriteriaHistoryListGridContainer";
        this.RI_SPECIFIC_CRITERIA_HISTORY_LIST_GENERIC_NAME = "riSpecificCriteriaHistoryList";
        this.RI_SPECIFIC_CRITERIA_USAGE_LIST_GRID_CONTAINER = "riSpecificCriteriaUsageListContainer";
        this.RI_SPECIFIC_CRITERIA_USAGE_LIST_GENERIC_NAME = "riSpecificCriteriaUsageList";

        // RI Warning Recipient
        this.RI_WARNING_RECIPIENT_GRID_CONTAINER = "riWarningRecipientGridContainer";
        this.RI_WARNING_RECIPIENT_GENERIC_NAME = "riWarningRecipientGenericName";

        //Specific Instruction
        this.SPECIFIC_INSTRUCTION_LIST_GRID_CONTAINER = "specificInstructionListGridContainer";
        this.SPECIFIC_INSTRUCTION_LIST_GENERIC_NAME = "specificInstructionList";
        this.SPECIFIC_INSTRUCTION_AUDIT_TRAIL_CONTAINER = "specificInstructionAuditTrailContainer";
        this.SPECIFIC_INSTRUCTION_AUDIT_TRAIL_GENERIC_NAME = "specificInstructionDetails";

        //Title Occupation
        this.TITLE_OCCUPATION_LIST_GRID_CONTAINER = "specificInstructionListGridContainer";
        this.TITLE_OCCUPATION_LIST_GENERIC_NAME = "specificInstructionList";
        this.TITLE_OCCUPATION_AUDIT_TRAIL_CONTAINER = "specificInstructionAuditTrailContainer";
        this.TITLE_OCCUPATION_AUDIT_TRAIL_GENERIC_NAME = "specificInstructionDetails";

        //LoginId
        this.ACCESS_CONTROL_LOGIN_ID_LIST_GRID_CONTAINER = "accessControlLoginIdListGridContainer";
        this.ACCESS_CONTROL_LOGIN_ID_LIST_GENERIC_NAME = "accessControlLoginIdListGenericName";
        this.LOGIN_ID_COUNTRY_CODE_LIST_GRID_CONTAINER = "loginIdCountryCodeListGridContainer";
        this.LOGIN_ID_COUNTRY_CODE_LIST_GENERIC_NAME = "loginIdCountryCodeList";
        this.LOGIN_ID_ASSOCIATION_LIST_GRID_CONTAINER = "loginIdAssociationistGridContainer";
        this.LOGIN_ID_ASSOCIATION_LIST_GENERIC_NAME = "loginIdAssociationList";
        this.LOGIN_ID_COUNTRY_CODE_AUDIT_TRAIL_LIST_GRID_CONTAINER = "loginIdCountryCodeAuditTrailListGridContainer";
        this.LOGIN_ID_COUNTRY_CODE_AUDIT_TRAIL_LIST_GENERIC_NAME = "loginIdCountryCodeAuditTrailList";
        this.LOGIN_ID_ASSOCIATION_AUDIT_TRAIL_LIST_GRID_CONTAINER = "loginIdAssociationAuditTrailListGridContainer";
        this.LOGIN_ID_ASSOCIATION_AUDIT_TRAIL_LIST_GENERIC_NAME = "loginIdAssociationAuditTrailList";
        this.LOGIN_ID_AUDIT_TRAIL_LIST_GRID_CONTAINER = "loginIdAuditTrailListGridContainer";
        this.LOGIN_ID_AUDIT_TRAIL_LIST_GENERIC_NAME = "loginIdAuditTrailList";
        this.CURRENT_BUSINESS_UNIT_AUDIT_TRAIL_LIST_GRID_CONTAINER = "currentBusinessUnitAuditTrailListGridContainer";
        this.CURRENT_BUSINESS_UNIT_AUDIT_TRAIL_LIST_GENERIC_NAME = "currentBusinessUnitAuditTrailList";
        this.ALL_BUSINESS_UNIT_LIST_GRID_CONTAINER = "allBusinessUnitListGridContainer";
        this.ALL_BUSINESS_UNIT_LIST_GRID_GENERIC_NAME = "allBusinessUnitListGridGenericName";
        this.LOGIN_ID_SECURITY_GROUP_LIST_GRID_CONTAINER = "loginIdSecurityGroupListGridContainer";
        this.LOGIN_ID_SECURITY_GROUP_LIST_GENERIC_NAME = "loginIdSecurityGroupList";
        this.SECURITY_GROUP_AUDIT_TRAIL_GRID_CONTAINER = "securityGroupAuditTrailGridContainer";
        this.SECURITY_GROUP_AUDIT_TRAIL_GENERIC_NAME = "securityGroupAuditTrail";
        this.ACCESS_CONTROL_LOGIN_ID_LIST_PIVOT_CONTAINER = 'acLoginIdListPivotContainer';
        this.ACCESS_CONTROL_LOGIN_ID_LIST_PIVOT_GENERIC_NAME = 'acLoginIdListPivotGenericName';

        //supplierAccess
        this.LOGIN_ID_SUPPLIER_ACCESS_GRID_CONTAINER = "loginIdSupplierAccessGridContainer";
        this.LOGIN_ID_SUPPLIER_ACCESS_GENERIC_NAME = "loginIdSupplierAccessGenericName";
        this.LOGIN_ID_SUPPLIER_HISTORY_GRID_CONTAINER = "loginIdSupplierHistoryGridContainer";
        this.LOGIN_ID_SUPPLIER_HISTORY_GENERIC_NAME = "loginIdSupplierHistoryGenericName";
        this.LOGIN_ID_ALL_BUSINESS_UNITS_GRID_CONTAINER = "loginIdSupplierAllBusinessUnitsGridContainer";
        this.LOGIN_ID_ALL_BUSINESS_UNITS_GENERIC_NAME = "loginIdSupplierAllBusinessUnitsGenericName";

        //projectAccess
        this.LOGIN_ID_PROJECT_ACCESS_GRID_CONTAINER = "loginIdProjectAccessGridContainer";
        this.LOGIN_ID_PROJECT_ACCESS_GENERIC_NAME = "loginIdProjectAccessGenericName";
        this.LOGIN_ID_PROJECT_HISTORY_GRID_CONTAINER = "loginIdProjectHistoryGridContainer";
        this.LOGIN_ID_PROJECT_HISTORY_GENERIC_NAME = "loginIdProjectHistoryGenericName";
        this.LOGIN_ID_PROJECT_ALL_BUSINESS_UNITS_GRID_CONTAINER = "loginIdProjectAllBusinessUnitsGridContainer";
        this.LOGIN_ID_PROJECT_ALL_BUSINESS_UNITS_GENERIC_NAME = "loginIdProjectAllBusinessUnitsGenericName";

        // program code access

        this.LOGIN_ID_PROGRAM_CODE_ACCESS_GRID_CONTAINER = "loginIdProgramCodeAccessGridContainer";
        this.LOGIN_ID_PROGRAM_CODE_ACCESS_GENERIC_NAME = "loginIdProgramCodeAccessGenericName";
        this.LOGIN_ID_PROGRAM_CODE_HISTORY_GRID_CONTAINER = "loginIdProgramCodeHistoryGridContainer";
        this.LOGIN_ID_PROGRAM_CODE_HISTORY_GENERIC_NAME = "loginIdProgramCodeHistoryGenericName";
        this.LOGIN_ID_PROGRAM_CODE_ALL_BUSINESS_UNITS_GRID_CONTAINER = "loginIdProgramCodeAllBusinessUnitsGridContainer";
        this.LOGIN_ID_PROGRAM_CODE_ALL_BUSINESS_UNITS_GENERIC_NAME = "loginIdProgramCodeAllBusinessUnitsGenericName";

        //Security Group List
        this.SECURITY_GROUP_LIST_GRID_CONTAINER = "securityGroupListGridContainer";
        this.SECURITY_GROUP_LIST_GENERIC_NAME = "securityGroupList";

        //Menu Item Access List
        this.MENU_ITEM_ACCESS_GRID_CONTAINER = "menuItemAccessListGridContainer";
        this.MENU_ITEM_ACCESS_GENERIC_NAME = "menuItemAccessList";

        // IP Common Criteria
        this.IP_COMMON_CRITERIA_LIST_GRID_CONTAINER = "ipCommonCriteriaListGridContainer";
        this.IP_COMMON_CRITERIA_LIST_GENERIC_NAME = "ipCommonCriteriaList";
        this.IP_COMMON_CRITERIA_HISTORY_LIST_GRID_CONTAINER = "ipCommonCriteriaHistoryListGridContainer";
        this.IP_COMMON_CRITERIA_HISTORY_LIST_GENERIC_NAME = "ipCommonCriteriaHistoryList";

        // AM Common Criteria
        this.AM_COMMON_CRITERIA_LIST_GRID_CONTAINER = "amCommonCriteriaListGridContainer";
        this.AM_COMMON_CRITERIA_LIST_GENERIC_NAME = "amCommonCriteriaList";
        this.AM_COMMON_CRITERIA_HISTORY_LIST_GRID_CONTAINER = "amCommonCriteriaHistoryListGridContainer";
        this.AM_COMMON_CRITERIA_HISTORY_LIST_GENERIC_NAME = "amCommonCriteriaHistoryList";

        // AM Specific Criteria
        this.AM_SPECIFIC_CRITERIA_LIST_GRID_CONTAINER = "amSpecificCriteriaListGridContainer";
        this.AM_SPECIFIC_CRITERIA_LIST_GENERIC_NAME = "amSpecificCriteriaList";
        this.AM_SPECIFIC_CRITERIA_HISTORY_LIST_GRID_CONTAINER = "amSpecificCriteriaHistoryListGridContainer";
        this.AM_SPECIFIC_CRITERIA_HISTORY_LIST_GENERIC_NAME = "amSpecificCriteriaHistoryListGenericname";
        this.AM_SPECIFIC_CRITERIA_HISTORY_LIST_GENERIC_NAME = "amSpecificCriteriaHistoryList";

        //NC Type
        this.NC_TYPE_LIST_GRID_CONTAINER = "ncTypeListGridContainer";
        this.NC_TYPE_LIST_GRID_GENERIC_NAME = "ncTypeList";
        this.NC_TYPE_HISTORY_LIST_GRID_CONTAINER = "ncTypeHistoryListGridContainer";
        this.NC_TYPE_HISTORY_LIST_GRID_GENERIC_NAME = "ncTypeHistoryListGeneraicName";
        this.APPROVAL_GROUP_NC_TYPE_LIST_GRID_CONTAINER = "approvalGroupNcTypeListGridContainer";
        this.APPROVAL_GROUP_NC_TYPE_LIST_GRID_GENERIC_NAME = "approvalGroupNcTypeListGeneraicName";
        this.PROCESS_REPORT_NC_TYPE_LIST_GRID_CONTAINER = "processReportNcTypeListGridContainer";
        this.PROCESS_REPORT_NC_TYPE_LIST_GRID_GENERIC_NAME = "processReportNcTypeListGeneraicName";
        this.TASK_PLAN_TEMPLATE_NC_TYPE_LIST_GRID_CONTAINER = "taskPlanTemplateNcTypeListGridContainer";
        this.TASK_PLAN_TEMPLATE_NC_TYPE_LIST_GRID_GENERIC_NAME = "taskPlanTemplateNcTypeListGridGenericName";
        this.CAUSE_CODE_NC_TYPE_LIST_GRID_CONTAINER = "ncTypeCauseCodeRelationListGridContainer";
        this.CAUSE_CODE_NC_TYPE_LIST_GRID_GENERIC_NAME = "ncTypeCauseCodeRelationListGeneraicName";
        this.DEFECT_CODE_NC_TYPE_LIST_GRID_CONTAINER = "ncTypeDefectCodeRelationListGridContainer";
        this.DEFECT_CODE_NC_TYPE_LIST_GRID_GENERIC_NAME = "ncTypeDefectCodeRelationListGeneraicName";
        this.DISP_CODE_NC_TYPE_LIST_GRID_CONTAINER = "ncTypeDispCodeRelationListGridContainer";
        this.DISP_CODE_NC_TYPE_LIST_GRID_GENERIC_NAME = "ncTypeDispCodeRelationListGeneraicName";
        this.TASK_PLAN_TEMPLATE_UPPER_GRID_CONTAINER = "taskPlanTemplateUpperGridContainer";
        this.TASK_PLAN_TEMPLATE_LOWER_GRID_CONTAINER = "taskPlanTemplateLowerGridContainer";
        this.NC_TRACEABLE_HISTORY_GRID_CONTAINER = "ncTraceableHistoryGridContainer";
        this.NC_TRACEABLE_HISTORY_GRID_GENERIC_NAME = "ncTraceableHistoryGenericName";
        this.CA_TYPE_NC_TYPE_LIST_GRID_CONTAINER = "ncTypeSetupCaTypeRelationGridContainer";
        this.CA_TYPE_NC_TYPE_LIST_GRID_GENERIC_NAME = "ncTypeSetupCaTypeRelationGenericName";

        // NC Pivot Grid
        this.NC_LIST_PIVOT_CONTAINER = 'ncListPivotContainer';
        this.NC_LIST_PIVOT_GENERIC_NAME = 'ncListPivotGenericName';
        this.NC_SERIAL_LIST_GRID_CONTAINER = 'ncSerialListGridContainer';
        this.NC_SERIAL_LIST_GRID_GENERIC_NAME = "ncSerialList";

        //Item Master
        this.ITEM_MASTER_LIST_GRID_CONTAINER = "itemMasterListGridContainer";
        this.ITEM_MASTER_LIST_GENERIC_NAME = "itemMasterListGenericName";
        this.OPPORTUNITY_COUNT_LIST_GRID_CONTAINER = "opportunityCountListGridContainer";
        this.OPPORTUNITY_COUNT_LIST_GENERIC_NAME = "opportunityCountListGenericName";
        this.ALTERNATE_PARTS_LIST_GRID_CONTAINER = "alternatePartsListGridContainer";
        this.ALTERNATE_PARTS_LIST_GENERIC_NAME = "alternatePartsListGenericName";
        this.RELATED_SEGMENTS_LIST_GRID_CONTAINER = "relatedSegmentListGridContainer";
        this.RELATED_SEGMENTS_LIST_GENERIC_NAME = "relatedSegmentListGenericName";
        this.ITEM_MASTER_CONTROL_LIST_GRID_CONTAINER = "itemMasterControlListGridContainer";
        this.ITEM_MASTER_CONTROL_LIST_GENERIC_NAME = "itemMasterControlListGenericName";
        this.ITEM_MASTER_CONTROL_AUDIT_LIST_GRID_CONTAINER = "itemMasterControlAuditListGridContainer";
        this.ITEM_MASTER_CONTROL__AUDIT_LIST_GENERIC_NAME = "itemMasterControlAuditListGenericName";
        this.UPDATE_TC_BOM_GRID_CONTAINER = "updateTcBomGridContainer";
        this.UPDATE_TC_BOM_GRID_GENERIC_NAME = "updateTcBomGridGenericName";
        /** DM VIEWER GRID CONFIG */
        this.DV_LIST_GRID_CONTAINER = "dvListGridContainer";
        this.DV_LIST_GENERIC_NAME = "dvListGenericName";

        /** DM VIEWER GRID CONFIG */
        this.DV_RELDOC_LIST_GRID_CONTAINER = "dvRelDocListGridContainer";
        this.DV_RELDOC_LIST_GENERIC_NAME = "dvRelDocListGenericName";

        //Security Group Maintenance
        this.AC_SECURITY_GROUP_GRID_CONTAINER = "acSecurityGroupGridContainer";
        this.AC_SECURITY_GROUP_GRID_GENERIC_NAME = "acSecurityGroupList";

        // Code Maintenance
        this.DEPARTMENT_LIST_GRID_CONTAINER = "CodeMaintenanceDepartmentListGridContainer";
        this.DEPARTMENT_LIST_GENERIC_NAME = "CodeMaintenanceDepartmentList";
        this.SUBSCRIPTION_IDENTIFIER_LIST_GRID_CONTAINER = "CodeMaintenanceSubscriptionIdentifierGridContainer";
        this.SUBSCRIPTION_IDENTIFIER_LIST_GENERIC_NAME = "CodeMaintenanceSubscriptionIdentifier";
        this.WORK_SHIFT_LIST_GRID_CONTAINER = "CodeMaintenanceWorkShiftGridContainer";
        this.WORK_SHIFT_LIST_GENERIC_NAME = "CodeMaintenanceWorkShift";
        this.COUNTRY_CODE_GRID_CONTAINER = "countryCodeGridContainer";
        this.COUNTRY_CODE_GRID_GENERIC_NAME = "countryCodeGridGenericName";
        this.ASSET_FAMILY_GRID_CONTAINER = "assetFamilyGridContainer";
        this.ASSET_FAMILY_GRID_GENERIC_NAME = "assetFamilyGridGenericName";
        this.RECORD_LOCK_LIST_GRID_CONTAINER = "recordLockListGridData";
        this.RECORD_LOCK_LIST_GRID_GENERIC_NAME = "recordLockListGridGenericName";
        this.WAREHOUSE_LIST_GRID_CONTAINER = "masterDataWarehouseListGridData";
        this.WAREHOUSE_LIST_GENERIC_NAME = "masterDataWarehouseListGenericName";
        this.WAREHOUSE_PART_NUMBER_LIST_GRID_CONTAINER = "wareHousePartNumberRelationGridContainer";
        this.WAREHOUSE_PART_NUMBER_LIST_GENERIC_NAME = "wareHousePartNumberRelationGenericName";
        this.FACTORY_CODE_LIST_GRID_CONTAINER = "factoryCodeListGridContainer";
        this.FACTORY_CODE_LIST_GENERIC_NAME = "factoryCodeListGenericName";
        this.FACTORY_TO_DEFECT_REL_LIST_GRID_CONTAINER = "factoryToDefectRelListGridContainer";
        this.FACTORY_TO_DEFECT_REL_LIST_GRID_GENERIC_NAME = "factoryToDefectRelListGridGenericName";
        this.FACTORY_TO_OPERATION_REL_LIST_GRID_CONTAINER = "factoryToOperationRelListGridContainer";
        this.FACTORY_TO_OPERATION_REL_LIST_GRID_GENERIC_NAME = "factoryToOperationRelListGridGenericName";
        this.DEFECT_TO_FACTORY_REL_LIST_GRID_CONTAINER = "defectToFactoryRelListGridContainer";
        this.DEFECT_TO_FACTORY_REL_LIST_GRID_GENERIC_NAME = "defectToFactoryRelListGridGenericName";
        this.COMMODITY_CODE_LIST_GRID_CONTAINER = "commodityCodeListGridContainer";
        this.COMMODITY_CODE_LIST_GENERIC_NAME = "commodityCodeListGenericName";
        this.PART_GROUP_LIST_GRID_CONTAINER = "partGroupListGridContainer";
        this.PART_GROUP_LIST_GENERIC_NAME = "partGroupListGenericName";
        this.COMMODITY_CODE_LOGIN_ID_RELATION_LIST_GRID_CONTAINER = "commodityCodeLoginIdRelationListGridContainer";
        this.COMMODITY_CODE_LOGIN_ID_RELATION_LIST_GENERIC_NAME = "commodityCodeLoginIdRelationListGenericName";
        this.COMMODITY_CODE_CLAUSE_CODE_RELATION_LIST_GRID_CONTAINER = "commodityCodeClauseCodeRelationListGridContainer";
        this.COMMODITY_CODE_CLAUSE_CODE_RELATION_LIST_GENERIC_NAME = "commodityCodeClauseCodeRelationListGenericName";
        this.PART_GROUP_CLAUSE_CODE_RELATION_LIST_GRID_CONTAINER = "partGroupClauseCodeRelationListGridContainer";
        this.PART_GROUP_CLAUSE_CODE_RELATION_LIST_GENERIC_NAME = "partGroupClauseCodeRelationListGenericName";
        this.LOCATION_CODE_BIN_LOCATION_GRID_CONTAINER = "locationCodeBinLocationGridContainer";
        this.LOCATION_CODE_BIN_LOCATION_GENERIC_NAME = "locationCodeBinLocationGenericName";
        this.EXPORT_CLASSIFICATION_LIST_GRID_CONTAINER = "CodeMaintenanceExportClassificationGridContainer";
        this.EXPORT_CLASSIFICATION_LIST_GENERIC_NAME = "CodeMaintenanceExportClassification";
        this.MOTD_LIST_GRID_CONTAINER = "motdListGridContainer";
        this.MOTD_LIST_GRID_GENERIC_NAME = "motdListGridGenericName";
        this.TM_SCHEDULING_LIST_GENERIC_NAME = "tmSchedulingListGenericName";

        this.SFE_WORK_ORDER_PRIORITY_GRID_CONTAINER = "sfeWorkOrderPriorityGridContainer";
        this.SFE_WORK_ORDER_PRIORITY_GRID_GENERIC_NAME = "sfeWorkOrderPriorityGridGenericName";

        this.WORK_CENTER_LIST_GRID_CONTAINER = "workCenteredGridContainer";
        this.WORK_CENTER_LIST_GENERIC_NAME = "workCenterdGenericName";
        this.CUSTOMER_MASTER_LIST_GENERIC_NAME = "customerMasterListGenericName";
        this.CUSTOMER_MASTER_LIST_GRID_CONTAINER = "customerMasterListConteiner";

        //Approval Group Maintenance
        this.APPROVAL_GROUP_LIST_GRID_CONTAINER = "approvalGroupListGridContainer";
        this.APPROVAL_GROUP_LIST_GENERIC_NAME = "approvalGroupList";

        //Work Order Maintenance
        this.WO_OPERATION_STEP_GRID_CONTAINER = "woOperationStepGridContainer";
        this.WO_OPERATION_STEP_GRID_GENERIC_NAME = "woOperationStepList";

        // AC Business Unit Setup
        this.BUSINESS_UNIT_LIST_GRID_CONTAINER = "businessUnitSetupListGridContainer";
        this.BUSINESS_UNIT_LIST_GENERIC_NAME = "businessUnitSetupGenericName";

        // Export License
        this.COUNTRY_CODE_EXPORT_REL_LIST_GRID_CONTAINER = "countryCodeExportRelListGridContainer";
        this.COUNTRY_CODE_EXPORT_REL_LIST_GRID_GENERIC_NAME = "countryCodeExportRelListGridGenericName";
        this.LOGIN_ID_EXPORT_REL_LIST_GRID_CONTAINER = "loginIdExportRelListGridContainer";
        this.LOGIN_ID_EXPORT_REL_LIST_GRID_GENERIC_NAME = "loginIdExportRelListGridGenericName";
        this.PN_EXPORT_REL_LIST_GRID_CONTAINER = "pnExportRelListGridContainer";
        this.PN_EXPORT_REL_LIST_GRID_GENERIC_NAME = "pnExportRelListGridGenericName";
        this.LOWER_PN_EXPORT_REL_LIST_GRID_CONTAINER = "lowerPnExportRelListGridContainer";
        this.LOWER_PN_EXPORT_REL_LIST_GRID_GENERIC_NAME = "lowerPnExportRelListGridGenericName";
        this.EXPORT_LICENSE_LIST_GRID_GENERIC_NAME = 'exportLicenseListGridGenericName';
        this.EXPORT_LICENSE_LIST_GRID_CONTAINER = 'exortLicenseListGridContainer';

        //Message Dialog Box
        this.MESSAGE_DIALOG_BOX = {
            "YES":            "Yes",
            "NO":             "No",
            "CANCEL":         "CANCEL",
            "OK":             "Ok",
            "YESNO":          "YesNo",
            "YESNOCANCEL":    "YesNoCancel",
            "OKCANCEL":       "OkCancel",
            "WIPE":           "Wipe",
            "KEEP":           "Keep",
            "WIPEKEEPCANCEL": "WipeKeepCancel"
        };

        //Ca Type List
        this.CA_TYPE_LIST_GRID_CONTAINER = "caTypeListGridContainer";
        this.CA_TYPE_LIST_GRID_GENERIC_NAME = "caTypeListGridGenericName";

        //CA Type Approval Group Relation
        this.CA_TYPE_REL_APPROVAL_GROUP_LIST_GRID_CONTAINER = "caTypeRelApprovalGroupGridContainer";
        this.CA_TYPE_REL_APPROVAL_GROUP_LIST_GRID_GENERIC_NAME = "caTypeRelApprovalGroupGridGenericName";

        //CA Type Category Code Relation
        this.CA_TYPE_REL_CATEGORY_CODE_LIST_GRID_CONTAINER = "caTypeRelCategoryCodeGridContainer";
        this.CA_TYPE_REL_CATEGORY_CODE_LIST_GRID_GENERIC_NAME = "caTypeRelCategoryCodeGridGenericName";

        // CA Type Cause Code Relation
        this.CA_TYPE_REL_CAUSE_CODE_LIST_GRID_CONTAINER = "caTypeRelCauseCodeGridContainer";
        this.CA_TYPE_REL_CAUSE_CODE_LIST_GRID_GENERIC_NAME = "caTypeRelCauseCodeGridGenericName";

        this.CA_TYPE_REL_STANDARD_TEXT_LIST_GRID_CONTAINER = "caTypeRelStandardTextGridContainer";
        this.CA_TYPE_REL_STANDARD_TEXT_LIST_GRID_GENERIC_NAME = "caTypeRelStandardTextGridGenericName";

        //CA Process Report Type
        this.CA_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER = "caProcessReportTypeListGridContainer";
        this.CA_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME = "caProcessReportTypeListGridGenericName";

        //CA Void Grid
        this.CA_VOID_GRID_CONTAINER = "caVoidGridContainer";
        this.CA_VOID_GRID_GENERIC_NAME = "caVoidGridGenericName";

        //Am Type List
        this.AM_TYPE_LIST_GRID_CONTAINER = "amTypeListGridContainer";
        this.AM_TYPE_LIST_GRID_GENERIC_NAME = "amTypeListGridGenericName";
        this.AM_TYPE_HISTORY_GRID_CONTAINER = "amTypeHistoryGridContainer";
        this.AM_TYPE_HISTORY_GRID_GENERIC_NAME = "amTypeHistoryGridGenericName";

        //Am Type CA Type Rel
        this.AM_TYPE_CA_TYPE_REL_GRID_CONTAINER = "amTypeCATypeRelGridContainer";
        this.AM_TYPE_CA_TYPE_REL_GRID_GENERIC_NAME = "amTypeCATypeRelGridGenericName";

        // Receiving Inspection
        this.RECEIVING_INSPECTION_LIST_GRID_CONTAINER = "receivingInspectionGridContainer";
        this.RECEIVING_INSPECTION_LIST_GENERIC_NAME = "receivingInspectionGridGenericName";
        this.RECEIVING_INSPECTION_LIST_ASSIGN_CONTAINER = "receivingInspectionAssignContainer";
        this.RECEIVING_INSPECTION_CRITERIA_LIST_GRID_CONTAINER = "receivingInspectionCriteriaGridContainer";
        this.RECEIVING_INSPECTION_CRITERIA_LIST_GENERIC_NAME = "receivingInspectionCriteriaGridGenericName";
        this.RI_NON_TRACEABLE_RESULT_LIST_GRID_CONTAINER = "RINonTraceableResultListGridContainer";
        this.RI_NON_TRACEABLE_RESULT_LIST_GENERIC_NAME = "RINonTraceableResultListGridGenericName";
        this.RI_TRACEABLE_RESULT_LIST_GRID_CONTAINER = "RITraceableResultListGridContainer";
        this.RI_TRACEABLE_RESULT_LIST_GENERIC_NAME = "RITraceableResultListGridGenericName";
        this.RI_FAI_COMPLETE_SERIAL_GRID_CONTAINER = "RIFAICompleteSerialListGridContrainer";
        this.RI_FAI_COMP_TRACE_GRID_CONTAINER = "RIFAICompTraceGridContainer";
        this.RI_FAI_COMP_ASSIGNED__GRID_CONTAINER = "RIFAICompAssignedGridContainer";
        this.RI_ADD_REMOVE_SERIAL_NUMBER_GRID_CONTAINER = "RIAddRemoveSerialNumberGridContainer";
        this.RI_COMMON_CRIT_LIST_GRID_CONTAINER = "riCommonCriteriaListGridContainer";
        this.RI_COMMON_CRIT_LIST_GENERIC_NAME = "riCommonCriteriaListGenericName";
        this.RI_COMMON_CRITERIA_HISTORY_LIST_GRID_CONTAINER = "riCommonCriteriaHistListGridContainer";
        this.RI_COMMON_CRITERIA_HISTORY_LIST_GENERIC_NAME = "riCommonCriteriaHistListGenericName";
        this.RI_COMMON_COMMODITY_REL_LIST_GRID_CONTAINER = "riCommonCommodityRelListGridContainer";
        this.RI_COMMON_COMMODITY_REL_LIST_GENERIC_NAME = "riCommonCommodityRelListGenericName";
        this.RI_COMMON_PART_GROUP_REL_LIST_GRID_CONTAINER = "riCommonPartGroupRelListGridContainer";
        this.RI_COMMON_PART_GROUP_REL_LIST_GENERIC_NAME = "riCommonPartGroupRelListGenericName";
        this.RI_COMMON_CLAUSE_REL_LIST_GRID_CONTAINER = "riCommonClauseRelListGridContainer";
        this.RI_COMMON_CLAUSE_REL_LIST_GENERIC_NAME = "riCommonClauseRelListGenericName";
        this.RI_ADD_REMOVE_TRACEABILITY_GRID_CONTAINER = 'RIAddRemoveTraceabilityGridContainer';
        this.RI_ADD_REMOVE_TRACEABILITY_SERIALIZED_GENERIC_NAME = 'RIAddRemoveTraceabilityGridGenericNameSerialized';
        this.RI_ADD_REMOVE_TRACEABILITY_NONSERIALIZED_GENERIC_NAME = 'RIAddRemoveTraceabilityGridGenericNameNonSerialized';
        this.RECEIVING_INSPECTION_CRITERIA_RECORD_TOOL_GRID_CONTAINER = "receivingInspectionCriteriaRecordToolGridContainer";
        this.RECEIVING_INSPECTION_CRITERIA_FAI_GRID_CONTAINER = "receivingInspectionCriteriaFaiDetailsGridContainer";
        this.RI_HISTORY_LIST_GRID_CONTAINER = "RIHistoryListGridContainer";
        this.RI_PURCHASING_DETAILS_GRID_CONTAINER = "RiPurchasingDetailsListGridContainer";
        this.RI_NC_HISTORY_LIST_GRID_CONTAINER = "RiNcHistoryListGridContainer";
        this.RI_MODIFY_KEY_DATA_GRID_CONTAINER = "RiModifyKeyDataListGridContainer";
        this.RI_MASTER_RELATION_LIST_GRID_CONTAINER = "riMasterRelationListGridContainer";
        this.RI_MASTER_RELATION_LIST_GENERIC_NAME = "riMasterRelationListGenericName";
        this.RI_MASTER_SAMPLING_LIST_GRID_CONTAINER = "riMasterRelationSamplingListGridContainer";
        this.RI_MASTER_SAMPLING_LIST_GRID_GENERIC_NAME = "riMasterRelationSamplingListGenericName";
        this.SKIP_LOT_HISTORY_LIST_GRID_CONTAINER = "skipLotHistoryListGridContainer";
        this.SKIP_LOT_HISTORY_LIST_GENERIC_NAME = "skipLotHistoryListGenericName";
        this.FIRST_RECEIPT_HISTORY_LIST_GRID_CONTAINER = "firstReceiptHistoryListContainer";
        this.FIRST_RECEIPT_HISTORY_LIST_GENERIC_NAME = "firstReceiptHistoryListGenericName";
        this.RI_MASTER_SAMPLING_HISTORY_LIST_GRID_CONTAINER = "riSamplingHistoryListContainer";
        this.RI_MASTER_SAMPLING_HISTORY_LIST_GENERIC_NAME = "riSamplingHistoryListGenericName";
        this.RI_PRINT_SERIAL_LABEL_GRID_CONTAINER = 'riPrintSerialLabelGridContainer';
        this.RI_PRINT_SERIAL_LABEL_GRID_GENERIC_NAME = 'riPrintSerialLabelGridGenericName';
        this.RI_INSPECT_LIST_PIVOT_CONTAINER = 'riInspectListPivotContainer';
        this.RI_INSPECT_LIST_PIVOT_GENERIC_NAME = 'riInspectListPivotGenericName';

        //TM
        this.TM_SKILL_LEVEL_LIST_GRID_CONTAINER = "tmSkillLevelListGridContainer";
        this.TM_SKILL_LEVEL_LIST_GENERIC_NAME = "tmSkillLevelListGenericName";
        this.TM_APPLICABLE_PROCEDURES_GRID_CONTAINER = "applicableProcListGridContainer";
        this.TM_APPLICABLE_GRID_GENERIC_NAME = "applicableProcListGenericName";
        this.PRE_REQ_SKILLS_LIST_GRID_CONTAINER = "preqSkillsReqListGridContainer";
        this.PRE_REQ_SKILL_LIST_GENERIC_NAME = "preqSkillsReqListGenericName";
        this.COUTRSE_TEMP_LIST_GRID_CONTAINER = "courseTempListGridContainer";
        this.COURSE_TEMP_LIST_GENERIC_NAME = "courseTempListGenericName";
        this.TM_PERSONNEL_TO_SKILL_REL_GRID_CONTAINER = "tmPersonnelToSkilRelGridContainer";
        this.TM_PERSONNEL_TO_SKILL_REL_LIST_GENERIC_NAME = "tmPersonnelToSkilRelGridGenericName";
        this.TM_SKILL_LEVEL_HISTORY_LIST_GRID_CONTAINER = "tmSkillLevelHistoryListGridContainer";
        this.TM_SKILL_LEVEL_HISTORY_LIST_GENERIC_NAME = "tmSkillLevelHistoryListGenericName";
        this.TM_SKILL_RELATION_BY_PERSONNEL_GRID_CONTAINER = "tmSkillRelationByPersonnelGridContainer";
        this.TM_SKILL_RELATION_BY_PERSONNEL_GRID_GENERIC_NAME = "tmSkillRelationByPersonnelGridGenericName";
        this.TM_TEST_RESULT_GRID_CONTAINER = "tmTestResultListGridContainer";
        this.TM_TEST_RESULT_GRID_GENERIC_NAME = "tmTestResultListGenericName";
        this.TM_EMP_TO_SKILL_HIST_GRID_CONTAINER = "tmEmpToSkillHistListGridContainer";
        this.TM_EMP_TO_SKILL_HIST_GRID_GENERIC_NAME = "tmEmpToSkillHistListGenericName";
        this.TM_CLASS_SCHEDULING_LIST_GRID_CONTAINER = "tmClassSchedulingListGridContainer";
        this.TM_PERSONNEL_MASTER_BU_GRID_CONTAINER = "tmPersonnelMasterBuGridContainer";
        this.TM_PERSONNEL_MASTER_BU_GRID_GENERIC_NAME = "tmPersonnelMasterBuGridGenericName";
        this.TM_PERSONNEL_MASTER_LIST_PIVOT_CONTAINER = 'tmPersonnelMasterListPivotContainer';
        this.TM_PERSONNEL_MASTER_LIST_PIVOT_GENERIC_NAME = 'tmPersonnelMasterListPivotGenericName';

        // RI Maintenance
        this.RI_MAINTENANCE_LIST_GRID_CONTAINER = "riMaintenanceGridContainer";
        this.RI_MAINTENANCE_LIST_GENERIC_NAME = "riMaintenanceGridGenericName";

        // RI Paramaters
        this.RI_PARAMS_REVISION_HISTORY_GRID_CONTAINER = "RIParamasRevisionHistoryGridContainer";
        this.RI_PARAMS_REVISION_HISTORY_GENERIC_NAME = "RIParamasRevisionHistoryGridGenericName";

        //RI Priority
        this.RI_PRIORITY_BY_PART_NUMBER_GRID_CONTAINER = "riPriorityByPartNumberGridContainer";
        this.RI_PRIORITY_BY_PART_NUMBER_GRID_GENERIC_NAME = "riPriorityByPartNumberGridGenericName";
        this.RI_PRIORITY_BY_PO_LINE_NUMBER_GRID_CONTAINER = "riPriorityByPoLineNumberGridContainer";
        this.RI_PRIORITY_BY_PO_LINE_NUMBER_GRID_GENERIC_NAME = "riPriorityByPoLineNumberGridGenericName";
        this.RI_PRIORITY_BY_PROJECT_GRID_CONTAINER = "riPriorityByProjectGridContainer";
        this.RI_PRIORITY_BY_PROJECT_GRID_GENERIC_NAME = "riPriorityByProjectGridGenericName";

        // Corrective Action
        this.CORRECTIVE_ACTION_ACTION_HISTORY_GRID_CONTAINER = "caActionHistoryGridContainer";
        this.CORRECTIVE_ACTION_ACTION_HISTORY_GENERIC_NAME = "caActionHistoryGenericName";
        this.CORRECTIVE_ACTION_ACTION_HISTORY_GENERIC_NAME = "this.caActionHistoryGenericName";

        // RI Priority by Inspection
        this.RI_PRIORITY_BY_INSPECTION_LIST_GRID_CONTAINER = "riPriorityByInspectionGridContainer";
        this.RI_PRIORITY_BY_INSPECTION_LIST_GENERIC_NAME = "riPriorityByInspectionGenericName";

        // asset action
        this.ASSET_STATUS_LIST_GENERIC_NAME = "assetStatusListGenericName";
        this.ASSET_STATUS_LIST_GRID_CONTAINER = "assetStatusGridContainer";

        // asset category action
        this.ASSET_CATEGORY_LIST_GENERIC_NAME = "assetCategoryListGenericName";
        this.ASSET_CATEGORY_LIST_GRID_CONTAINER = "assetCategoryGridContainer";

        // asset inventory action
        this.ASSET_INVENTORY_LIST_GENERIC_NAME = "assetInventoryListGenericName";
        this.ASSET_INVENTORY_LIST_GRID_CONTAINER = "assetInventoryGridContainer";

        // asset repair action
        this.ASSET_REPAIR_LIST_GENERIC_NAME = "assetRepairListGenericName";
        this.ASSET_REPAIR_LIST_GRID_CONTAINER = "assetRepairGridContainer";

        // asset repair action
        this.SAMPLE_ADJUST_GENERIC_NAME = "sampleAdjustListGenericName";
        this.SAMPLE_ADJUST_LIST_GRID_CONTAINER = "sampleAdjustGridContainer";

        // asset classification action
        this.ASSET_CLASSIFICATION_LIST_GENERIC_NAME = "assetClassificationListGenericName";
        this.ASSET_CLASSIFICATION_LIST_GRID_CONTAINER = "assetClassificationGridContainer";

        // asset classification action
        this.ASSET_CRITICALITY_LIST_GENERIC_NAME = "assetCriticalityListGenericName";
        this.ASSET_ASSET_CRITICALITY_LIST_GRID_CONTAINER = "assetCriticalityGridContainer";

        // asset limitation action
        this.ASSET_LIMITATION_LIST_GENERIC_NAME = "assetLimitationListGenericName";
        this.ASSET_LIMITATION_LIST_GRID_CONTAINER = "assetLimitationGridContainer";

        //Traceable BOM
        this.TRACEABLE_BOM_UPPER_LIST_GRID_CONTAINER = "traceableBOMUpperListGridContainer";
        this.TRACEABLE_BOM_UPPER_LIST_GRID_GENERIC_NAME = "traceableBOMUpperListGridGenericName";
        this.TRACEABLE_BOM_UPPER_HISTORY_GRID_CONTAINER = "traceableBOMUpperHistoryGridContainer";
        this.TRACEABLE_BOM_UPPER_HISTORY_GRID_GENERIC_NAME = "traceableBOMUpperHistoryGridGenericName";
        this.TRACEABLE_BOM_LOWER_REL_GRID_CONTAINER = "traceableBOMLowerRelGridContainer";
        this.TRACEABLE_BOM_LOWER_REL_GRID_GENERIC_NAME = "traceableBOMLowerRelGridGenericName";
        this.TRACEABLE_BOM_LOWER_HISTORY_GRID_CONTAINER = "traceableBOMLowerHistoryGridContainer";
        this.TRACEABLE_BOM_LOWER_HISTORY_GRID_GENERIC_NAME = "traceableBOMLowerHistoryGridGenericName";

        //RI Code Maint RI Clause
        this.RI_CLAUSE_LIST_GRID_CONTAINER = "riClauseGridContainer";
        this.RI_CLAUSE_LIST_GRID_GENERIC_NAME = "riClauseListGridGenericName";

        // MD Code Maintenance Action Code
        this.ACTION_LIST_GRID_CONTAINER = "actionGridContainer";
        this.ACTION_LIST_GRID_GENERIC_NAME = "actionListGridGenericName";

        //Finding Code
        this.FINDING_CODE_GRID_CONTAINER = "findingCodeGridContainer";
        this.FINDING_CODE_GRID_GENERIC_NAME = "findingCodeGridGenericName";

        //Part Criticality Code
        this.PART_CRITICALITY_CODE_GRID_CONTAINER = "partCriticalityCodeGridContainer";
        this.PART_CRITICALITY_CODE_GRID_GENERIC_NAME = "partCriticalityCodeGridGenericName";

        //Spc Parameters Revision History
        this.SPC_PARAMETERS_REVISION_HISTORY_GRID_CONTAINER = "spcParametersRevisionHistoryGridContainer";
        this.SPC_PARAMETERS_REVISION_HISTORY_GRID_GENERIC_NAME = "spcParametersRevisionHistoryGridGenericName";

        //Machine Code
        this.MACHINE_CODE_GRID_CONTAINER = "machineCodeGridContainer";
        this.MACHINE_CODE_GRID_GENERIC_NAME = "machineCodeGridGenericName";

        // asset Classification action
        this.ASSET_CLASSIFICATION_LIST_GENERIC_NAME = "assetClassificationListGenericName";
        this.ASSET_CLASSIFICATION_LIST_GRID_CONTAINER = "assetClassificationGridContainer";

        // federal Supply Classification action
        this.FEDERAL_SUPPLY_CLASSIFICATION_LIST_GENERIC_NAME = "federalSupplyClassificationListGenericName";
        this.FEDERAL_SUPPY_CLASSIFICATION_LIST_GRID_CONTAINER = "federalSupplyClassificationGridContainer";

        // federal Supply action
        this.FEDERAL_SUPPLY_CODE_LIST_GENERIC_NAME = "federalSupplyCodeListGenericName";
        this.FEDERAL_SUPPLY_CODE_LIST_GRID_CONTAINER = "federalSupplyCodeGridContainer";

        // industrial Security action
        this.INDUSTRIAL_SECURITY_CLASSIFICATION_LIST_GENERIC_NAME = "industrialSecurityListGenericName";
        this.INDUSTRIAL_SECURITY_CLASSIFICATION_LIST_GRID_CONTAINER = "industrialSecurityGridContainer";

        // interval type action
        this.INTERVAL_TYPE_LIST_GENERIC_NAME = "intervalTypeListGenericName";
        this.INTERVAL_TYPE_LIST_GRID_CONTAINER = "intervalTypeGridContainer";

        // procedure Code action
        this.PROCEDURE_CODE_LIST_GENERIC_NAME = "procedureCodeListGenericName";
        this.PROCEDURE_CODE_LIST_GRID_CONTAINER = "procedureCodeGridContainer";

        // Code Maint Work Order Type List
        this.WORK_ORDER_TYPE_LIST_GRID_CONTAINER = "workOrderTypeListGridContainer";
        this.WORK_ORDER_TYPE_LIST_GRID_GENERIC_NAME = "workOrderTypeListGridGenericName";

        // DM TYPE

        this.DM_TYPE_LIST_GRID_CONTAINER = "dmTypeListGridContainer";
        this.DM_TYPE_LIST_GRID_GENERIC_NAME = "dmTypeList";
        this.APPROVAL_GROUP_DM_TYPE_LIST_GRID_CONTAINER = "approvalGroupDMTypeListGridContainer";
        this.APPROVAL_GROUP_DM_TYPE_LIST_GRID_GENERIC_NAME = "approvalGroupDMTypeListGeneraicName";
        this.DM_TYPE_HISTORY_LIST_GRID_CONTAINER = "dmTypeHistoryListGridContainer";
        this.DM_TYPE_HISTORY_LIST_GRID_GENERIC_NAME = "dmTypeHistoryListGeneraicName";
        this.CATEGORY_DM_TYPE_LIST_GRID_CONTAINER = "dmcategoryTypeListGridContainer";
        this.CATEGORY_DM_TYPE_TYPE_LIST_GRID_GENERIC_NAME = "dmcategoryTypeListGridGenericName";
        this.TASK_CODE_GRID_CONTAINER = 'taskCodeGridContainer';
        this.TASK_CODE_GRID_GENERIC_NAME = 'taskCodeGridGenericName';

        // DM DOC LIST
        this.DM_DOC_LIST_GRID_CONTAINER = "dmListGridContainer";
        this.DM_DOC_LIST_GRID_GENERIC_NAME = "dmDocList";

        // repair action
        this.REPAIR_LIST_GENERIC_NAME = "repairListGenericName";
        this.REPAIR_LIST_GRID_CONTAINER = "repairGridContainer";

        // stock Room action
        this.STOCK_ROOM_LIST_GENERIC_NAME = "stockRoomListGenericName";
        this.STOCK_ROOM_LIST_GRID_CONTAINER = "stockRoomGridContainer";

        // stock Room Location action
        this.STOCK_ROOM_LOCATION_LIST_GENERIC_NAME = "stockRoomLocationListGenericName";
        this.STOCK_ROOM_LOCATION_LIST_GRID_CONTAINER = "stockRoomLocationGridContainer";

        // DM KEYWORD

        this.KEYWORD_LIST_GENERIC_NAME = "keywordListGridGenericName";
        this.KEYWORD_LIST_GRID_CONTAINER = "keywordListGridContainer";

        // Manufacturer Code maintenance
        this.MANUFACTURER_LIST_GRID_CONTAINER = "manufacturerCodeMaintenanceGridContainer";
        this.MANUFACTURER_LIST_GENERIC_NAME = "manufacturerCodeMaintenanceGridGenericName";

        // Project Code maintenance
        this.PROJECT_LIST_CODE_MAINTENANCE_GRID_CONTAINER = "projectCodeMaintenanceGridContainer";
        this.PROJECT_LIST_CODE_MAINTENANCE_GENERIC_NAME = "projectCodeMaintenanceGridGenericName";

        //CRITERIA CLASSIFICATION
        this.CRITERIA_CLASSIFICATION_GRID_CONTAINER = 'criteriaClassificationGridContainer';
        this.CRITERIA_CLASSIFICATION_GRID_GENERIC_NAME = 'criteriaClassificationGridGenericName';

        //CRITERIA STATUS
        this.CRITERIA_STATUS_GRID_CONTAINER = 'riCriteriaStatusGridContainer';
        this.CRITERIA_STATUS_GRID_GENERIC_NAME = 'riCriteriaStatusGridGenericName';
        this.CRITERIA_STATUS_AUDIT_TRAIL_GRID_CONTAINER = 'criteriaStatusAuditTrailGridContainer';
        this.CRITERIA_STATUS_AUDIT_TRAIL_GRID_GENERIC_NAME = 'criteriaStatusAuditTrailGridGenericName';

        //Standard Text
        this.STANDARD_TEXT_GRID_CONTAINER = 'standardTextGridContainer';
        this.STANDARD_TEXT_GRID_GENERIC_NAME = 'standardTextGridGenericName';

        // Inspection Level Codemaintenance
        this.INSPECTION_LEVEL_LIST_GRID_CONTAINER = 'inspectionLevelCodeMaintenanceGridContainer';
        this.INSPECTION_LEVEL_LIST_GENERIC_NAME = 'inspectionLevelCodeMaintenanceGridGenericName';

        // Sample Method Codemaintenance
        this.SAMPLE_METHOD_LIST_GRID_CONTAINER = 'sampleMethodCodeMaintenanceGridContainer';
        this.SAMPLE_METHOD_LIST_GENERIC_NAME = 'sampleMethodCodeMaintenanceGridGenericName';

        // RI Maintenance
        this.RI_MAINTENANCE_CLAUSE_CODE_LIST_GRID_CONTAINER = "riMaintenanceClauseCodeListGridContainer";
        this.RI_MAINTENANCE_CLAUSE_CODE_LIST_GENERIC_NAME = "riMaintenanceClauseCodeListGenericName";
        this.RI_MAINTENANCE_TRACEABLE_CODE_LIST_GRID_CONTAINER = "riMaintenanceTraceableCodeListGridContainer";
        this.RI_MAINTENANCE_TRACEABLE_CODE_LIST_GENERIC_NAME = "riMaintenanceTraceableCodeListGenericName";
        this.RI_MAINTENANCE_DATE_DETAIL_LIST_GRID_CONTAINER = "riMaintenanceDateDetailListGridContainer";
        this.RI_MAINTENANCE_DATE_DETAIL_LIST_GENERIC_NAME = "riMaintenanceDateDetailListGenericName";

        //Cost Work Type
        this.COST_WORK_TYPE_GRID_CONTAINER = 'costWorkTypeGridContainer';
        this.COST_WORK_TYPE_GRID_GENERIC_NAME = 'costWorkTypeGridGenericName';

        // Environment
        this.ENVIRONMENT_LIST_GRID_CONTAINER = 'environmentCodeMaintenanceListGridContainer';
        this.ENVIRONMENT_LIST_GENERIC_NAME = 'environmentCodeMaintenanceListGridGenericName';

        //Customer Type
        this.CUSTOMER_TYPE_GRID_CONTAINER = 'customerTypeGridContainer';
        this.CUSTOMER_TYPE_GRID_GENERIC_NAME = 'customerTypeGridGenericName';

        // Event Location
        this.EVENT_LOCATION_LIST_GRID_CONTAINER = 'eventLocationCodeMaintenanceListGridContainer';
        this.EVENT_LOCATION_LIST_GENERIC_NAME = 'eventLocationCodeMaintenanceListGridGenericName';

        // Manufacturer Site
        this.MANUFACTURER_SITE_LIST_GRID_CONTAINER = 'manufacturerSiteCodeMaintenanceListGridContainer';
        this.MANUFACTURER_SITE_LIST_GENERIC_NAME = 'manufacturerSiteCodeMaintenanceListGridGenericName';

        //Source Code
        this.SOURCE_CODE_GRID_CONTAINER = 'sourceCodeGridContainer';
        this.SOURCE_CODE_GRID_GENERIC_NAME = 'sourceCodeGridGenericName';

        // Ch Letter Type
        this.CH_LETTER_TYPE_LIST_GRID_CONTAINER = 'chLetterTypeListGridContainer';
        this.CH_LETTER_TYPE_LIST_GENERIC_NAME = 'chLetterTypeListGridGenericName';

        //CH Process Report Type
        this.CH_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER = "chProcessReportTypeListGridContainer";
        this.CH_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME = "chProcessReportTypeListGridGenericName";

        //CH Escalation
        this.CH_ESCALATION_GRID_CONTAINER = "chEscalationGridContainer";
        this.CH_ESCALATION_GRID_GENERIC_NAME = "chEscalationGridGenericName";

        // Ch Void Complaint
        this.CH_VOID_COMPLAINT_LIST_GRID_CONTAINER = 'chVoidComplaintListGridContainer';
        this.CH_VOID_COMPLAINT_LIST_GENERIC_NAME = 'chVoidComplaintListGridGenericName';

        //TM Escalation
        this.TM_ESCALATION_GRID_CONTAINER = 'tmEscalationGridContainer';
        this.TM_ESCALATION_GRID_GENERIC_NAME = 'tmEscalationGridGenericName';
        // Tm Job Code List
        this.TM_JOB_TO_SKILL_LIST_GRID_CONTAINER = 'tmJobCodeListGridContainer';
        this.TM_JOB_TO_SKILL_LIST_GENERIC_NAME = 'tmJobCodeListGridGenericName';

        // Tm Job Code Relation List
        this.TM_JOB_TO_SKILL_RELATION_GRID_CONTAINER = 'tmJobCodeToSkillRelListGridContainer';
        this.TM_JOB_TO_SKILL_RELATION_GRID_GENERIC_NAME = 'tmJobCodeToSkillRelListGridGenericName';

        // TM Course Template
        this.TM_COURSE_TEMPLATE_LIST_GRID_CONTAINER = 'tmCourseTemplateListGridContainer';
        this.TM_COURSE_TEMPLATE_LIST_GENERIC_NAME = 'tmCourseTemplateListGenericName';

        this.MD_DEFECT_CODE_TO_DEFECT_RELATION_GRID_CONTAINER = 'mdDefectCodeToDefectRelationGridListContainer';
        this.MD_FACTORY_CODE_TO_DEFECT_RELATION_GRID_CONTAINER = 'mdFactoryCodeToDefectRelationGridListContainer';
        this.MD_PROJECT_CODE_TO_PROGRAM_RELATION_GRID_CONTAINER = 'mdProjectCodeToProgramRelationGridListContainer';
        this.MD_CONTRACT_CODE_TO_LOCATION_RELATION_GRID_CONTAINER = 'mdContractCodeToLocationRelationGridListContainer';

        this.CA_TASK_PLAN_TEMPLATE_LIST_GRID_CONTAINER = "caTaskPlanTemplateListGridContainer";
        this.CA_TASK_PLAN_TEMPLATE_LIST_GENERIC_NAME = "caTaskPlanTemplateListGenericName";
        this.CA_TASK_PLAN_TEMPLATE_RESULT_LIST_GRID_CONTAINER = "caTaskPlanTemplateResultListGridContainer";
        this.CA_TASK_PLAN_TEMPLATE_RESULT_LIST_GENERIC_NAME = "caTaskPlanTemplateResultListGenericName";
        this.MD_CONTRACT_CODE_TO_PROGRAM_RELATION_GRID_CONTAINER = 'mdContractCodeToProgramRelationGridListContainer';

        // Record Tool lUsage
        this.RECORD_TOOL_USAGE_GRID_CONTAINER = 'recordToolUsageGridContainer';
        this.RECORD_TOOL_USAGE_GRID_GENERIC_NAME = 'recordToolUsageGridGenericName';
        this.RI_TOOL_USAGE_GRID_CONTAINER = 'RIToolUsageGridContainer';
        this.RI_TOOL_USAGE_GRID_GENERIC_NAME = 'RIToolUsageGridGenericName';

        // CH Type
        this.CH_TYPE_REL_CA_TYPE_GRID_CONTAINER = 'chTypeRelCaTypeGridContainer';
        this.CH_TYPE_REL_CA_TYPE_GRID_GENERIC_NAME = 'chTypeRelCaTypeGridGenericName';
        this.CH_TYPE_REL_CAUSE_CODE_GRID_CONTAINER = 'chTypeRelCauseCodeGridContainer';
        this.CH_TYPE_REL_CAUSE_CODE_GRID_GENERIC_NAME = 'chTypeRelCauseCodeGridGenericName';
        this.CH_TYPE_REL_SOURCE_CODE_GRID_CONTAINER = 'chTypeRelSourceCodeGridContainer';
        this.CH_TYPE_REL_SOURCE_CODE_GRID_GENERIC_NAME = 'chTypeRelSourceCodeGridGenericName';
        this.CH_TYPE_REL_PROCESS_REPORT_TYPE_GRID_CONTAINER = 'chTypeRelProcessReportTypeGridContainer';
        this.CH_TYPE_REL_PROCESS_REPORT_TYPE_GRID_GENERIC_NAME = 'chTypeRelProcessReportTypeGridGenericName';
        this.CH_TYPE_REL_PRODUCT_GROUP_GRID_CONTAINER = 'chTypeRelProductGroupGridContainer';
        this.CH_TYPE_REL_PRODUCT_GROUP_GRID_GENERIC_NAME = 'chTypeRelProductGroupGridGenericName';
        this.CH_TYPE_REL_PRODUCT_SUB_GROUP_GRID_CONTAINER = 'chTypeRelProductSubGroupGridContainer';
        this.CH_TYPE_REL_PRODUCT_SUB_GROUP_GRID_GENERIC_NAME = 'chTypeRelProductSubGroupGridGenericName';
        this.CH_TYPE_REL_PROGRAM_CODE_GRID_CONTAINER = 'chTypeRelProgramCodeGridContainer';
        this.CH_TYPE_REL_PROGRAM_CODE_GRID_GENERIC_NAME = 'chTypeRelProgramCodeGridGenericName';
        this.CH_TYPE_REL_COMPLAINT_CODE_GRID_CONTAINER = 'chTypeComplaintCodeGridContainer';
        this.CH_TYPE_REL_COMPLAINT_CODE_GRID_GENERIC_NAME = 'chTyperelComplaintCodeGridGenericName';
        this.CH_TYPE_REL_APPROVAL_GROUP_GRID_CONTAINER = 'chTypeRelApprovalGroupGridContainer';
        this.CH_TYPE_REL_APPROVAL_GROUP_GRID_GENERIC_NAME = 'chTypeRelArrovalGroupGridGenericName';

        this.DM_ESCALATION_LIST_GRID_CONTAINER = "dmEscalationListGridContainer";
        this.DM_ESCALATION_LIST_GENERIC_NAME = "dmEscalationListGenericName";

        this.CA_LINKED_DOCUMENT_GRID_CONTAINER = "caLinkedDocumentGridContainer";
        this.CA_LINKED_DOCUMENT_GRID_GENERIC_NAME = "caLinkedDocumentGridGenericName";
        this.DM_DEPT_TO_APPROVAL_GRP_LIST_GRID_CONTAINER = "dmDeptToApprGrpListGridContainer";
        this.DM_DEPT_TO_APPROVAL_GRP_LIST_GENERIC_NAME = "dmDeptToApprGrpListGenericName";
        this.DM_DEPT_TO_APPROVAL_GRP_RELATION_LIST_GRID_CONTAINER = "dmDeptToApprGrpRelationListGridContainer";
        this.DM_DEPT_TO_APPROVAL_GRP_RELATION_LIST_GENERIC_NAME = "dmDeptToApprGrpRelationListGenericName";

        // DM Category
        this.FROM_MODE_NEW = "FROM_MODE_NEW";
        this.FROM_MODE_EDIT = "FROM_MODE_EDIT";
        this.FROM_MODE_BROWSE = "FROM_MODE_BROWSE";
        this.DM_CATEGORY_GRID_CONTAINER = "dmCategoryGridContainer";
        this.DM_CATEGORY_GRID_GENERIC_NAME = "dmCategoryGridGenericName";

        this.DM_VOID_DOCUMENT_LIST_GRID_CONTAINER = "dmVoidDocumentListGridContainer";
        this.DM_VOID_DOCUMENT_LIST_GRID_GENERIC_NAME = "dmVoidDocumentListGenericName";
        this.DM_TASK_TEMPLATE_UPPER_LIST_GRID_CONTAINER = "dmTaskTemplateUpperListGridContainer";
        this.DM_TASK_TEMPLATE_UPPER_LIST_GENERIC_NAME = "dmTaskTemplateUpperListGenericName";
        this.DM_TASK_TEMPLATE_LOWER_LIST_GRID_CONTAINER = "dmTaskTemplateLowerListGridContainer";
        this.DM_TASK_TEMPLATE_LOWER_LIST_GENERIC_NAME = "dmTaskTemplateLowerListGenericName";

        // DM Action History
        this.DM_ACTION_HISTORY_GRID_CONTAINER = "ncActionHistoryGridContainer";
        this.DM_ACTION_HISTORY_GENERIC_NAME = "ncActionHistoryGenericName";

        // AC Mass Doc Reassignment
        this.MASS_DOC_REASSIGNMENT_LIST_GRID_CONTAINER = "massDocReassignmentListGridContainer";
        this.MASS_DOC_REASSIGNMENT_LIST_GENERIC_NAME = "massDocReassignmentListGenericName";

        this.GT_IN_FROM_CUSTOMER_TREE_LIST_CONTAINER = "gtInFromCustomerTreeListContainer";
        this.GT_IN_FROM_SUPPLIER_TREE_LIST_CONTAINER = "gtInFromSupplierTreeListContainer";
        this.GT_IN_TRANSFER_IN_TREE_LIST_CONTAINER = "gtInTransferInTreeListContainer";
        this.GT_IN_BY_EMPLOYEE_TREE_LIST_CONTAINER = "gtInByEmployeeTreeListContainer";
        this.GT_OUT_BY_EMPLOYEE_TREE_LIST_CONTAINER = "gtOutByEmployeeTreeListContainer";
        this.GT_OUT_TO_SUPPLIER_TREE_LIST_CONTAINER = "gtOutToSupplierTreeListContainer";
        this.GT_OUT_TO_CUSTOMER_TREE_LIST_CONTAINER = "gtOutToCustomerTreeListContainer";

        this.MASS_UPDATE_WO_WORK_INSTRUCTION_GRID_CONTAINER = "massUpdateWoWorkInstructionGridContainer";
        this.MASS_UPDATE_WO_WORK_INSTRUCTION_GRID_GENERIC_NAME = "massUpdateWoWorkInstructionGridGenericName";
        this.MASS_UPDATE_WO_OPERATION_STEPS_WORK_INSTRUCTION_GRID_CONTAINER = "massUpdateWoOperationStepsWorkInstructionGridContainer";
        this.MASS_UPDATE_WO_OPERATION_STEPS_WORK_INSTRUCTION_GRID_GENERIC_NAME = "massUpdateWoOperationStepsWorkInstructionGridGenericName";
        this.MASS_UPDATE_ROUTE_WORK_INSTRUCTION_GRID_CONTAINER = "massUpdateRouteWorkInstructionGridContainer";
        this.MASS_UPDATE_ROUTE_WORK_INSTRUCTION_GRID_GENERIC_NAME = "massUpdateRouteWorkInstructionGenericName";
        this.MASS_UPDATE_ROUTE_OPERATION_STEPS_WORK_INSTRUCTION_GRID_CONTAINER = "massUpdateRouteOperationStepsWorkInstructionGridContainer";
        this.MASS_UPDATE_ROUTE_OPERATION_STEPS_WORK_INSTRUCTION_GENERIC_NAME = "massUpdateRouteOperationStepsWorkInstructionGenericName";
        this.IM_SETUP_REVISION_HISTORY_GRID_CONTAINER = "imSetupRevisionHistoryGridContainer";
        this.IM_SETUP_REVISION_HISTORY_GENERIC_NAME = "imSetupRevisionHistoryGenericName";
        this.VALIDATION_TYPE = {
            'OFF':        'O',
            'LOOKUP':     'L',
            'VALIDATION': 'V',
            'NULL_ALLOW': 'N',
            'DISABLED':   'D'
        };
        this.INVENTORY_STATUS_TYPES = {
            'OUT': 'OUT',
            'IN':  'IN',
            'INV': 'INV'
        };

        // SPC Data Entry constants
        this.SPC_DATA_ENTRY_LIST_CONTAINER = "spcDataEntryListContainer";
        this.SPC_DATA_ENTRY_GENERIC_NAME = "spcDataEntryGenericName";

        // DM module setup
        this.DM_HEADER_PAGE_LIST_GRID_CONTAINER = "dmHeaderPageListGridContainer";
        this.DM_HEADER_PAGE_LIST_GRID_GENERIC_NAME = "dmHeaderPageListGridGenericName";

        //Allocation Status
        this.ALLOCATION_STATUS_GRID_CONTAINER = "allocationStatusGridContainer";
        this.ALLOCATION_STATUS_GRID_GENERIC_NAME = "allocationStatusGridGenericName";

        //Inventory Master
        this.INVENTORY_MASTER_LIST_GRID_CONTAINER = 'inventoryMasterListGridContainer';
        this.INVENTORY_MASTER_LIST_GRID_GENERIC_NAME = 'inventoryMasterListGenericName';
        this.INVENTORY_MASTER_MASS_LIST_GRID_CONTAINER = "inventoryMasterMassListGridContainer";
        this.INVENTORY_MASTER_MASS_LIST_GRID_GENERIC_NAME = "inventoryMasterMassListGenericName";
        this.COPY_RECORD_GENERATOR_GRID_CONTAINER = "copyRecordGeneratorGridContainer";

        //TCM Transaction OUT
        this.TCM_TRANSACTION_OUT_GRID_CONTAINER = 'tcmTransactionOutGridContainer';
        this.TCM_TRANSACTION_OUT_GRID_GENERIC_NAME = 'tcmTransactionOutGenericName';
        //TCM Transaction IN
        this.TCM_TRANSACTION_IN_GRID_CONTAINER = 'tcmTransactionInGridContainer';
        this.TCM_TRANSACTION_IN_GRID_GENERIC_NAME = 'tcmTransactionInGenericName';

        this.DATA_SEGMENT_INVENTORY_GRID_CONTAINER = 'dataSegmentInvItemNumberGridContainer';
        this.DATA_SEGMENT_INVENTORY_GRID_GENERIC_NAME = 'dataSegmentTcmTransactionInGenericName';
        this.SFE_DATA_SEGMENT_INVENTORY_GRID_CONTAINER = 'sfeDataSegmentInvItemNumberGridContainer';
        this.SFE_DATA_SEGMENT_INVENTORY_GRID_GENERIC_NAME = 'sfeDataSegmentTcmTransactionInGenericName';
        this.SFE_PROMPT_DATA_SEGMENT_INVENTORY_GRID_CONTAINER = 'sfePromptDataSegmentInvItemNumberGridContainer';
        this.SFE_PROMPT_DATA_SEGMENT_INVENTORY_GRID_GENERIC_NAME = 'sfePromptDataSegmentTcmTransactionInGenericName';
        this.SFE_MATERIAL_EXPIR_VIEW_OVERRIDE_GRID_CONTAINER = 'sfeMaterialExpirViewOverrideGridContainer';
        this.SFE_MATERIAL_EXPIR_VIEW_OVERRIDE_GRID_GENERIC_NAME = 'sfeMaterialExpirViewOverrideGridGenericName';
        this.DATA_SEGMENT_SUP_OVERRIDE_GENERIC_NAME = 'dataSegmentSupOverrideGenericName';
        this.DATA_SEGMENT_SUP_OVERRIDE_GRID_CONTAINER = 'dataSegmentSupOverrideGridContainer';
        // Work Order Relation
        this.WORK_ORDER_RELATION_GRID_CONTAINER = "tcmWorkOrderGridContainer";
        this.WORK_ORDER_RELATION_GRID_GENERIC_NAME = "tcmWorkOrderGridListGenericName";

        //View Transactions
        this.VIEW_TRANSACTIONS_GRID_LIST_CONTAINER = "viewTransactionsGridListContainer";
        this.VIEW_TRANSACTIONS_GRID_LIST_GENERIC_NAME = "viewTransactionsGridListGenericName";

        //View Allocations
        this.VIEW_ALLOCATIONS_GRID_LIST_CONTAINER = "viewAllocationssGridListContainer";
        this.VIEW_ALLOCATIONS_GRID_LIST_GENERIC_NAME = "viewAllocationsGridListGenericName";
        this.VIEW_ALLOCATIONS_MASS_GRID_LIST_CONTAINER = "viewAllocationssMassGridListContainer";
        this.VIEW_ALLOCATIONS_MASS_GRID_LIST_GENERIC_NAME = "viewAllocationsrMassListGenericName";

        //RI InventoryList
        this.RI_INVENTORY_LIST_GRID_CONTAINER = "riInventoryListGridContainer";
        this.INVALID_INVENTORY_LIST_GRID_CONTAINER = "invalidInventoryListGridContainer";
        // FRACAS Identifier
        this.FRACAS_LIST_GRID_CONTAINER = "fracasListGridContainer";
        this.FRACAS_LIST_GRID_GENERIC_NAME = "fracasListGridGenericName";

        // Maintenance Details
        this.PREVENT_DEFAULT_GRID_CONTAINER = 'preventDefaultGridContainer';

        // RI Criteria constants
        this.FAILED_CRITERIA_LIST_GRID_CONTAINER = "failedCriteriaListGridContainer";
        this.FAILED_CRITERIA_GENERIC_NAME = "failedCriteriaGenericName";

        // RI Identification Delivery Date Detail
        this.RI_IDENT_DELIVERY_DATE_DETAIL_GRID_CONTAINER = "RIIdentDeliveryDateDetailGridContainer";

        // RI Identification Audit constants
        this.RI_IDENT_AUDIT_GRID_CONTAINER = "riIdentAuditGridContainer";
        this.RI_IDENT_AUDIT_GENERIC_NAME = "riIdentAuditGenericName";

        // RI Transaction Audit constants
        this.RI_TRANSACT_AUDIT_GRID_CONTAINER = "riTransactAuditGridContainer";
        this.RI_TRANSACT_AUDIT_GENERIC_NAME = "riTransactAuditGenericName";

        //Agent log
        this.AGENT_LOG_GRID_CONTAINER = "agentLogGridContainer";
        this.AGENT_LOG_GRID_GENERIC_NAME = "agentLogGridGenericName2";

        this.EXPORT_IMPORT_LOG_GRID_CONTAINER = "exportImportLogGridContainer";

        // Server Log Maintenance
        this.SERVER_LOG_MAINTENANCE_GRID_CONTAINER = "serverLogMaintenaceGridContainer";
        this.LOGGING_LEVEL = {
            "DEBUG": "DEBUG",
            "INFO":  "INFO",
            "ERROR": "ERROR",
            "TRACE": "TRACE"
        };

        // Sample method for sample size relation constants
        this.SAMPLE_METHOD_FOR_SAMPLE_SIZE_RELATION_LIST_GRID_CONTAINER = "sampleMethodForSampleSizeRelationListGridContainer";
        this.SAMPLE_METHOD_FOR_SAMPLE_SIZE_RELATION_LIST_GENERIC_NAME = "sampleMethodForSampleSizeRelationListGenericName";
        this.SAMPLE_METHOD_TO_SAMPLE_SIZE_RELATION_LIST_GRID_CONTAINER = "sampleMethodToSampleSizeRelationListGridContainer";
        this.SAMPLE_METHOD_TO_SAMPLE_SIZE_RELATION_LIST_GENERIC_NAME = "sampleMethodToSampleSizeRelationListGenericName";

        // PO Audit constants
        this.PO_AUDIT_GRID_CONTAINER = "poAuditGridContainer";
        this.PO_AUDIT_GENERIC_NAME = "poAuditGenericName";

        // RI SKip Lot constants
        this.RI_SKIP_LOT_GENERAL_LIST_GRID_CONTAINER = "riSkipLotGeneralListGridContainer";
        this.RI_SKIP_LOT_GENERAL_LIST_GRID_GENERIC_NAME = "riSkipLotGeneralListGridGenericName";

        // Machine code find form constants
        this.FIND_MACHINE_LIST_GRID_CONTAINER = 'findMachineListGridContainer';
        this.FIND_MACHINE_LIST_GENERIC_NAME = 'findMachineListGridContainer';

        // Criteria classification code find form constants
        this.FIND_CRITERIA_CLASS_LIST_GRID_CONTAINER = 'findCriteriaClassListGridContainer';
        this.FIND_CRITERIA_CLASS_LIST_GENERIC_NAME = 'findCriteriaClassListGenericName';

        this.SELECT_CLOSURE_NCLETTER_CONTAINER = 'selectClosureNcLetterContainer';
        this.NCLETTER_LIST_CONTAINER = 'ncLetterListGridContainer';
        this.NCLETTER_LIST_GENERIC_NAME = 'ncLetterListGenericName';
        this.GRID_AGENT_WIP_OPERATION_CONTAINER = 'gridAgentWipOperationContainer';
        this.GRID_AGENT_OVERWRITE_SETTINGS_CONTAINER = 'gridAgentOverwriteSettingsContainer';
        this.GRID_AGENT_SAP_VENDOR_CONTAINER = 'gridAgentSAPVendorContainer';
        // Repair Order constants
        this.REPAIR_ORDER_LIST_GRID_CONTAINER = 'repairOrderListGridContainer';
        this.REPAIR_ORDER_LIST_GENERIC_NAME = 'repairOrderListGenericName';
        this.REPAIR_ORDER_WORK_ORDERS_LIST_GRID_CONTAINER = 'repairOrderWorkOrdersListGridContainer';
        this.REPAIR_ORDER_WORK_ORDERS_LIST_GENERIC_NAME = 'repairOrderWorkOrdersListGenericName';
        //PLANNING TYPE
        this.PLANNING_TYPE_GRID_CONTAINER = "planningTypeGridContainer";
        this.PLANNING_TYPE_GRID_GENERIC_NAME = "planningTypeGridGenericName";

        //MD MANUFACTURING PLAN LIST
        this.MD_MANUFACTURING_PLAN_GRID_LIST_CONTAINER = "mdManufacturingPlanGridListContainer";
        this.MD_MANUFACTURING_PLAN_GRID_LIST_GENERIC_NAME = "mdManufacturingPlanGridListGenericName";
        this.MD_MANUFACTURING_PLAN_AUDIT_TRAIL_CONTAINER = "mdManufacturingPlanAuditTrailContainer";
        this.MD_MANUFACTURING_PLAN_AUDIT_TRAIL_GENERIC_NAME = "mdManufacturingPlanFormView";
        this.MD_SUMMARY_CHANGE_GRID_CONTAINER = "mdSummaryChangeGridContainer";
        this.MD_SUMMARY_CHANGE_GRID_GENERIC_NAME = "mdSummaryChangeGridGenericName";

        //Associated Sub-Tier Suppliers
        this.ASSOCIATED_SUB_TIER_SUPPLIERS_GRID_CONTAINER = 'associatedSubTierSuppliersGridContainer';
        this.ASSOCIATED_SUB_TIER_SUPPLIERS_GRID_GENERIC_NAME = 'associaterSubTierSuppliersGridGenericName';

        this.OPERATION_REQUIRED_TOOLS_GRID_CONTAINER = "operatinRequiredToolsGridContainer";
        this.OPERATION_REQUIRED_TOOLS_GENERIC_NAME = "operatinRequiredToolsGenericName";
        // Lower Level BOM constants
        this.LL_BOM_LIST_GRID_CONTAINER = 'llBomListGridContainer';
        this.LL_BOM_LIST_GENERIC_NAME = 'llBomListGenericName';
        this.LL_BOM_DISP_LIST_GRID_CONTAINER = 'llBomDispListGridContainer';
        this.LL_BOM_DISP_LIST_GENERIC_NAME = 'llBomDispListGenericName';
        this.FAILED_RI_COMPLETE_INVENTORY_GRID_CONTAINER = 'failedRiCompleteInventoryGridContainer';
        this.GRID_AGENT_ORGANIZATION_ID_CONTAINER = 'gridAgentOrganizationIdContainer';
        this.GRID_AGENT_WAREHOUSE_ID_CONTAINER = 'gridAgentwarehouseIdContainer';

        // Email Integration Event Viewer
        this.EVENT_VIEWER_EMAIL_RECORD_GRID_CONTAINER = 'eventViewerEmailRecordGridContainer';
        this.EVENT_VIEWER_EMAIL_RECORD_GENERIC_NAME = 'eventViewerEmailRecordGenericName';

        // Popup 75
        this.POP_UP_75_SERIAL_NUM_CONTAINER = "popUp75SerialNumContainer";
        this.POP_UP_75_PN_CONTAINER = "popUp75PnContainer";

        this.POP_UP_75_PN_GENERIC_NAME = "popUp75PnGenericName";

        // Logged In Users
        this.LOGGED_IN_USERS_GRID_CONTAINER = 'loggedInUsersGridContainer';
        this.LOGGED_IN_USERS_GRID_GENERIC_NAME = 'loggedInUsersGridGenericName';

        // Select BOM part revision container
        this.SELECT_BOM_PART_REVISION_CONTAINER = 'selectBomPartRevisionContainer';

        //Data Segment Time Lapse Event
        this.TIME_LAPSE_EVENT_LIST_GRID_CONTAINER = "timeLapseEventListGridContainer";
        this.TIME_LAPSE_EVENT_LIST_GENERIC_NAME = "timeLapseEventListGenericName";

        // Puchasing details for NC
        this.PURCHASING_DETAILS_FOR_NC_GENERIC_NAME = "purchasingDetailGenericName";
        this.PURCHASING_DETAILS_FOR_NC_CONTAINER = "purchasingDetailGridContainer";
        this.PURCHASING_DETAILS_FOR_NC_GENERIC_NAME_2 = "purchasingDetailGenericName2";
        this.PURCHASING_DETAILS_FOR_NC_CONTAINER_2 = "purchasingDetailGridContainer2";

        //Interface Configuration Maintenance container
        this.GRID_AGENT_MAINTENANCE_CONTAINER = 'gridAgentMaintenanceContainer';

        // TCM Filtered Work Order Grid Container
        this.TCM_FILTERED_WORK_ORDER_BOM_GRID_CONTAINER = "tcmFilteredWordOrderBomGridContainer";
        this.AVAILABLE_MATERIAL_GRID_CONTAINER = "availableMaterialGridContainer";

        // Popup 78 - Supplier Recovery
        this.POP_UP_78_SUPPLIER_RECOVERY_CONTAINER = "caSupplierRecoveryContainer";
        this.POP_UP_78_SUPPLIER_RECOVERY_GENERIC_NAME = "caSupplierRecoveryGenericName";

        // Manage indenture
        this.TC_MANAGE_INDENTURE_CONTAINER = 'tcManageIndentureContainer';
        this.TC_MANAGE_INDENTURE_GENERIC_NAME = 'tcManageIndentureGenericName';

        // CA Type Relation Report Type
        this.CA_TYPE_REL_REPORT_TYPE_LIST_GENERIC_NAME = "caTypeRelReportTypeListGenericName";

        // CA Type Relation Report Type
        this.CA_TYPE_REL_TASK_PLAN_TEMPLATE_GENERIC_NAME = "caTypeRelTaskPlanTemplateGenericName";
        //CA Type Relation Corrective Action Grid
        this.CA_TYPE_REL_CORRECTIVE_ACTION_GENERIC_NAME = "caTypeRelCorrectiveActionGenericName";

        //CA Type Relation Defect Location Grid
        this.CA_TYPE_REL_DEFECT_LOC_GENERIC_NAME = "caTypeRelDefectLocationGenericName";

        //CA Type Relation Factory Code Grid
        this.CA_TYPE_REL_FACTORY_CODE_GENERIC_NAME =  "caTypeRelFactoryCodeGenericName";

        //CA Type Relation Process Code Grid
        this.CA_TYPE_REL_PROC_CODE_GENERIC_NAME =  "caTypeRelProcessCodeGenericName";

        //CA Escalation Grid
        this.CA_ESCALATION_LIST_GENERIC_NAME =  "caEscalationListGenericName";

        // CA Pivot Grid
        this.CA_LIST_PIVOT_CONTAINER = 'caListPivotContainer';
        this.CA_LIST_PIVOT_GENERIC_NAME = 'caListPivotGenericName';

        // Work Order List Grid
        this.WO_LIST_GRID_CONTAINER = 'woListGridContainer';
        this.WO_LIST_GRID_GENERIC_NAME = 'woListGridGenericName';

        //Export License Audit Grids
        this.AUDIT_EXPORT_LICENSE_GRID_GENERIC_NAME = "auditExportLicenseGridGenericName";
        this.AUDIT_LOGIN_ID_REL_GRID_GENERIC_NAME = "auditLoginIdRelationGridGenericName";
        this.AUDIT_COUNTRY_CODE_REL_GRID_GENERIC_NAME = "auditCountryCodeRelationGridGenericName";
        this.AUDIT_UPPER_LEVEL_PART_GRID_GENERIC_NAME = "auditUpperLevelPartNumberGridGenericName";
        this.AUDIT_LOWER_LEVEL_PART_GRID_GENERIC_NAME = "auditLowerLevelPartNumberGridGenericName";

        // SFE Time Lapse Non Serialized Batch Select Grid
        this.TIME_LAPSE_NON_SERIALIZED_BATCH_SELECT_GRID_CONTAINER = "timeLapseNonSerializedBatchSelectGridContainer";
        this.TIME_LAPSE_NON_SERIALIZED_BATCH_SELECT_GRID_GENERIC_NAME = "timeLapseNonSerializedBatchSelectGenericName";

        // SFE Time Lapse Serialized Batch Select Grid
        this.TIME_LAPSE_SERIALIZED_BATCH_SELECT_GRID_CONTAINER = "timeLapseSerializedBatchSelectGridContainer";
        this.TIME_LAPSE_SERIALIZED_BATCH_SELECT_GRID_GENERIC_NAME = "timeLapseSerializedBatchSelectGenericName";

        //SFE_BATCH_PARTIAL_COMPLETE
        this.SFE_BATCH_PARTIAL_COMPLETION_GRID_CONTAINER = "sfeBatchPartialCompletionGridContainer";
        this.SFE_BATCH_PARTIAL_COMPLETION_GRID_GENERIC_NAME = "sfeBatchPartialCompletionGridGenericName";

        this.SELECT_COPY_STEPS_FOR_WO_COPY_GRID_CONTAINER = "selectCopyStepsForWoCopyGridContainer";
        this.SELECT_COPY_STEPS_FOR_WO_COPY_GRID_GENERIC_NAME = "selectCopyStepsForWoCopyGridGenericName"

        //Receiving Inspection Select Completed Source Inspection
        this.RI_SELECT_SI_LIST_GRID_CONTAINER = "riSelectSIListGridContainer";
        this.RI_SELECT_SI_LIST_GENERIC_NAME = "riSelectSIListGenericName";

        this.NC_TASK_PLAN_TEMPLATE_RESULT_LIST_CONTAINER = 'ncTaskPlanTemplateResultListContainer';
        this.NC_TASK_PLAN_TEMPLATE_RESULT_LIST_GENERIC_NAME = 'ncTaskPlanTemplateResultListGenericName';

        this.IP_COMMON_CRITERIA_HISTORY_LIST_GRID_CONTAINER = 'ipCommonCriteriaHistoryListGridContainer';
        this.IP_COMMON_CRITERIA_HISTORY_LIST_GENERIC_NAME = 'ipCommonCriteriaHistoryListGenericName';

        this.UID_FORM_SERIAL_NUMBER_LIST_GRID_CONTAINER = 'uidFormSerialNumberListGridContainer';

        this.SERIAL_NUM_ASSIGNMENTS_TRANSACTIONS_LIST_GRID_CONTAINER = 'serialNumAssignmentsTransactionsListGridContainer';
        this.SERIAL_NUM_ASSIGNMENTS_TRANSACTIONS_LIST_GENERIC_NAME = 'serialNumAssignmentsTransactionsListGenericName';

        this.SPECIFIC_CALIBRATION_HISTORY_LIST_GRID_CONTAINER = 'specificCalibrationHistoryListGridContainer';
        this.SPECIFIC_CALIBRATION_HISTORY_LIST_GENERIC_NAME = 'specificCalibrationHistoryListGenericName';

        this.ASSET_TYPE_STOCK_ROOM_LIST_GRID_CONTAINER = 'assetTypeStockRoomListGridContainer';
        this.ASSET_TYPE_STOCK_ROOM_LIST_GENERIC_NAME = 'assetTypeStockRoomListGenericName';

        this.IP_MASTER_RELATION_LIST_GRID_CONTAINER = "ipMasterRelationListGridContainer";
        this.IP_MASTER_RELATION_LIST_GENERIC_NAME = "ipMasterRelationListGenericName";
        this.IP_MASTER_SAMPLING_LIST_GRID_CONTAINER = "ipMasterRelationSamplingListGridContainer";
        this.IP_MASTER_SAMPLING_LIST_GRID_GENERIC_NAME = "ipMasterRelationSamplingListGeneraicName";

        this.IP_MASTER_SAMPLING_HISTORY_LIST_GRID_CONTAINER = "ipSamplingHistoryListContainer";
        this.IP_MASTER_SAMPLING_HISTORY_LIST_GENERIC_NAME = "ipSamplingHistoryListGenericName";

        // Specific Calibration Copy Wizard Grids
        this.SPECIFIC_CALIBRATION_COPY_WIZ_LIST_GRID_CONTAINER = 'specificCalibrationCopyWizListGridContainer';
        this.SPECIFIC_CALIBRATION_COPY_WIZ_LIST_GENERIC_NAME = 'specificCalibrationCopyWizListGenericName';
        this.SPECIFIC_CALIBRATION_COPY_WIZ_CURR_SELECT_GRID_CONTAINER = 'specificCalibrationCopyWizCurrSelectGridContainer';
        this.SPECIFIC_CALIBRATION_COPY_WIZ_CURR_SELECT_GENERIC_NAME = 'specificCalibrationCopyWizCurrSelectGenericName';
        this.SPECIFIC_CALIBRATION_COPY_WIZ_PREV_DATA_GRID_CONTAINER = 'specificCalibrationCopyWizPrevDataGridContainer';
        this.SPECIFIC_CALIBRATION_COPY_WIZ_PREV_DATA_GENERIC_NAME = 'specificCalibrationCopyWizPrevDataGenericName';

        this.END_USE_PART_MODEL_LIST_GRID_CONTAINER = "CodemaintenanceEndUsePartModelGridContainer";
        this.END_USE_PART_MODEL_LIST_GENERIC_NAME = "CodemaintenanceEndUsePartModel";

        //END USE PART MODEL LOGINID LIST GRID
        this.END_USE_PART_MODEL_LOGIN_ID_RELATION_LIST_GRID_CONTAINER = "endUsePartModelLoginIdRelationListGridContainer";
        this.END_USE_PART_MODEL_LOGIN_ID_RELATION_LIST_GENERIC_NAME = "endUsePartModelLoginIdRelationListGridGenericName";
        //SFE batch mangement grids
        this.SFE_GROUP_LISTING_GRID_GENERIC_NAME = "sfeGroupListingGridGenericName";
        this.SFE_GROUP_LISTING_GRID_CONTAINER = "sfeGroupListingGridContainer";
        this.SFE_GROUP_MANAGEMENT_WO_GRID_GENERIC_NAME = "sfeGroupManagementWoGridGenericName";
        this.SFE_GROUP_MANAGEMENT_WO_GRID_CONTAINER = "sfeGroupManagementWoGridContainer";

        //Record Asset Data Segment
        this.DATA_SEGMENT_RECORD_ASSET_GROUPS_GRID_CONTAINER = "dataSegmentRecordAssetGroupsGridContainer";

        this.TM_JOB_TYPE_LIST_GRID_CONTAINER = "tmJobTypeListGridContainer";
        this.TM_JOB_TYPE_LIST_GRID_GENERIC_NAME = "tmJobTypeListGridGenericName";
        this.TM_PERSONNEL_CLASS_LIST_GRID_CONTAINER = "tmPersonnelClassListGridContainer";
        this.TM_PERSONNEL_CLASS_LIST_GRID_GENERIC_NAME = "tmPersonnelClassListGridGenericName";
        this.TM_PERSONNEL_TYPE_LIST_GRID_CONTAINER = "tmPersonnelTypeListGridContainer";
        this.TM_PERSONNEL_TYPE_LIST_GRID_GENERIC_NAME = "tmPersonnelTypeListGridContainerName";
        this.TM_SKILL_CLASSIFICATION_LIST_GRID_CONTAINER = "tmSkillClassificationListGridContainer";
        this.TM_SKILL_CLASSIFICATION_LIST_GRID_GENERIC_NAME = "tmSkillClassificationListGridGenericName";
        this.TM_SURVEY_FOLLOW_UP_FREQ_LIST_GRID_CONTAINER = "tmSurveyFollowUpFreqListGridContainer";
        this.TM_SURVEY_FOLLOW_UP_FREQ_LIST_GRID_GENERIC_NAME = "tmSurveyFollowFreqListGridGenericName";
        this.TM_TRAINING_METHOD_LIST_GRID_CONTAINER = "tmTrainingMethodListGridContainer";
        this.TM_TRAINING_METHOD_LIST_GRID_GENERIC_NAME = "tmTrainingMethodListGridGenericName";
        this.TM_ROOM_SETUP_LIST_GRID_CONTAINER = "tmRoomSetupListGridContainer";
        this.TM_ROOM_SETUP_LIST_GRID_GENERIC_NAME = "tmRoomSetupListGridGenericName";

        this.HISTORY_ROUTE_CODE_GRID_CONTAINER = "historyRouteCodeGridContainer";
        this.HISTORY_ROUTE_CODE_GENERIC_NAME = "historyRouteCodeGenericName";
        this.HISTORY_OP_STEPS_GRID_CONTAINER = "historyOpStepsGridContainer";
        this.HISTORY_OP_STEPS_GENERIC_NAME = "historyOpStepsGenericName";

        // APQ Type List
        this.APQ_TYPE_LIST_GRID_CONTAINER = "apqTypeListGridContainer";
        this.APQ_TYPE_LIST_GRID_GENERIC_NAME = "apqTypeListGridGenericName";

        // APQ Type Approval Group Relation
        this.APQ_TYPE_REL_APPROVAL_GROUP_LIST_GRID_CONTAINER = "apqTypeRelApprovalGroupGridContainer";
        this.APQ_TYPE_REL_APPROVAL_GROUP_LIST_GRID_GENERIC_NAME = "apqTypeRelApprovalGroupGridGenericName";

        // APQ Type Process Report Relation
        this.APQ_TYPE_REL_PROCESS_REPORT_LIST_GRID_CONTAINER = "apqTypeRelProcessReportGridContainer";
        this.APQ_TYPE_REL_PROCESS_REPORT_LIST_GENERIC_NAME = "apqTypeRelProcessReportGridGenericName";

        // APQ Type Task Plan Template Relation
        this.APQ_TYPE_REL_TASK_PLAN_TEMPLATE_GRID_CONTAINER = "apqTypeRelTaskPlanTemplateGridContainer";
        this.APQ_TYPE_REL_TASK_PLAN_TEMPLATE_GENERIC_NAME = "apqTypeRelTaskPlanTemplateGridGenericName";

        //APQ Process List
        this.ADV_PRODUCT_QUALITY_LIST_GRID_CONTAINER = "advProductQualityGridContainer";
        this.ADV_PRODUCT_QUALITY_LIST_GRID_GENERIC_NAME = "advProductQualityGridGenericName";

        //APQ Void Grid
        this.APQ_VOID_LIST_GENERIC_NAME =  "apqVoidListGenericName";

        //APQ Process Report Type
        this.APQ_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER = "apqProcessReportTypeListGridContainer";
        this.APQ_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME = "apqProcessReportTypeListGridGenericName";

        //APQ Escalation Grid
        this.APQ_ESCALATION_LIST_GENERIC_NAME =  "apqEscalationListGenericName";
        this.APQ_ESCALATION_LIST_GRID_CONTAINER =  "apqEscalationListContainer";

        //MD Category Code
        this.MD_CATEGORY_CODE_LIST_GRID_CONTAINER = "mdCategoryCodeGridContainer";
        this.MD_CATEGORY_CODE_LIST_GRID_GENERIC_NAME = "mdCategoryCodeGridGenericName";

        // APQ Type List For APQ Create
        this.SELECT_APQ_TYPE_LIST_GRID_CONTAINER = "selectApqTypeListGridContainer";
        this.SELECT_APQ_TYPE_LIST_GRID_GENERIC_NAME = "selectApqTypeListGridGenericName";

        //APQ Subscription Grid
        this.APQ_SUBSCRIPTION_GRID_CONTAINER = "apqSubscriptionGridContainer";
        this.APQ_SUBSCRIPTION_GRID_GENERIC_NAME = "apqSubscriptionGridGenericName";

        // Approval Rejection Reason Grid
        this.APPR_REJECT_GRID_CONTAINER = "apprRejectGridContainer";
        this.APPR_REJECT_GRID_GENERIC_NAME = "apprRejectGridGenericName";

        // APQ Approvals
        this.APQ_APPROVALS_GRID_CONTAINER = "apqApprovalsGridContainer";
        this.APQ_APPROVALS_GRID_GENERIC_NAME = "apqApprovalsGridGenericName";

        //APQ Task Plan Grid
        this.APQ_TASK_PLAN_GRID_CONTAINER = "apqTaskPlanGridContainer";
        this.APQ_TASK_PLAN_GRID_GENERIC_NAME = "apqTaskPlanGridGenericName";
        this.APQ_TASK_CODE_GRID_CONTAINER = "apqTaskCodeGridContainer";
        this.APQ_TASK_PLAN_TEMPLATE_UPPER_GRID_CONTAINER = "apqTaskPlanTemplateUpperGridContainer";
        this.APQ_TASK_PLAN_TEMPLATE_LOWER_GRID_CONTAINER = "apqTaskPlanTemplateLowerGridContainer";

        // APQ Action History
        this.APQ_ACTION_HISTORY_GRID_CONTAINER = "apqActionHistoryGridContainer";
        this.APQ_ACTION_HISTORY_GENERIC_NAME = "apqActionHistoryGenericName";

        // IP Skip Lot
        this.IP_SKIP_LOT_LIST_GRID_CONTAINER = 'ipSkipLotListGridContainer';
        this.IP_SKIP_LOT_LIST_GENERIC_NAME = 'ipSkipLotListGenericName';
        this.IP_SKIP_LOT_AUDIT_TRAIL_LIST_GRID_CONTAINER = 'ipSkipLotAuditTrailListGridContainer';
        this.IP_SKIP_LOT_AUDIT_TRAIL_LIST_GENERIC_NAME = 'ipSkipLotAuditTrailListGenericName';

        this.TIP_GANTT_THEME = {
            "RED_AND_BLUE":   "tip-red-blue",
            'BLACK_AND_BLUE': "tip-black-blue"
        };

        //SFE Group Creation For serial number grid
        this.SFE_SERIAL_LISTING_FOR_GROUP_CREATION_GRID_CONTAINER = "sfeSerialListingForGroupCreationGridContainer";
        this.SFE_SERIAL_LISTING_FOR_GROUP_CREATION_GRID_GENERIC_NAME = "sfeSerialListingForGroupCreationGridGenericName";
        this.SFE_WITNESS_HISTORY_GRID_CONTAINER = "sfeWitnessHistoryGridContainer";
        this.DUPLICATE_INVENTORY_FOR_TC_LOWER_GRID_CONTAINER = "duplicateInventoryForTcLowerGridContainer";
        this.DUPLICATE_INVENTORY_FOR_TC_LOWER_GRID_GENERIC_NAME = "duplicateInventoryForTcLowerGridGenericName";

        // CA Associated Part Numbers
        this.ASSOCIATED_PART_NUMBERS_LIST_GRID_CONTAINER = "associatedPartNumbersListContainer";
        this.ASSOCIATED_PART_NUMBERS_LIST_GRID_GENERIC_NAME = "associatedPartNumbersListGenericName";

        //NC Workflow Hold Status Prompt Grid
        this.NC_WORKFLOW_HOLD_STATUS_GRID_CONTAINER = "ncWorkflowHoldStatusGridContainer";
        this.NC_WORKFLOW_HOLD_STATUS_GRID_GENERIC_NAME = "ncWorkflowHoldStatusGridGenericName";

        this.CUSTOMER_MASTER_SITE_CODE_GRID_CONTAINER = 'customerMasterSiteCodeGridContainer';
        this.CUSTOMER_MASTER_SITE_CODE_GRID_GENERIC_NAME = 'customerMasterSiteCodeGridGenericName';

        //TC Mass Completion Approval Grod
        this.TC_COMPLETION_APPROVAL_GRID_CONTAINER = "tcCompletionApprovalGridContainer";
        this.TC_COMPLETION_APPROVA_GRID_GENERIC_NAME = "tcCompletionApprovalGridGenericName";

        //Data Segment Export Listing Grid
        this.DATA_SGEMENT_EXPORT_GRID_CONTAINER = "dataSegmentExportGridContainer";
        this.DATA_SEGMENT_EXPORT_GRID_GENERIC_NAME = "dataSegmentExportGridGenericName";

        // FME Type List
        this.FME_TYPE_LIST_GRID_CONTAINER = "fmeTypeListGridContainer";
        this.FME_TYPE_LIST_GRID_GENERIC_NAME = "fmeTypeListGridGenericName";

        // FME Type Approval Group Relation
        this.FME_TYPE_REL_APPROVAL_GROUP_LIST_GRID_CONTAINER = "fmeTypeRelApprovalGroupGridContainer";
        this.FME_TYPE_REL_APPROVAL_GROUP_LIST_GRID_GENERIC_NAME = "fmeTypeRelApprovalGroupGridGenericName";

        // FME Type Process Report Relation
        this.FME_TYPE_REL_PROCESS_REPORT_LIST_GRID_CONTAINER = "fmeTypeRelProcessReportGridContainer";
        this.FME_TYPE_REL_PROCESS_REPORT_LIST_GENERIC_NAME = "fmeTypeRelProcessReportGridGenericName";

        // FME Type Process Report Relation
        this.FME_TYPE_REL_CA_TYPE_LIST_GRID_CONTAINER = "fmeTypeRelCaTypeGridContainer";
        this.FME_TYPE_REL_CA_TYPE_LIST_GENERIC_NAME = "fmeTypeRelCaTypeGridGenericName";

        //FME Process List
        this.FAILURE_MODE_EFFECTS_LIST_GRID_CONTAINER = "failureModeEffectsGridContainer";
        this.FAILURE_MODE_EFFECTS_LIST_GRID_GENERIC_NAME = "failureModeEffectsGridGenericName";

        //FME Process Report Type
        this.FME_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER = "fmeProcessReportTypeListGridContainer";
        this.FME_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME = "fmeProcessReportTypeListGridGenericName";

        //FME Escalation Grid
        this.FME_ESCALATION_LIST_GENERIC_NAME =  "fmeEscalationListGenericName";
        this.FME_ESCALATION_LIST_GRID_CONTAINER =  "fmeEscalationListContainer";

        //FME Void Grid
        this.FME_VOID_LIST_GRID_CONTAINER = "fmeVoidListGridContainer";
        this.FME_VOID_LIST_GENERIC_NAME =  "fmeVoidListGenericName";

        //Detection Control Grid
        this.DETECTION_CONTROL_LIST_GRID_CONTAINER = "detectionControlListGridContainer";
        this.DETECTION_CONTROL_LIST_GENERIC_NAME = "detectionControlListGenericName";

        //FME Task Plan Template Upper List Grid
        this.FME_TASK_TEMPLATE_UPPER_LIST_GRID_CONTAINER = "fmeTaskTemplateUpperListGridContainer";
        this.FME_TASK_TEMPLATE_UPPER_LIST_GENERIC_NAME = "fmeTaskTemplateUpperListGenericName";

        //FME Task Plan Template Lower List Grid
        this.FME_TASK_TEMPLATE_LOWER_LIST_GRID_CONTAINER = "fmeTaskTemplateLowerListGridContainer";
        this.FME_TASK_TEMPLATE_LOWER_LIST_GENERIC_NAME = "fmeTaskTemplateLowerListGenericName";

        //FME Process Report Type List Grid
        this.FME_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER = "fmeProcessReportTypeListGridContainer";
        this.FME_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME = "fmeProcessReportTypeListGridGenericName";

        //Detection Control List Grid
        this.DETECTION_CONTROL_LIST_GRID_CONTAINER = 'detectionControlListGridContainer';
        this.DETECTION_CONTROL_LIST_GENERIC_NAME = 'detectionControlListGenericName';

        //Prevention Control List Grid
        this.PREVENTION_CONTROL_LIST_GRID_CONTAINER = 'preventionControlListGridContainer';
        this.PREVENTION_CONTROL_LIST_GENERIC_NAME = 'preventionControlListGenericName';

        //Failure Mode List Grid
        this.FAILURE_MODE_LIST_GRID_CONTAINER = 'failureModeListGridContainer';
        this.FAILURE_MODE_LIST_GENERIC_NAME = 'failureModeListGenericName';

        // FME Task Plan Grids
        this.FME_TASK_PLAN_GRID_CONTAINER = 'fmeTaskPlanGridContainer';
        this.FME_TASK_PLAN_GRID_GENERIC_NAME = 'fmeTaskPlanGridGenericName';
        this.FME_TASK_PLAN_RECORDS_FOR_CA_GRID_CONTAINER = 'fmeTaskPlanRecordsForCaGridContainer';
        this.FME_TASK_PLAN_RECORDS_FOR_CA_GRID_GENERIC_NAME = 'fmeTaskPlanRecordsForCaGridGenericName';

        // this.FME_TASK_PLAN_TEMPLATE_UPPER_GRID_CONTAINER = 'fmeTaskPlanTemplateUpperGridContainer';
        // this.FME_TASK_PLAN_TEMPLATE_LOWER_GRID_CONTAINER = 'fmeTaskPlanTemplateLowerGridContainer';

        //Standard Closure
        this.STANDARD_CLOSURE_LIST_GRID_CONTAINER = "standardClosureListGridContainer";
        this.STANDARD_CLOSURE_LIST_GENERIC_NAME = "standardClosureList";

        //NC Disposition Code Grid
        this.NC_DISPOSITION_CODE_GRID_CONTAINER = "ncDispositionCodeGridContainer";
        this.NC_DISPOSITION_CODE_GRID_GENERIC_NAME = "ncDispositionCodeGridGenericName";

        // RI Trace Select Grid
        this.RI_TRACE_SELECT_GRID_CONTAINER = "riTraceSelectGridContainer";

        // SFE Work Instruction
        this.SFE_WORK_INST_ROUTE_GRID_CONTAINER = "sfeWorkInstRouteGridContainer";
        this.SFE_WORK_INST_ROUTE_GRID_GENERIC_NAME = "sfeWorkInstRouteGridGenericName";
        this.SFE_WORK_INST_WO_GRID_CONTAINER = "sfeWorkInstWoGridContainer";
        this.SFE_WORK_INST_WO_GRID_GENERIC_NAME = "sfeWorkInstWoGridGenericName";

        // Generic Approvals
        this.GENERIC_APPROVALS_GRID_CONTAINER = "gaApprovalsGridContainer";
        this.GENERIC_APPROVALS_GRID_GENERIC_NAME = "gaApprovalsGridGenericName";

        //Ip inspection maintenance
        this.IP_MAIN_LIST_GRID_CONTAINER = 'ipMainListGridContainer';
        this.IP_MAIN_LIST_GRID_GENERIC_NAME = 'ipMainListGridGenericName';
        this.IP_MAIN_SERIAL_GRID_CONTAINER = 'ipMainSerialGridContainer';
        this.IP_MAIN_SERIAL_GRID_GENERIC_NAME = 'ipMainSerialGridGenericName';

        //RSK Type Approval Group Relation
        this.RSK_TYPE_REL_APPROVAL_GROUP_LIST_GRID_CONTAINER = "rskTypeRelApprovalGroupGridContainer";
        this.RSK_TYPE_REL_APPROVAL_GROUP_LIST_GRID_GENERIC_NAME = "rskTypeRelApprovalGroupGridGenericName";

        // RSK Type Process Report Relation
        this.RSK_TYPE_REL_PROCESS_REPORT_LIST_GRID_CONTAINER = "rskTypeRelProcessReportGridContainer";
        this.RSK_TYPE_REL_PROCESS_REPORT_LIST_GENERIC_NAME = "rskTypeRelProcessReportGridGenericName";

        // RSK Type Potential Areas of Impact Relation
        this.RSK_TYPE_REL_POTENTIAL_AREAS_OF_IMPACT_GRID_CONTAINER = "rskTypeRelPotentialAreasOfImpactGridContainer";
        this.RSK_TYPE_REL_POTENTIAL_AREAS_OF_IMPACT_GRID_GENERIC_NAME = "rskTypeRelPotentialAreasOfImpactGridGenericName";

        // RSK Action History
        this.RSK_ACTION_HISTORY_GRID_CONTAINER = "rskActionHistoryGridContainer";
        this.RSK_ACTION_HISTORY_GENERIC_NAME = "rskActionHistoryGenericName";

        //RSK Subscription Grid
        this.RSK_SUBSCRIPTION_GRID_CONTAINER = "rskSubscriptionGridContainer";
        this.RSK_SUBSCRIPTION_GRID_GENERIC_NAME = "rskSubscriptionGridGenericName";

        // RSK Approvals
        this.RSK_APPROVALS_GRID_CONTAINER = "rskApprovalsGridContainer";
        this.RSK_APPROVALS_GRID_GENERIC_NAME = "rskApprovalsGridGenericName";

        //RSK Process List
        this.RISK_MANAGEMENT_LIST_GRID_CONTAINER = "riskManagementGridContainer";
        this.RISK_MANAGEMENT_LIST_GRID_GENERIC_NAME = "riskManagementGridGenericName";

        //RSK Escalation Grid
        this.RSK_ESCALATION_LIST_GENERIC_NAME =  "rskEscalationListGenericName";
        this.RSK_ESCALATION_LIST_GRID_CONTAINER =  "rskEscalationListContainer";

        //RSK Process Report Type
        this.RSK_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER = "rskProcessReportTypeListGridContainer";
        this.RSK_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME = "rskProcessReportTypeListGridGenericName";

        //RSK Task Plan Grid
        this.RSK_TASK_PLAN_GRID_CONTAINER = "rskTaskPlanGridContainer";
        this.RSK_TASK_PLAN_GRID_GENERIC_NAME = "rskTaskPlanGridGenericName";
        this.RSK_TASK_CODE_GRID_CONTAINER = "rskTaskCodeGridContainer";
        this.RSK_TASK_PLAN_TEMPLATE_UPPER_GRID_CONTAINER = "rskTaskPlanTemplateUpperGridContainer";
        this.RSK_TASK_PLAN_TEMPLATE_LOWER_GRID_CONTAINER = "rskTaskPlanTemplateLowerGridContainer";

        //RSK Task Plan Records for CA Grid
        this.RSK_TASK_PLAN_RECORDS_FOR_CA_GRID_CONTAINER = "rskTaskPlanRecordsForCaGridContainer";
        this.RSK_TASK_PLAN_RECORDS_FOR_CA_GRID_GENERIC_NAME = "rskTaskPlanRecordsForCaGridGenericName";

        // RSK Type List
        this.RSK_TYPE_LIST_GRID_CONTAINER = "rskTypeListGridContainer";
        this.RSK_TYPE_LIST_GRID_GENERIC_NAME = "rskTypeListGridGenericName";

        //RSK Type Relation potentialAreasOfImpact
        this.POTENTIAL_AREAS_OF_IMPACT_GRID_CONTAINER = "potentialAreasOfImpactGridContainer";
        this.POTENTIAL_AREAS_OF_IMPACT_GENERIC_NAME = "potentialAreasOfImpactGenericName";

        // MD Cause Code
        this.MD_CAUSE_CODE_LIST_GRID_CONTAINER = "mdCauseCodeGridContainer";
        this.MD_CAUSE_CODE_LIST_GENERIC_NAME = "mdCauseCodeGridGenericName";

        // MD Complaint Code
        this.MD_COMPLAINT_CODE_LIST_GRID_CONTAINER = "mdComplaintCodeGridContainer";
        this.MD_COMPLAINT_CODE_LIST_GENERIC_NAME = "mdComplaintCodeGridGenericName";

        // MD Corrective Action
        this.MD_CORRECTIVE_ACTION_LIST_GRID_CONTAINER = "mdCorrectiveActionGridContainer";
        this.MD_CORRECTIVE_ACTION_LIST_GENERIC_NAME = "mdCorrectiveActionGridGenericName";

        // MD Defect Code
        this.MD_DEFECT_CODE_LIST_GRID_CONTAINER = "mdDefectCodeGridContainer";
        this.MD_DEFECT_CODE_LIST_GENERIC_NAME = "mdDefectCodeGridGenericName";

        // MD Design Authority
        this.MD_DESIGN_AUTHORITY_LIST_GRID_CONTAINER = "mdDesignAuthorityGridContainer";
        this.MD_DESIGN_AUTHORITY_LIST_GENERIC_NAME = "mdDesignAuthorityGridGenericName";

        // MD Defect Location
        this.MD_DEFECT_LOCATION_LIST_GRID_CONTAINER = "mdDefectLocationGridContainer";
        this.MD_DEFECT_LOCATION_LIST_GENERIC_NAME = "mdDefectLocationGridGenericName";

        // MD Fracas
        this.MD_FRACAS_LIST_GRID_CONTAINER = "mdFracasGridContainer";
        this.MD_FRACAS_LIST_GENERIC_NAME = "mdFracasGridGenericName";

        // MD Location Code
        this.MD_LOCATION_CODE_GRID_CONTAINER = "mdLocationCodeGridContainer";
        this.MD_LOCATION_CODE_GENERIC_NAME = "mdLocationCodeGridGenericName";

        // MD Process Code
        this.MD_PROCESS_CODE_GRID_CONTAINER = "mdProcessCodeGridContainer";
        this.MD_PROCESS_CODE_GENERIC_NAME = "mdProcessCodeGridGenericName";

        // MD Product Group
        this.MD_PRODUCT_GROUP_GRID_CONTAINER = "mdProductGroupGridContainer";
        this.MD_PRODUCT_GROUP_GENERIC_NAME = "mdProductGroupGridGenericName";

        // MD Product Subgroup
        this.MD_PRODUCT_SUBGROUP_GRID_CONTAINER = "mdProductSubgroupGridContainer";
        this.MD_PRODUCT_SUBGROUP_GENERIC_NAME = "mdProductSubgroupGridGenericName";

        // MD Program Code
        this.MD_PROGRAM_CODE_GRID_CONTAINER = "mdProgramCodeGridContainer";
        this.MD_PROGRAM_CODE_GENERIC_NAME = "mdProgramCodeGridGenericName";

        //MD Process to defect relation
        this.PROCESS_TO_DEFECT_RELATION_LIST_GRID_CONTAINER = "mdProcessToDefectRelationGridContainer";
        this.PROCESS_TO_DEFECT_RELATION_LIST_GRID_GENERIC_NAME = "mdProcessToDefectRelationGridGenericName";

        //MD Program to project relation
        this.PROGRAM_TO_PROJECT_LIST_GRID_CONTAINER = "mdProgramToProjectRelationGridContainer";
        this.PROGRAM_TO_PROJECT_LIST_GRID_GENERIC_NAME = "mdProgramToProjectRelationGridGenericName";

        //MD Program to project relation
        this.PROJECT_TO_PROGRAM_LIST_GRID_CONTAINER = "mdProjectToProgramRelationGridContainer";
        this.PROJECT_TO_PROGRAM_LIST_GRID_GENERIC_NAME = "mdProjectToProgramRelationGridGenericName";

        // RSK Type Relation CA Type Grid
        this.RSK_TYPE_REL_CA_TYPE_LIST_GRID_CONTAINER = "rskTypeRelCaTypeGridContainer";
        this.RSK_TYPE_REL_CA_TYPE_LIST_GENERIC_NAME = "rskTypeRelCaTypeGridGenericName";

        // RSK Type Relation Process Report Grid
        this.RSK_TYPE_REL_PROCESS_REPORT_GRID_CONTAINER = "rskTypeRelProcessReportGridContainer";
        this.RSK_TYPE_REL_PROCESS_REPORT_GENERIC_NAME = "rskTypeRelProcessReportGenericName";

        //GT Type History Grid
        this.GT_TYPE_HISTORY_LIST_GRID_CONTAINER = "gtTypeHistoryListGridContainer";
        this.GT_TYPE_HISTORY_LIST_GRID_GENERIC_NAME = "gtTypeHistoryListGenericName";

        //TM Parameter Grid
        this.TM_SETUP_LIST_GRID_CONTAINER = "tmSetupListGridContainer";
        this.TM_SETUP_LIST_GRID_GENERIC_NAME = "tmSetupListGenericName";

        //Supplier Category list grid
        this.SUPPLIER_CATEGORY_LIST_GRID_CONTAINER = 'supplierCategoryListGridContainer';
        this.SUPPLIER_CATEGORY_LIST_GRID_GENERIC_NAME = 'supplierCategoryListGridGenericName';

        //SFE multiple operation clocked warning modal grid
        this.MULTIPLE_OPERATION_CLOCK_ON_WARNING_GRID_CONTAINER = "multipleOperationClockOnWarningGridContainer";
        this.MULTIPLE_OPPERATION_CLOCK_ON_WARNING_GRID_GENERIC_NAME = "multipleOperationClockOnWarningGridGenericName";

        //IP/RI Charecteristic Management
        this.CHAR_MANAGEMENT_LIST_CONTAINER = "charManagementGridContainer";
        this.CHAR_MANAGEMENT_LIST_GENERIC_NAME = "charManagementGridGenericName";

        //Collapsible Panel State
        this.COLLAPSIBLE_PANEL_STATE = {
            "EXPANDED":  "expanded",
            "COLLAPSED": "collapsed"
        };
        this.NC_DISCREPANCY_SUBASSY_PANEL = 'ncDiscrepancySubAssyPanel';
        this.NC_DISPOSITION_SUBASSY_PANEL = 'ncDispositionSubAssyPanel';

        //IP/RI Charecteristic Management Criteria List
        this.CHAR_MANAGEMENT_CRIT_LIST_CONTAINER = "charManagementCritListContainer";
        this.CHAR_MANAGEMENT_CRIT_LIST_GENERIC_NAME = "charManagementCritListGenericName";
        this.CHAR_MNG_PART_NUMBER_HEADER_GRID_CONTAINER = "charMngPartNumberHeaderGridContainer";
        this.CHAR_MNG_PART_NUMBER_HEADER_TO_MAP_GRID_CONTAINER = "charMngPartNumberHeaderToMapGridContainer";

        //SM Qualitative Analysis audit grid
        this.SUPPLIER_MASTER_QUALITATIVE_AUDIT_GENERIC_NAME = 'smQualitativeAnalysisAuditGenericName';

        //FME Subscription grid
        this.FME_SUBSCRIPTION_GRID_CONTAINER = 'fmeSubscriptionGridContainer';
        this.FME_SUBSCRIPTION_GRID_GENERIC_NAME = 'fmeSubscriptionGridGenericName';

        // CM Process List
        this.CM_PROCESS_LIST_GRID_CONTAINER = 'cmProcessListGridContainer';
        this.CM_PROCESS_LIST_GRID_GENERIC_NAME = 'cmProcessListGridGenericName';
        this.CM_LIST_PIVOT_CONTAINER = 'cmProcessListPivotGridContainer';
        this.CM_LIST_PIVOT_GENERIC_NAME = 'cmProcessListPivotGridGenericName';

        // CM Action History
        this.CM_ACTION_HISTORY_GRID_CONTAINER = "cmActionHistoryGridContainer";
        this.CM_ACTION_HISTORY_GENERIC_NAME = "cmActionHistoryGenericName";

        // CM Type
        this.CM_TYPE_LIST_GRID_CONTAINER = 'cmTypeListGridContainer';
        this.CM_TYPE_LIST_GRID_GENERIC_NAME = 'cmTypeListGridGenericName';

        // CM Void Grid
        this.CM_VOID_LIST_GRID_CONTAINER = 'cmVoidGridContainer';
        this.CM_VOID_LIST_GENERIC_NAME =  "cmVoidListGenericName";

        //RSK LIST
        this.RSK_PRODUCT_QUALITY_LIST_GRID_CONTAINER = 'rskProductQualityListGridContainer';
        this.RSK_PRODUCT_QUALITY_LIST_GRID_GENERIC_NAME = 'rskProductQualityListGridGenericName';

        //RSK Potential Areas Of Impact
        this.POTENTIAL_AREAS_OF_IMPACT_LIST_GRID_CONTAINER = 'rskPotAreaOfImpactGridContainer';
        this.POTENTIAL_AREAS_OF_IMPACT_LIST_GRID_GENERIC_NAME = 'rskPotAreaOfImpactGenericName';

        // Personnel Agent Active directory and Database Mapping grid
        this.ACTIVE_DIR_AND_AGENT_DB_FIELD_MAP_GRID_CONTAITER = 'activeDirectoryAgentDBMappingGridContainer';
        this.ACTIVE_DIR_AND_AGENT_DB_FIELD_MAP_GRID_GENERIC_NAME = 'activeDirectoryAgentDBMappingGridGenName';

        //Change Disposition grid
        this.CM_CHANGE_DISPOSITION_LIST_GRID_CONTAINER = 'cmChangeDispositionListGridContainer';
        this.CM_CHANGE_DISPOSITION_LIST_GENERIC_NAME = 'cmChangeDispositionListGenericName';

        //Change Classification grid
        this.CM_CHANGE_CLASSIFICATION_LIST_GRID_CONTAINER = 'cmChangeClassificationListGridContainer';
        this.CM_CHANGE_CLASSIFICATION_LIST_GENERIC_NAME = 'cmChangeClassificationListGenericName';

        //Change Priority grid
        this.CM_CHANGE_PRIORITY_LIST_GRID_CONTAINER = 'cmChangePriorityListGridContainer';
        this.CM_CHANGE_PRIORITY_LIST_GENERIC_NAME = 'cmChangePriorityListGenericName';

        this.LOCAL_STORAGE_KEYS = {
            "MFG_PLAN_REPORT_INCLUDE_ATTACHMENTS":  'mfgPlanReportIncludeAttachments',
            "MFG_PLAN_REPORT_INCLUDE_HEADER_IMAGE": 'mfgPlanReportIncludeHeaderImage'
        };

        //RI Traceable Element Select Grid
        this.RI_TRACEABLE_ELEMENT_SELECT_GRID_CONTAINER = 'riTraceableElementSelectGridContainer';
        this.RI_TRACEABLE_ELEMENT_SELECT_GRID_GENERIC_NAME = 'riTraceableElementSelectGridGenericName';

        // CM Type List For CM Create
        this.SELECT_CM_TYPE_LIST_GRID_CONTAINER = "selectCMTypeListGridContainer";
        this.SELECT_CM_TYPE_LIST_GRID_GENERIC_NAME = "selectCMTypeListGridGenericName";

        // Item Master Interval Control List Grid
        this.INTERVAL_CONTROL_LIST_GRID_CONTAINER = 'intervalControlListGridContainer';
        this.INTERVAL_CONTROL_LIST_GRID_GENERIC_NAME = 'intervalControlListGridGenericName';

        // Log Events Header Interval Control List Grid
        this.HEADER_INTERVAL_CONTROL_LIST_GRID_CONTAINER = 'headerIntervalControlListGridContainer';
        this.HEADER_INTERVAL_CONTROL_LIST_GRID_GENERIC_NAME = 'headerIntervalControlListGridGenericName';

        // Event Type List Grid
        this.EVENT_TYPE_LIST_GRID_CONTAINER = 'eventTypeListGridContainer';
        this.EVENT_TYPE_LIST_GRID_GENERIC_NAME = 'eventTypeListGridGenericName';

        // Traceable Configuration Event Type List Grid
        this.TC_EVENT_TYPE_LIST_GRID_CONTAINER = 'tcEventTypeListGridContainer';
        this.TC_EVENT_TYPE_LIST_GRID_GENERIC_NAME = 'tcEventTypeListGridGenericName';

        // Events List grid
        this.EVENTS_LIST_GRID_CONTAINER = "eventsListGridContainer";
        this.EVENTS_LIST_GENERIC_NAME = "eventsListGenericName";

        // Events Audit List grid
        this.EVENTS_AUDIT_LIST_GRID_CONTAINER = "eventsAuditListGridContainer";
        this.EVENTS_AUDIT_LIST_GENERIC_NAME = "eventsAuditListGenericName";

        // Event Part Number Relation List grid
        this.EVENT_PART_NUMBER_REL_LIST_GRID_CONTAINER = "eventPartNumberRelListGridContainer";
        this.EVENT_PART_NUMBER_REL_LIST_GENERIC_NAME = "eventPartNumberRelListGenericName";

        // Event Segment Relation List grid
        this.EVENT_SEGMENT_REL_LIST_GRID_CONTAINER = "eventSegmentRelListGridContainer";
        this.EVENT_SEGMENT_REL_LIST_GENERIC_NAME = "eventSegmentRelListGenericName";

        // Event Segment Relation Related Part Number List grid
        this.EVENT_SEGMENT_REL_PARTS_LIST_GRID_CONTAINER = "eventSegmentRelPartsListGridContainer";
        this.EVENT_SEGMENT_REL_PARTS_LIST_GENERIC_NAME = "eventSegmentRelPartsListGenericName";

        // CM Processsing List Grid
        this.CM_PROCESSING_GRID_CONTAINER = 'cmProcessingGridContainer';
        this.CM_PROCESSING_GRID_GENERIC_NAME = 'cmProcessingGridGenericName';

        // Log Events List grid
        this.LOG_EVENTS_LIST_GRID_CONTAINER = "logEventsListGridContainer";
        this.LOG_EVENTS_LIST_GENERIC_NAME = "logEventsListGenericName";

        // Log Events Log Event List grid
        this.LOG_EVENTS_LOG_EVENT_LIST_GRID_CONTAINER = "logEventsLogEventListGridContainer";
        this.LOG_EVENTS_LOG_EVENT_LIST_GENERIC_NAME = "logEventsLogEventListGenericName";

        this.DEFUALT_FROM_EMAIL = "donotreply@tipqa.com";

        this.CONDITIONAL_FORMAT_EMAIL_TEMPLATE_MODULE_TYPE = "CONDITIONAL_FORMAT";
        this.CONDITIONAL_FORMAT_DEFAULT_EMAIL_TEMPLATE_DESC_SFE = "Shop Floor Notification";

        // Asset Usage Entry modal grids.
        this.INSPECTION_CRITERIA_LIST_GRID_CONTAINER = "inspectionCriteriaListGridContainer";
        this.INSPECTION_CRITERIA_LIST_GENERIC_NAME = "inspectionCriteriaListGenericName";
        this.ASSETS_LISTING_LIST_GRID_CONTAINER = "assetsListingListGridContainer";
        this.ASSETS_LISTING_LIST_GENERIC_NAME = "assetsListingListGenericName";
        this.ASSETS_RECORDED_LIST_GRID_CONTAINER = "assetsRecordedListGridContainer";
        this.ASSETS_RECORDED_LIST_GENERIC_NAME = "assetsRecordedListGenericName";
        this.ASSETS_RECORDED_HISTORY_LIST_GRID_CONTAINER = "assetsRecordedHistoryListGridContainer";
        this.ASSETS_RECORDED_HISTORY_LIST_GENERIC_NAME = "assetsRecordedHistoryListGenericName";

        this.CONDITIONAL_FORMAT_OPERATION_GROUPS = {
            "text":            'text',
            "tcmDate":         'tcmDate',
            "numeric":         'numeric',
            "fmSegmentType":   'fmSegmentType',
            "eventType":       'eventType',
            "controlType":     'controlType',
            "date":            'date',
            "transactionType": 'transactionType'
        };

        this.CONDITIONAL_FORMAT_MODULE_NAMES = {
            "TCM_INVENTORY_MASTER": "TCM_INVENTORY_MASTER",
            "TCM_VIEW_TRANSACTION": "TCM_VIEW_TRANSACTION",
            "TCM_VIEW_ALLOCATION":  "TCM_VIEW_ALLOCATION",
            "FLEET_MANAGEMENT":     "FM"
        };

        this.CONDITIONAL_FORMAT = {
            "TCM_INVENTORY_MASTER": {
                "partNumber": {
                    "operation":   'text',
                    "columnValue": 'partNumber'
                },
                "shelfLifeExpirationDate": {
                    "operation":   'tcmDate',
                    "columnValue": 'shelfLifeExpirationDate'
                }
            },
            "TCM_VIEW_TRANSACTION": {
                "partNumber": {
                    "operation":   'text',
                    "columnValue": 'partNumber'
                },
                "shelfLifeExpirationDate": {
                    "operation":   'tcmDate',
                    "columnValue": 'shelfLifeExpirationDate'
                },
                "roomTemperatureExpirationDate": {
                    "operation":   'tcmDate',
                    "columnValue": 'roomTemperatureExpirationDate'
                },
                "shelfLifeWipExpirationDate": {
                    "operation":   'tcmDate',
                    "columnValue": 'shelfLifeWipExpirationDate'
                },
                "coolerExpirationDate": {
                    "operation":   'tcmDate',
                    "columnValue": 'coolerExpirationDate'
                },
                "remainingRoomMinutes": {
                    "operation":   'numeric',
                    "columnValue": 'remainingRoomMinutes'
                },
                "inventoryStatus": {
                    "operation":   'text',
                    "columnValue": 'inventoryStatus'
                },
                "transactionType": {
                    "operation":   'transactionType',
                    "columnValue": 'transactionType'
                },
            },
            "TCM_VIEW_ALLOCATION": {
                "partNumber": {
                    "operation":   'text',
                    "columnValue": 'partNumber'
                },
                "shelfLifeExpirationDate": {
                    "operation":   'tcmDate',
                    "columnValue": 'shelfLifeExpirationDate'
                },
                "roomTemperatureExpirationDate": {
                    "operation":   'tcmDate',
                    "columnValue": 'roomTemperatureExpirationDate'
                },
                "remainingCoolerMinutes": {
                    "operation":   'numeric',
                    "columnValue": 'remainingCoolerMinutes'
                },
                "coolerExpirationDate": {
                    "operation":   'tcmDate',
                    "columnValue": 'coolerExpirationDate'
                },
                "matHandlingExpLifeDate": {
                    "operation":   'tcmDate',
                    "columnValue": 'matHandlingExpLifeDate'
                },
                "shelfLifeWipExpirationDate": {
                    "operation":   'tcmDate',
                    "columnValue": 'shelfLifeWipExpirationDate'
                },
                "dateCured": {
                    "operation":   'date',
                    "columnValue": 'dateCured'
                }
            },
            "FLEET_MANAGEMENT": {
                // "controlType": {
                //     "operation":   'controlType',
                //     "columnValue": 'controlType'
                // },
                // "eventType": {
                //     "operation":   'eventType',
                //     "columnValue": 'eventType'
                // },
                "segmentName": {
                    "operation":   'text',
                    "columnValue": 'segmentName'
                },
                "segmentType": {
                    "operation":   'fmSegmentType',
                    "columnValue": 'segmentType'
                },
                "intervalHours": {
                    "operation":   'numeric',
                    "columnValue": 'intervalHours'
                },
                "intervalHoursWarn": {
                    "operation":   'numeric',
                    "columnValue": 'intervalHoursWarn'
                },
                "intervalHoursLifeLimit": {
                    "operation":   'numeric',
                    "columnValue": 'intervalHoursLifeLimit'
                },
                "intervalHoursLifeLimitWarn": {
                    "operation":   'numeric',
                    "columnValue": 'intervalHoursLifeLimitWarn'
                },
                "intervalUse": {
                    "operation":   'numeric',
                    "columnValue": 'intervalUse'
                },
                "intervalUseWarn": {
                    "operation":   'numeric',
                    "columnValue": 'intervalUseWarn'
                },
                "intervalUseLifeLimit": {
                    "operation":   'numeric',
                    "columnValue": 'intervalUseLifeLimit'
                },
                "intervalUseLifeLimitWarn": {
                    "operation":   'numeric',
                    "columnValue": 'intervalUseLifeLimitWarn'
                }
            }
        };

        // CM Type relation approval group
        this.CM_TYPE_REL_APPROVAL_GROUP_LIST_GRID_CONTAINER = "cmTypeRelApprovalGroupListGridContainer";
        this.CM_TYPE_REL_APPROVAL_GROUP_LIST_GRID_GENERIC_NAME = "cmTypeRelApprovalGroupListGridName";

        // CM Type relation Task Plan Template
        this.CM_TYPE_REL_TASK_PLAN_TEMPLATE_GRID_CONTAINER = "cmTypeRelTaskPlanTemplateGridContainer";
        this.CM_TYPE_REL_TASK_PLAN_TEMPLATE_GENERIC_NAME = "cmTypeRelTaskPlanTemplateGridName";

        // CM Type Process Report Type grid
        this.CM_TYPE_REL_PROCESS_REPORT_LIST_GRID_CONTAINER = "cmTypeRelProcessReportListGridContainer";
        this.CM_TYPE_REL_PROCESS_REPORT_LIST_GENERIC_NAME = "cmTypeRelProcessReportListGenericName";

        // Cm Type CA Type Relation grid
        this.CM_TYPE_REL_CA_TYPE_GRID_CONTAINER = "cmTypeRelCaTypeGridContainer";
        this.CM_TYPE_REL_CA_TYPE_GRID_GENERIC_NAME = "cmTypeRelCaTypeGridGenericName";

        // CM Task Plan Grid
        this.CM_TASK_PLAN_GRID_CONTAINER = "cmTaskPlanGridContainer";
        this.CM_TASK_PLAN_GRID_GENERIC_NAME = "cmTaskPlanGridGenericName";
        this.CM_TASK_CODE_GRID_CONTAINER = "cmTaskCodeGridContainer";
        this.CM_TASK_PLAN_TEMPLATE_UPPER_GRID_CONTAINER = "cmTaskPlanTemplateUpperGridContainer";
        this.CM_TASK_PLAN_TEMPLATE_LOWER_GRID_CONTAINER = "cmTaskPlanTemplateLowerGridContainer";

        // CM Approvals
        this.CM_APPROVALS_GRID_CONTAINER = "cmApprovalsGridContainer";
        this.CM_APPROVALS_GRID_GENERIC_NAME = "cmApprovalsGridGenericName";

        //CM Subscription Grid
        this.CM_SUBSCRIPTION_GRID_CONTAINER = "cmSubscriptionGridContainer";
        this.CM_SUBSCRIPTION_GRID_GENERIC_NAME = "cmSubscriptionGridGenericName";

        //CM Process Report Type
        this.CM_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER = "cmProcessReportTypeListGridContainer";
        this.CM_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME = "cmProcessReportTypeListGridGenericName";

        //CM Escalation Grid
        this.CM_ESCALATION_LIST_GENERIC_NAME =  "cmEscalationListGenericName";
        this.CM_ESCALATION_LIST_GRID_CONTAINER =  "cmEscalationListContainer";
        this.UI_CONFIG_LANGUAGE_CHANGED_BROADCAST = "UI_CONFIG_LANGUAGE_CHANGED";

        //find form use cases
        this.FIND_FORM_USE_CASES = {};
        this.FIND_FORM_USE_CASES.CM_TYPE_SELECT = "cmTypeSelect";

        // Consumable Item Grid
        this.CONSUMABLE_ITEM_LIST_GRID_CONTAINER = "consumableItemListGridContainer";
        this.CONSUMABLE_ITEM_LIST_GENERIC_NAME = "consumableItemListGenericName";

        // Consumable Inventory Grid
        this.CONSUMABLE_INV_LIST_GRID_CONTAINER = "consumableItemListGridContainer";
        this.CONSUMABLE_INV_LIST_GENERIC_NAME = "consumableItemListGenericName";

        // View Consumable Transactions Grid
        this.VIEW_CONSUMABLE_TRANSACTIONS_GRID_CONTAINER = "viewConsumableTransactionsListGridContainer";
        this.VIEW_CONSUMABLE_TRANSACTIONS_GENERIC_NAME = "viewConsumableTransactionsListGenericName";

        // Consumable Transaction Out Grid
        this.CONSUMABLE_TRANSACTION_OUT_GRID_CONTAINER = "consumableTransactionOutListGridContainer";
        this.CONSUMABLE_TRANSACTION_OUT_GENERIC_NAME = "consumableTransactionOutListGenericName";

        // Consumable Transaction In Grid
        this.CONSUMABLE_TRANSACTION_IN_GRID_CONTAINER = "consumableTransactionInListGridContainer";
        this.CONSUMABLE_TRANSACTION_IN_GENERIC_NAME = "consumableTransactionInListGenericName";

        // AM Pass Fail Code list
        this.AM_PASS_FAIL_CODE_GRID_CONTAINER = "amPassFailCodeListGridContainer";
        this.AM_PASS_FAIL_CODE_GENERIC_NAME = "amPassFailCodeListGenericName";

        this.DEFAULT_ERROR_NOTIFICATION_TEMPLATE_FOR_INTERFACE = "DEFAULT Agent Error Notification";

        // SFE Action Items List
        this.ACTION_ITEMS_GRID_CONTAINER = "actionItemsGridContainer";
        this.ACTION_ITEMS_GRID_GENERIC_NAME = "actionItemsGridGenericName";
        this.SFE_ACTION_ITEM_EMAIL_TEMPLATE = "SFE Action Item Notification";

        // SFE Action Items History List
        this.ACTION_ITEMS_HISTORY_GRID_CONTAINER = "actionItemHistoryListGridContainer";
        this.ACTION_ITEMS_HISTORY_GRID_GENERIC_NAME = "actionItemHistoryListGridGenericName";

        // char management part num/part rev grid
        this.PART_NUM_PART_REV_CONTAINER = "charMangCritPartNumPartRevGridContainer";

        // AC Ttile Occupation List
        this.TITLE_OCCUPATION_GRID_CONTAINER = "titleOccupationGridContainer";
        this.TITLE_OCCUPATION_GRID_GENERIC_NAME = "titleOccupationGridGenericName";

        // MD Risk Assessment Level grid
        this.RISK_ASSESSMENT_GRID_CONTAINER = "riskAssessmentGridContainer";
        this.RISK_ASSESSMENT_GRID_GENERIC_NAME = "riskAssessmentGridGenericName";

        this.APQ_STATUS_PRESENTATION_MODAL_GRID_CONTAINER = 'APQ_STATUS_PRESENTATION_MODAL_GRID_CONTAINER';

        //Approval Group Supplier Access
        this.APPROVAL_GROUP_SUPPLIER_ACCESS_GRID_CONTAINER = "approvalGroupSupplierAccessGridContainer";
        this.APPROVAL_GROUP_SUPPLIER_ACCESS_GENERIC_NAME = "approvalGroupSupplierAccessGenericName";
        this.APPROVAL_GROUP_SUPPLIER_HISTORY_GRID_CONTAINER = "approvalGroupSupplierHistoryGridContainer";
        this.APPROVAL_GROUP_SUPPLIER_HISTORY_GENERIC_NAME = "approvalGroupSupplierHistoryGenericName";

        //Tcm Host Inventory
        this.TCM_HOST_INVENTORY_LIST_GRID_CONTAINER = "tcmHostInventoryGridContainer";
        this.TCM_HOST_INVENTORY_LIST_GRID_GENERIC_NAME = "tcmHostInventoryGridGenericName";

        //Group management completetion validation status
        this.GROUP_MANAGEMENT_VALIDATION_NOT_STARTED = "not started";
        this.GROUP_MANGEMENT_VALIDATION_COMPLETED = "completed";
        this.GROUP_MANAGEMENT_VALIDATION_FAILED = "failed";
        this.GROUP_MANAGEMENT_DATA_SEGMENT_VALIDATION_FAILED = "failedWithDataSegment";

        // SFE traceability Bom Grid
        this.SFE_TRACEABILITY_BOM_GRID_CONTAINER = "sfeTraceabilityBomGridContainer";
        this.SFE_TRACEABILITY_BOM_GRID_GENERIC_NAME = "sfeTraceabilityBomGridGenericName";

        // Dashboard Work Order Inspection Call Board Grid
        this.WORK_ORDER_CALL_BOARD_GRID_CONTAINER = "workOrderCallBoardGridContainer";
        this.WORK_ORDER_CALL_BOARD_GENERIC_NAME = "workOrderCallBoardGridGenericName";
    }
}

export default Enums;
