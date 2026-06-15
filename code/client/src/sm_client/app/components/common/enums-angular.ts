// LINT_TAG 85794C45228F3DAD17441D3DA8C44822877810940DEF3E3RSK59C5BDC31F659755
'use strict';

import { BasicDropdownElement } from "../../types/tipBasicTypes";

export class Enums {

  GRID_CONTAINERS_GENERIC_NAMES = GRID_CONTAINERS_GENERIC_NAMES;
  gtPmType = gtPmType;
  gtPmChoice = gtPmChoice;
  gtCalibrationChoice = gtCalibrationChoice;
  gtProcessChoice = gtProcessChoice;
  VALIDATION_TYPE = VALIDATION_TYPE;
  ITEM_MASTER_HOLD = ITEM_MASTER_HOLD;
  LOCAL_STORAGE_KEYS = LOCAL_STORAGE_KEYS;
  MODULE_NAME = MODULE_NAME;
  MESSAGE_TYPE = MESSAGE_TYPE;
  SUPPLIER_PERFORMANCE_BY_MONTH_TYPE = SUPPLIER_PERFORMANCE_BY_MONTH_TYPE
  SUPPLIER_PERFORMANCE_BY_PROCESS_TYPE = SUPPLIER_PERFORMANCE_BY_PROCESS_TYPE;
  SUPPLIER_PERFORMANCE_ACTIVITY_TYPE = SUPPLIER_PERFORMANCE_ACTIVITY_TYPE;
  LOGGING_LEVEL = LOGGING_LEVEL;
  TM_SKILL_LEVEL_TABS = TM_SKILL_LEVEL_TABS;
  EMAIL_TEMPLATE_NAMES = EMAIL_TEMPLATE_NAMES;
  STATUS_CODE_TYPE = STATUS_CODE_TYPE;
  INFO_DRILLDOWN_TYPE = INFO_DRILLDOWN_TYPE;
  DOMAIN_EVENT_TYPES = DOMAIN_EVENT_TYPES;
  CODE_MAINTENANCE_TABS = CODE_MAINTENANCE_TABS;
  MESSAGE_DIALOG_BOX = MESSAGE_DIALOG_BOX;
  CHANAGE_MANAGEMENT_ENUMS = CHANAGE_MANAGEMENT_ENUMS;
  FIND_FORM_USE_CASES = FIND_FORM_USE_CASES;
  frequencyTypeList = frequencyTypeList;
  COLLAPSIBLE_PANEL_STATE = COLLAPSIBLE_PANEL_STATE;
  INVENTORY_STATUS_TYPES = INVENTORY_STATUS_TYPES;
  POP_UP_5_WHY_TITLES = POP_UP_5_WHY_TITLES;
  SAP_VERSION = SAP_VERSION;

  constructor() {};
}

export enum GRID_CONTAINERS_GENERIC_NAMES {
    // AC > Country Code
    COUNTRY_CODE_GRID_CONTAINER = "countryCodeGridContainer",
    COUNTRY_CODE_GRID_GENERIC_NAME = "countryCodeGridGenericName",

    // AC-> Logged In Users
    LOGGED_IN_USERS_GRID_CONTAINER = 'loggedInUsersGridContainer',
    LOGGED_IN_USERS_GRID_GENERIC_NAME = 'loggedInUsersGridGenericName',

    // MD > Part Criticality
    PART_CRITICALITY_CODE_GRID_CONTAINER = "partCriticalityCodeGridContainer",
    PART_CRITICALITY_CODE_GRID_GENERIC_NAME = "partCriticalityCodeGridGenericName",

    // MD > Machine Code
    MACHINE_CODE_GRID_CONTAINER = "machineCodeGridContainer",
    MACHINE_CODE_GRID_GENERIC_NAME = "machineCodeGridGenericName",

    // AC > Transaction Log
    TRANSACTION_LOG_GRID_CONTAINER = "transactionLogGridContainer",
    TRANSACTION_LOG_GRID_GENERIC_NAME = "transactionLogGridGenericName",

    // MD > Standard Text
    STANDARD_TEXT_GRID_CONTAINER = "standardTextGridContainer",
    STANDARD_TEXT_GRID_GENERIC_NAME = "standardTextGridGenericName",

    // MD > Warehouse
    WAREHOUSE_LIST_GRID_CONTAINER = "warehouseListGridContainer",
    WAREHOUSE_LIST_GRID_GENERIC_NAME = "warehouseListGridGenericName",

  // CH > Letter Type
  CH_LETTER_TYPE_LIST_GRID_CONTAINER = "chLetterTypeGridContainer",
  CH_LETTER_TYPE_LIST_GRID_GENERIC_NAME = "chLetterTypeGridGenericName",

    // AC > Mass Doc Reassignment
    MASS_DOC_REASSIGNMENT_GRID_CONTAINER = "massDocReassignmentGridContainer",
    MASS_DOC_REASSIGNMENT_GRID_GENERIC_NAME = "massDocReassignmentGridGenericName",

    // AC > Work Day
    AC_WORK_DAY_GRID_CONTAINER = "acWorkDayGridContainer",
    AC_WORK_DAY_GRID_GENERIC_NAME = "acWorkDayGridGenericName",

    // MD > Action
    ACTION_LIST_GRID_CONTAINER = "actionGridContainer",
    ACTION_LIST_GRID_GENERIC_NAME = "actionListGridGenericName",

    // MD > Inspection Level
    INSPECTION_LEVEL_GRID_CONTAINER = "inspectionLevelGridContainer",
    INSPECTION_LEVEL_GRID_GENERIC_NAME = "inspectinLevelGridGenericName",

    // MD > Bin Location
    BIN_LOCATION_LIST_GRID_CONTAINER = "binLocationGridContainer",
    BIN_LOCATION_LIST_GRID_GENERIC_NAME = "binLocationListGenericName",

    // MD > Defect Code
    MD_DEFECT_CODE_LIST_GRID_CONTAINER = "mdDefectCodeGridContainer",
    MD_DEFECT_CODE_LIST_GENERIC_NAME = "mdDefectCodeGridGenericName",

    //MD Category Code
    MD_CATEGORY_CODE_LIST_GRID_CONTAINER = "mdCategoryCodeGridContainer",
    MD_CATEGORY_CODE_LIST_GRID_GENERIC_NAME = "mdCategoryCodeGridGenericName",

    // MD > Complaint Code
    MD_COMPLAINT_CODE_LIST_GRID_CONTAINER = "mdComplaintCodeGridContainer",
    MD_COMPLAINT_CODE_LIST_GENERIC_NAME = "mdComplaintCodeGridGenericName",

    // MD > Finding Code
    FINDING_CODE_GRID_CONTAINER = "findingCodeGridContainer",
    FINDING_CODE_GRID_GENERIC_NAME = "findingCodeGridGenericName",

    // MD Fracas
    MD_FRACAS_LIST_GRID_CONTAINER = "mdFracasGridContainer",
    MD_FRACAS_LIST_GENERIC_NAME = "mdFracasGridGenericName",

 //MD > Product Group
  PRODUCT_GROUP_LIST_GRID_CONTAINER = "productGroupGridContainer",
  PRODUCT_GROUP_LIST_GRID_GENERIC_NAME = "productGroupListGenericName",

 // MD > Factory Code
  FACTORY_CODE_GRID_CONTAINER = 'factoryCodeGridContainer',
  FACTORY_CODE_GRID_GENERIC_NAME = 'factoryCodeGridGenericName',

    // MD > Defect Location
    MD_DEFECT_LOCATION_LIST_GRID_CONTAINER = "mdDefectLocationGridContainer",
    MD_DEFECT_LOCATION_GENERIC_NAME = "mdDefectLocationGridGenericName",

    // MD Product Subgroup
    MD_PRODUCT_SUBGROUP_GRID_CONTAINER = "mdProductSubgroupGridContainer",
    MD_PRODUCT_SUBGROUP_GENERIC_NAME = "mdProductSubgroupGridGenericName",

    // MD Part Group
    PART_GROUP_LIST_GRID_CONTAINER = 'partGroupListGridContainer',
    PART_GROUP_LIST_GRID_GENERIC_NAME = 'partGroupListGridGenericName',
    PART_GROUP_CLAUSE_CODE_RELATION_GRID_CONTAINER = 'partGroupClauseCodeRelationGridContainer',
    PART_GROUP_CLAUSE_CODE_RELATION_GRID_GENERIC_NAME = 'partGroupClauseCodeRelationGridGenericName',

    // MD Planning Type
    PLANNING_TYPE_GRID_CONTAINER = "planningTypeGridContainer",
    PLANNING_TYPE_GRID_GENERIC_NAME = "planningTypeGridGenericName",

    // MD > End Use Part/Model
    END_USE_PART_MODEL_LIST_GRID_CONTAINER = "endUsePartModelGridContainer",
    END_USE_PART_MODEL_LIST_GRID_GENERIC_NAME = "endUsePartModelListGridGenericName",

    //END USE PART MODEL LOGINID LIST GRID
    END_USE_PART_MODEL_LOGIN_ID_RELATION_LIST_GRID_CONTAINER = "endUsePartModelLoginIdRelationListGridContainer",
    END_USE_PART_MODEL_LOGIN_ID_RELATION_LIST_GENERIC_NAME = "endUsePartModelLoginIdRelationListGridGenericName",
    // MD Project
    PROJECT_LIST_CODE_MAINTENANCE_GRID_CONTAINER = "projectCodeMaintenanceGridContainer",
    PROJECT_LIST_CODE_MAINTENANCE_GENERIC_NAME = "projectCodeMaintenanceGridGenericName",

    //MD Job Type
    TM_JOB_TYPE_LIST_GRID_CONTAINER = "tmJobTypeListGridContainer",
    TM_JOB_TYPE_LIST_GRID_GENERIC_NAME = "tmJobTypeListGridGenericName",

    // MD > Process Code
    PROCESS_CODE_GRID_CONTAINER = 'processCodeGridContainer',
    PROCESS_CODE_GRID_GENERIC_NAME = 'processCodeGridGenericName',
    //MD > Criteria Classification
    CRITERIA_CLASSIFICATION_GRID_CONTAINER = "criteriaClassificationGridContainer",
    CRITERIA_CLASSIFICATION_GRID_GENERIC_NAME = "criteriaClassificationGridGenericName",

    //MD > Approval Reject Reason
    APPR_REJECT_LIST_GRID_CONTAINER = "apprRejectGridContainer",
    APPR_REJECT_LIST_GRID_GENERIC_NAME = "apprRejectGridGenericName",

    // MD Work Order Type
    WORK_ORDER_TYPE_LIST_GRID_CONTAINER = "workOrderTypeListGridContainer",
    WORK_ORDER_TYPE_LIST_GRID_GENERIC_NAME = "workOrderTypeListGridGenericName",

    // MD Program Code
    MD_PROGRAM_CODE_GRID_CONTAINER = "mdProgramCodeGridContainer",
    MD_PROGRAM_CODE_GENERIC_NAME = "mdProgramCodeGridGenericName",

    // MD Manufacturer
    MD_MANUFACTURER_GRID_CONTAINER = 'mdManufacturerGridContainer',
    MD_MANUFACTURER_GRID_GENERIC_NAME = 'mdManufacturerGridGenericName',

  // AC > Export Classification
  EXPORT_CLASSIFICATION_LIST_GRID_CONTAINER = "CodeMaintenanceExportClassificationGridContainer",
  EXPORT_CLASSIFICATION_LIST_GENERIC_NAME = "CodeMaintenanceExportClassification",

  // MD > Cause Code
  MD_CAUSE_CODE_LIST_GRID_CONTAINER = "mdCauseCodeGridContainer",
  MD_CAUSE_CODE_LIST_GENERIC_NAME = "mdCauseCodeGridGenericName",

    // AC > Record Lock
    AC_RECORD_LOCK_LIST_GRID_CONTAINER = 'acRecordLockGridContainter',
    MD_AC_RECORD_LOCK_LIST_GRID_GENERIC_NAME = 'acRecordLockGridGenericName',

    // MD > Personnel Class
    TM_PERSONNEL_CLASS_LIST_GRID_CONTAINER = "tmPersonnelClassListGridContainer",
    TM_PERSONNEL_CLASS_LIST_GRID_GENERIC_NAME = "tmPersonnelClassListGridGenericName",

  //AC > TM Personnel Type
  TM_PERSONNEL_TYPE_LIST_GRID_CONTAINER = 'tmPersonnelTypeListGridContainer',
  TM_PERSONNEL_TYPE_LIST_GRID_GENERIC_NAME = 'tmPersonnelTypeListGridContainerName',

    // AC > Department
    DEPARTMENT_LIST_GRID_CONTAINER = "CodeMaintenanceDepartmentListGridContainer",
    DEPARTMENT_LIST_GENERIC_NAME = "CodeMaintenanceDepartmentList",

    // AC Work Shift
    WORK_SHIFT_LIST_GRID_CONTAINER = "CodeMaintenanceWorkShiftGridContainer",
    WORK_SHIFT_LIST_GENERIC_NAME = "CodeMaintenanceWorkShift",

    // CH Customer Type
    CH_CUSTOMER_TYPE_LIST_GRID_CONTAINER = 'chCustomerTypeListGridContainer',
    CH_CUSTOMER_TYPE_LIST_GRID_GENERIC_NAME = 'chCustomerTypeListGridGenericName',

    // AC > Title/Occupation
    TITLE_OCCUPATION_LIST_GRID_CONTAINER = 'titleOccupationListGridContainer',
    TITLE_OCCUPATION_LIST_GENERIC_NAME = 'titleOccupationListGenericName',

    // AM > Pass FAil Code
    AM_PASS_FAIL_CODE_GRID_CONTAINER = 'ampfListGridContainer',
    AM_PASS_FAIL_CODE_GRID_GENERIC_NAME = 'ampfListGridGenericName',

    // MD > Task Code
    MD_TASK_CODE_GRID_CONTAINER = 'mdTaskCodeGridContainer',
    MD_TASK_CODE_GRID_GENERIC_NAME = 'mdTaskCodeGridGenericName',

    // AM > Audit Objective Comments
    AUDIT_OBJECTIVE_COMMENTS_GRID_CONTAINER = 'aocListGridContainer',
    AUDIT_OBJECTIVE_COMMENTS_GRID_GENERIC_NAME = 'aocListGridGenericName',

  // FME > Detection Control
  DETECTION_CONTROL_LIST_GRID_CONTAINER = "detectionControlListGridContainer",
  DETECTION_CONTROL_LIST_GENERIC_NAME = "detectionControlListGenericName",

    //FME > Failure Mode List Grid
    FAILURE_MODE_LIST_GRID_CONTAINER = 'failureModeListGridContainer',
    FAILURE_MODE_LIST_GENERIC_NAME = 'failureModeListGenericName',

    //Change Classification grid
    CHANGE_CLASSIFICATION_GRID_CONTAINER = 'cmChangeClassificationListGridContainer',
    CHANGE_CLASSIFICATION_GRID_GENERIC_NAME = 'cmChangeClassificationListGenericName',

    // FME > Prevention Control List Grid
    PREVENTION_CONTROL_LIST_GRID_CONTAINER = 'preventionControlListGridContainer',
    PREVENTION_CONTROL_LIST_GENERIC_NAME = 'preventionControlListGenericName',

    // FME Approvals
    FME_APPROVALS_GRID_CONTAINER = "fmeApprovalsGridContainer",
    FME_APPROVALS_GRID_GENERIC_NAME = "fmeApprovalsGridGenericName",

    // FME History Grid
    FME_ACTION_HISTORY_GRID_CONTAINER = "fmeActionHistoryGridContainer",
    FME_ACTION_HISTORY_GENERIC_NAME = "fmeActionHistoryGenericName",

    // CH -> Environment List Grid
    ENVIRONMENT_GRID_CONTAINER = 'environmentGridContainer',
    ENVIRONMENT_GRID_GENERIC_NAME = 'environmentGridGenericName',

    // GT -> Stockroom List Grid
    STOCKROOM_GRID_CONTAINER = 'stockroomListGridContainer',
    STOCKROOM_GRID_GENERIC_NAME = 'stockRoomListGenericName',

    // Stock Room Location List Grid
    STOCK_ROOM_LOCATION_GRID_CONTAINER = 'stockRoomLocationListGridContainer',
    STOCK_ROOM_LOCATION_GRID_GENERIC_NAME = 'stockRoomLocationListGenericName',

    // MD Change Priority
    CHANGE_PRIORITY_GRID_CONTAINER = 'cmChangePriorityListGridContainer',
    CHANGE_PRIORITY_GRID_GENERIC_NAME = 'cmChangePriorityListGenericName',

    // Event Location
    EVENT_LOCATION_GRID_CONTAINER = 'eventLocationCodeMaintenanceListGridContainer',
    EVENT_LOCATION_GRID_GENERIC_NAME = 'eventLocationCodeMaintenanceListGridGenericName',

    // Manufacturer Site
    MANUFACTURER_SITE_GRID_CONTAINER = 'manufacturerSiteCodeMaintenanceListGridContainer',
    MANUFACTURER_SITE_GRID_GENERIC_NAME = 'manufacturerSiteCodeMaintenanceListGridGenericName',

    //Source Code
    SOURCE_CODE_GRID_CONTAINER = 'sourceCodeGridContainer',
    SOURCE_CODE_GRID_GENERIC_NAME = 'sourceCodeGridGenericName',

    //RI Code Maint RI Clause
    RI_CLAUSE_GRID_CONTAINER = "riClauseGridContainer",
    RI_CLAUSE_GRID_GENERIC_NAME = "riClauseListGridGenericName",
    //CA > Human Factory Category
    CA_HUMAN_FACTORY_CATEGORY_GRID_CONTAINER = 'caHumanFactoryCategoryListGridContainer',
    CA_HUMAN_FACTORY_CATEGORY_GRID_GENERIC_NAME = 'caHumanFactoryCategoryListGenericName',

    //Cost Work Type
    COST_WORK_TYPE_GRID_CONTAINER = 'costWorkTypeGridContainer',
    COST_WORK_TYPE_GRID_GENERIC_NAME = 'costWorkTypeGridGenericName',

    // asset limitation action
    ASSET_LIMITATION_GRID_GENERIC_NAME = "assetLimitationListGenericName",
    ASSET_LIMITATION_GRID_CONTAINER = "assetLimitationGridContainer",

    // Federal Supply Classification
    FEDERAL_SUPPLY_CLASSIFICATION_GRID_CONTAINER = "federalSupplyClassificationGridContainer",
    FEDERAL_SUPPLY_CLASSIFICATION_GRID_GENERIC_NAME = "federalSupplyClassificationListGenericName",
    //TM > Skill Classification
    TM_SKILL_CLASSIFICATION_GRID_CONTAINER = "tmSkillClassificationListGridContainer",
    TM_SKILL_CLASSIFICATION_GRID_GENERIC_NAME = "tmSkillClassificationListGridGenericName",

    //TM > Survey Follow Up Frequency
    TM_SURVEY_FOLLOW_UP_FREQ_GRID_CONTAINER = "tmSurveyFollowUpFreqListGridContainer",
    TM_SURVEY_FOLLOW_UP_FREQ_GRID_GENERIC_NAME = "tmSurveyFollowFreqListGridGenericName",

    //TM > Training Method
    TM_TRAINING_METHOD_GRID_CONTAINER = "tmTrainingMethodListGridContainer",
    TM_TRAINING_METHOD_GRID_GENERIC_NAME = "tmTrainingMethodListGridGenericName",

    //TM > Training Room Setup
    TM_ROOM_SETUP_GRID_CONTAINER = "tmRoomSetupListGridContainer",
    TM_ROOM_SETUP_GRID_GENERIC_NAME = "tmRoomSetupListGridGenericName",

  //TM > Training Type
  TM_TRAINING_TYPE_GRID_CONTAINER = "tmTrainingTypeListGridContainer",
  TM_TRAINING_TYPE_GRID_GENERIC_NAME = "tmTrainingTypeListGridGenericName",
 //CM > Change Disposition grid
  CM_CHANGE_DISPOSITION_LIST_GRID_CONTAINER = 'cmChangeDispositionListGridContainer',
  CM_CHANGE_DISPOSITION_LIST_GENERIC_NAME = 'cmChangeDispositionListGenericName',

  // GT > Asset Category
  ASSET_CATEGORY_LIST_GENERIC_NAME = "assetCategoryListGenericName",
  ASSET_CATEGORY_LIST_GRID_CONTAINER = "assetCategoryGridContainer",

    // GT > Asset Classification action
    ASSET_CLASSIFICATION_LIST_GENERIC_NAME = "assetClassificationListGenericName",
    ASSET_CLASSIFICATION_LIST_GRID_CONTAINER = "assetClassificationGridContainer",

    // GT > Asset Criticality Code list grid
    ASSET_CRITICALITY_LIST_GENERIC_NAME = "assetCriticalityListGenericName",
    ASSET_ASSET_CRITICALITY_LIST_GRID_CONTAINER = "assetCriticalityGridContainer",

    // GT > Federal Supply Code list grid
    FEDERAL_SUPPLY_CODE_LIST_GENERIC_NAME = "federalSupplyCodeListGenericName",
    FEDERAL_SUPPLY_CODE_LIST_GRID_CONTAINER = "federalSupplyCodeGridContainer",

    //GT > Interval Type
    INTERVAL_TYPE_GRID_CONTAINER = "intervalTypeGridContainer",
    INTERVAL_TYPE_GRID_GENERIC_NAME = "intervalTypeListGenericName",

    // procedure Code action
    PROCEDURE_CODE_GRID_CONTAINER = "procedureCodeGridContainer",
    PROCEDURE_CODE_GRID_GENERIC_NAME = "procedureCodeListGenericName",

    //TM > Escalation
    TM_ESCALATION_GRID_CONTAINER = 'tmEscalationGridContainer',
    TM_ESCALATION_GRID_GENERIC_NAME = 'tmEscalationGridGenericName',

    //SFE > Sfe Work Oder Priority
    SFE_WORK_ORDER_PRIORITY_GRID_CONTAINER = "sfeWorkOrderPriorityGridContainer",
    SFE_WORK_ORDER_PRIORITY_GRID_GENERIC_NAME = "sfeWorkOrderPriorityGridGenericName",

    //RSK Potential Areas Of Impact
    POTENTIAL_AREAS_OF_IMPACT_GRID_CONTAINER = 'rskPotAreaOfImpactGridContainer',
    POTENTIAL_AREAS_OF_IMPACT_GRID_GENERIC_NAME = 'rskPotAreaOfImpactGenericName',

    // Skill Level Overrride
    SKILL_LEVEL_OVERRIDE_LIST_GRID_CONTAINER = "skillLevelOverrideListGridContainer",
    SKILL_LEVEL_OVERRIDE_GENERIC_NAME = "skillLevelOverrideGenericName",

    // SM Capability Code
    CAPABILITY_CODE_GRID_CONTAINER = 'capabilityCodeListGridContainer',
    CAPABILITY_CODE_GRID_GENERIC_NAME = 'capabilityCodeListGridGenericName',

    // SM Qualitative Indicator
    QUALITATIVE_INDICATOR_GRID_CONTAINER = 'qualitativeIndicatorListGridContainer',
    QUALITATIVE_INDICATOR_GRID_GENERIC_NAME = 'qualitativeIndicatorListGridGenericName',

    // SM Supplier Type
    SUPPLIER_TYPE_GRID_CONTAINER = 'supplierTypeListGridContainer',
    SUPPLIER_TYPE_GRID_GENERIC_NAME = 'supplierTypeList',

    // SM Survey Approval Class
    SURVEY_APPROVAL_GRID_CONTAINER = 'surveyApprovalListGridContainer',
    SURVEY_APPROVAL_GRID_GENERIC_NAME = 'surveyApprovalListGridGenericName',

    // GT Asset Family
    ASSET_FAMILY_GRID_CONTAINER = 'assetFamilyListGridContainer',
    ASSET_FAMILY_GRID_GENERIC_NAME = 'assetFamilyListGridGenericName',

    // GT Consumable Item
    CONSUMABLE_ITEM_GRID_CONTAINER = 'consumableItemListGridContainer',
    CONSUMABLE_ITEM_GRID_GENERIC_NAME = 'consumableItemListGridGenericName',

    //GT Asset Repair
    ASSET_REPAIR_LIST_GRID_CONTAINER = 'assetRepairGridContainer',
    ASSET_REPAIR_LIST_GENERIC_NAME = 'assetRepairListGenericName',

    CONSUMABLE_INVENTORY_GRID_CONTAINER = 'consumableInventoryListGridContainer',
    CONSUMABLE_INVENTORY_GRID_GENERIC_NAME = 'consumableInventoryListGenericName',

  // NC > Standard Closure
  STANDARD_CLOSURE_LIST_GRID_CONTAINER = "standardClosureListGridContainer",
  STANDARD_CLOSURE_LIST_GENERIC_NAME = "standardClosureList",

  // GT > Industrial Security Classification list grid
  INDUSTRIAL_SECURITY_CLASSIFICATION_LIST_GENERIC_NAME = "industrialSecurityClassificationListGenericName",
  INDUSTRIAL_SECURITY_CLASSIFICATION_LIST_GRID_CONTAINER = "industrialSecurityClassificationListGridContainer",

    // NC > Standard Disposition
    STANDARD_DISPOSITION_LIST_GRID_CONTAINER = "standardDispositionListGridContainer",
    STANDARD_DISPOSITION_LIST_GENERIC_NAME = "standardDispositionListGenericName",

    //RI > Skip Lot
    RI_SKIP_LOT_GENERAL_GRID_CONTAINER = "riSkipLotGeneralListGridContainer",
    RI_SKIP_LOT_GENERAL_GRID_GENERIC_NAME = "riSkipLotGeneralListGridGenericName",

    // Skill Validation
    SKILL_VALIDATION_LIST_GRID_CONTAINER = 'skillValidationGridContainer',
    SKILL_VALIDATION_GENERIC_NAME = 'skillValidationGridGenericName',

    // View Consumable Transactions
    VIEW_CONSUMABLE_TRANSACTIONS_GRID_CONTAINER = 'viewConsumableTransactionsListGridContainer',
    VIEW_CONSUMABLE_TRANSACTIONS_GRID_GENERIC_NAME = 'viewConsumableTransactionsListGenericName',

  // ncVoid
  NC_VOID_GRID_CONTAINER = 'ncVoidListGridContainer',
  NC_VOID_GRID_GENERIC_NAME = 'ncVoidListGridGenericName',

    // RI > Priority By PO Line Number
    RI_PRIORITY_BY_PO_LINE_NUMBER_GRID_CONTAINER = 'riPriorityByPoLineNumberGridListContainer',
    RI_PRIORITY_BY_PO_LINE_NUMBER_GRID_GENERIC_NAME = 'riPriorityByPoLineNumberGridListGenericName',
    // Repair action
    REPAIR_GRID_CONTAINER = "repairGridContainer",
    REPAIR_GRID_GENERIC_NAME = "repairListGenericName",

    // Ri > Priority by Inspection List
    RI_PRIORITY_BY_INSPECTION_GRID_CONTAINER = 'riPriorityByInspectionListGridListContainer',
    RI_PRIORITY_BY_INSPECTION_GRID_GENERIC_NAME = 'riPriorityByInspectionListGridListGenericName',

  // RSK > Escalation
  RSK_ESCALATION_GRID_CONTAINER = 'rskEscalationListGridContainer',
  RSK_ESCALATION_GRID_GENERIC_NAME = 'rskEscalationListGridGenericName',

  // RI > By Part Number
  RI_PRIORITY_BY_PART_NUMBER_GRID_CONTAINER = "riPriorityByPartNumberGridContainer",
  RI_PRIORITY_BY_PART_NUMBER_GRID_GENERIC_NAME = "riPriorityByPartNumberGridGenericName",

    //RI > By Project
    RI_PRIORITY_BY_PROJECT_GRID_CONTAINER = "riPriorityByProjectGridContainer",
    RI_PRIORITY_BY_PROJECT_GRID_GENERIC_NAME = "riPriorityByProjectGridGenericName",

    //CH > Identification
    CH_ESCALATION_GRID_CONTAINER = "chEscalationGridContainer",
    CH_ESCALATION_GRID_GENERIC_NAME = "chEscalationGridGenericName",
    //APQ > APQ Void
    APQ_VOID_LIST_GENERIC_NAME = "apqVoidListGenericName",

    //FME Void Grid
    FME_VOID_LIST_GRID_CONTAINER = "fmeVoidListGridContainer",
    FME_VOID_LIST_GENERIC_NAME = "fmeVoidListGenericName",

    //FME Subscription grid
    FME_SUBSCRIPTION_GRID_CONTAINER = "fmeSubscriptionGridContainer",
    FME_SUBSCRIPTION_GRID_GENERIC_NAME = "fmeSubscriptionGridGenericName",

    //DM > DM Escalation
    DM_ESCALATION_GRID_CONTAINER = "dmEscalationListGridContainer",
    DM_ESCALATION_GRID_GENERIC_NAME = "dmEscalationListGenericName",

  // MD > Contract To Relation
  CONTRACT_TO_LOCATION_GRID_CONTAINER = "contractToLocationGridContainer",
  CONTRACT_TO_LOCATION_GRID_GENERIC_NAME = "contractToLocationGridGenericName",
  CONTRACT_TO_LOCATION_CODE_RELATION_GRID_CONTAINER = "contractToLocationCodeRelationGridContainer",
  CONTRACT_TO_LOCATION_CODE_RELATION_GRID_GENERIC_NAME = "contractToLocationCodeRelationGridGenericName",

    //NC Disposition Code Grid
    NC_DISPOSITION_CODE_GRID_CONTAINER = "ncDispositionCodeGridContainer",
    NC_DISPOSITION_CODE_GRID_GENERIC_NAME = "ncDispositionCodeGridGenericName",

    // NC Escalation grid
    NC_ESCALATION_GRID_CONTAINER = "ncEscalationGridContainer",
    NC_ESCALATION_GRID_GENERIC_NAME = "ncEscalationGridGenericName",

    // CM Escalation grid
    CM_ESCALATION_GRID_CONTAINER = "ncEscalationGridContainer",
    CM_ESCALATION_GRID_GENERIC_NAME = "ncEscalationGridGenericName",

    // SM > Supplier Status
    SUPPLIER_STATUS_GRID_CONTAINER = "supplierStatusListGridGenericName",
    SUPPLIER_STATUS_GRID_GENERIC_NAME = "supplierStatusListGridContainer",

    // DM KEYWORD
    KEY_WORD_GRID_CONTAINER = "keywordListGridGenericName",
    KEY_WORD_GRID_GENERIC_NAME = "keywordListGridContainer",

    // GT asset status
    ASSET_STATUS_GRID_CONTAINER = "assetStatusListGenericName",
    ASSET_STATUS_GRID_GENERIC_NAME = "assetStatusGridContainer",
    //Allocation Status
    ALLOCATION_STATUS_GRID_CONTAINER = "allocationStatusGridContainer",
    ALLOCATION_STATUS_GRID_GENERIC_NAME = "allocationStatusGridGenericName",

    // Inventory Status
    INVENTORY_STATUS_GRID_CONTAINER = "inventoryStatusGridContainer",
    INVENTORY_STATUS_GRID_GENERIC_NAME = "inventoryStatusGridGenericName",

    //MD> Contract To Location
    CONTRACT_TO_PROGRAM_RELATION_GRID_CONTAINER = 'contractToProgramRelGridContainer',
    CONTRACT_TO_PROGRAM_RELATION_GRID_GENERIC_NAME = 'contractToProgramRelGridGenericName',

    //MD > Adjustment Level
    SAMPLE_ADJUST_GRID_CONTAINER = 'sampleAdjustListGridContainer',
    SAMPLE_ADJUST_GRID_GENERIC_NAME = 'sampleAdjustListGridGenericName',

    // DM > Void Document
    DM_VOID_DOCUMENT_GRID_CONTAINER = 'dmVoidDocumentListGridContainer',
    DM_VOID_DOCUMENT_GRID_GENERIC_NAME = 'dmVoidDocumentListGridGenericName',

    // Ca > Void Corrective Action
    CA_VOID_GRID_CONTAINER = 'caVoidCorrectiveActionListGridContainer',
    CA_VOID_GRID_GENERIC_NAME = 'caVoidCorrectiveActionListGridGenericName',

    // Ca > Ca6mPopUp
    CA6M_POPUP_GRID_CONTAINER = 'ca6mPopUpGridContainer',
    CA6M_POPUP_ADD_CODES_GRID_CONTAINER = 'ca6mPopUpAddCodesGridContainer',

    // RSK Void
    RSK_VOID_LIST_GRID_CONTAINER = 'rskVoidGridContainer',
    RSK_VOID_LIST_GENERIC_NAME = "rskVoidListGenericName",

  //FME > Escalation
  FME_ESCALATION_GRID_CONTAINER =  "fmeEscalationListContainer",
  FME_ESCALATION_GRID_GENERIC_NAME =  "fmeEscalationListGenericName",

    //AM > Escalation
    AM_ESCALATION_GRID_CONTAINER = "amEscalationListContainer",
    AM_ESCALATION_GRID_GENERIC_NAME = "amEscalationListGenericName",

   //APQ Escalation Grid
    APQ_ESCALATION_GRID_CONTAINER =  "apqEscalationListGenericName",
    APQ_ESCALATION_GRID_GENERIC_NAME =  "apqEscalationListContainer",

    //CA Escalation Grid
    CA_ESCALATION_GRID_CONTAINER = "caEscalationListGridContainer",
    CA_ESCALATION_LIST_GENERIC_NAME = "caEscalationListGenericName",

    //CA Task Plan Grid
    CA_TASK_PLAN_GRID_CONTAINER = "caTaskPlanListGridContainer",
    CA_TASK_PLAN_LIST_GENERIC_NAME = "caTaskPlanListGenericName",

  // CH Void Complaint
  CH_VOID_COMPLAINT_GRID_CONTAINER = 'chVoidComplaintListGridContainer',
  CH_VOID_COMPLAINT_GRID_GENERIC_NAME = 'chVoidComplaintListGridGenericName',

  // CM Void Grid
  CM_VOID_LIST_GRID_CONTAINER = 'cmVoidGridContainer',
  CM_VOID_LIST_GENERIC_NAME =  "cmVoidListGenericName",

    // MD > Factory to Operation Relation
    FACTORY_TO_OPERATION_RELATION_GRID_CONTAINER = 'factoryToOperationRelationListGridContainer',
    FACTORY_TO_OPERATION_RELATION_GRID_GENERIC_NAME = 'factoryToOperationRelationListGridGenericName',
    FACTORY_TO_OPERATION_CODE_RELATION_GRID_CONTAINER = 'factoryToOperationCodeRelationGridContainer',
    FACTORY_TO_OPERATION_CODE_RELATION_GRID_GENERIC_NAME = 'factoryToOperationCodeRelationGridGenericName',

    // GT Escalation Grid
    GT_ESCALATION_GRID_CONTAINER = "gtEscalationGridContainer",
    GT_ESCALATION_GRID_GENERIC_NAME = "gtEscalationGridGenericName",

    // GT Preventive Maintenance grid
    GT_PREVENTIVE_MAINTENANCE_GRID_CONTAINER = "gtPreventiveMaintenanceGridContainer",
    GT_PREVENTIVE_MAINTENANCE_GRID_GENERIC_NAME = "gtPreventiveMaintenanceGridGenericName",

    // GT > Default Calibration Detail
    DEFAULT_CALIBRATION_LIST_GRID_CONTAINER = "defaultCalibrationListGridContainer",
    DEFAULT_CALIBRATION_HISTORY_LIST_GENERIC_NAME = "defaultCalibrationHistoryListGenericName",

    //MD> Project To Program Relation List grid
    PROJECT_TO_PROGRAM_RELATION_GRID_CONTAINER = 'projectToProgramListGridContainer',
    PROJECT_TO_PROGRAM_RELATION_GRID_GENERIC_NAME = 'projectToProgramListGridGenericName',

  // MD > Defect Location To Defect Grid
  DEFECT_LOCATION_TO_DEFECT_RELATION_GRID_CONTAINER = "defectLocationToDefectRelationGridContainer",
  DEFECT_LOCATION_TO_DEFECT_RELATION_GRID_GENERIC_NAME = "defectLocationToDefectRelationGridGenericName",
  DEFECT_LOC_TO_DEFECT_CODE_REL_GRID_CONTAINER = "defectLocToDefectCodeRelGridContainer",
  DEFECT_LOC_TO_DEFECT_CODE_REL_GRID_GENERIC_NAME = "defectLocToDefectCodeRelGenericName",

    // Defect to Factory Relation
    DEFECT_TO_FACTORY_REL_LIST_GRID_CONTAINER = "defectToFactoryRelListGridContainer",
    DEFECT_TO_FACTORY_REL_LIST_GRID_GENERIC_NAME = "defectToFactoryRelListGridGenericName",

  // MD > Factory To Defect Code
  FACTORY_TO_DEFECT_CODE_GRID_CONTAINER = "factoryToDefectCodeGridContainer",
  FACTORY_TO_DEFECT_CODE_GRID_GENERIC_NAME = "factoryToDefectCodeGridGenericName",
  FACTORY_TO_DEFECT_CODE_CODE_RELATION_GRID_CONTAINER = "factoryToDefectCodeCodeRelationGridContainer",
  FACTORY_TO_DEFECT_CODE_CODE_RELATION_GRID_GENERIC_NAME = "factoryToDefectCodeCodeRelationGridGenericName",
  //MD> Project To Program Relation Program Code grid
  PROJECT_TO_PROGRAM_CODE_RELATION_GRID_CONTAINER = 'projectToProgramRelGridContainer',
  PROJECT_TO_PROGRAM_CODE_RELATION_GRID_GENERIC_NAME = 'projectToProgramRelGridGenericName',

  // MD > Prcess To Defect Grid
  MD_PROCESS_TO_DEFECT_RELATION_LIST_GRID_CONTAINER = "mdProcessToDefectRelationGridContainer",
  MD_PROCESS_TO_DEFECT_RELATION_LIST_GRID_GENERIC_NAME = "mdProcessToDefectRelationGridGenericName",
  MD_PROCESS_TO_DEFECT_CODE_REL_GRID_CONTAINER = "mdProcessToDefectCodeRelGridContainer",
  MD_PROCESS_TO_DEFECT_CODE_REL_GRID_GENERIC_NAME = "mdProcessToDefectCdoeRelGridGenericName",
  // Program to Project Relation
  PROGRAM_TO_PROJECT_RELATION_GRID_CONTAINER = "programToProjectRelListGridContainer",
  PROGRAM_TO_PROJECT_RELATION_GRID_GENERIC_NAME = "programToProjectRelListGridGenericName",

    // Program to Project Relation Project code relation grid
    PROGRAM_TO_PROJECT_RELATION_PROJECT_CODE_GRID_CONTAINER = 'programToProjectRelationProjectCodeGridContainer',
    PROGRAM_TO_PROJECT_RELATION_GRID_PROJECT_CODE_GENERIC_NAME = 'programToProjectRelationProjectCodeGenericName',
    //MD> Project To Plan Approval Relation Grid
    PROJECT_TO_PLAN_APPROVAL_RELATION_GRID_CONTAINER = 'projectToPlanApprovalGridContainer',
    PROJECT_TO_PLAN_APPROVAL_RELATION_GRID_GENERIC_NAME = 'projectToPlanApprovalGridGenericName',

    //MD> Project To Plan Approval loginId Relation Grid
    LOGIN_ID_APPROVAL_GRID_CONTAINER = "loginIdApprovalRelationGridContainer",
    LOGIN_ID_APPROVAL_GENERIC_NAME = "loginIdApprovalRelationGridGenericName",

    //Program to Plan Approval Relation
    PROGRAM_TO_PLAN_APPROVAL_GRID_CONTAINER = "programToPlanApprovalGridContainer",
    PROGRAM_TO_PLAN_APPROVAL_GRID_GENERIC_NAME = "programToPlanApprovalGridGenericName",

    // AM  > Part Group to Common Criteria
    PART_GROUP_TO_COMMON_CRIT_GRID_CONTAINER = 'amPartGroupListGridContainer',
    PART_GROUP_TO_COMMON_CRIT_GRID_GENERIC_NAME = 'amPartGroupListGridGenericName',

    // AM  > Part Group to Common Criteria Relation grid
    PART_GROUP_TO_COMMON_CRIT_RELATION_GRID_CONTAINER = 'amPartGroupToCommCritGridContainer',
    PART_GROUP_TO_COMMON_CRIT_RELATION_GRID_GENERIC_NAME = 'amPartGroupToCommCritGenericName',

    // MD > Sample method
    SAMPLE_METHOD_GRID_CONTAINER = 'sampleMethodCodeMaintenanceGridContainer',
    SAMPLE_METHOD_GRID_GENERIC_NAME = 'sampleMethodCodeMaintenanceGridGenericName',

    // RI Maintain Location by Inspection
    RI_MAINTAIN_LOC_BY_INSPECTION_GRID_CONTAINER = "riLocationByInspectionGridContainer",
    RI_MAINTAIN_LOC_BY_INSPECTION_GRID_GENERIC_NAME = "riLocationByInspectionGenericName",

    //APQ Process Report Type
    APQ_PROCESS_REPORT_TYPE_GRID_CONTAINER = "apqProcessReportTypeListGridContainer",
    APQ_PROCESS_REPORT_TYPE_GRID_GENERIC_NAME = "apqProcessReportTypeListGridGenericName",

    // AM > Process to Common Relation
    PROCESS_TO_COMMON_RELATION_GRID_CONTAINER = "amProcessCodeListGridContainer",
    PROCESS_TO_COMMON_RELATION_GRID_GENERIC_NAME = "amProcessCodeListGridGenericName",
    AM_PROCESS_TO_COMMON_CRIT_LIST_GRID_CONTAINER = "amProcessToCommonCritListGridContainer",
    AM_PROCESS_TO_COMMON_CRIT_LIST_GRID_GENERIC_NAME = "amProcessToCommonCritListGridGenericName",

  // AM > Audit Type To Common Relation Grid
  AM_AUDIT_TYPE_LIST_GRID_CONTAINER = 'amAuditTypeListGridContainer',
  AM_AUDIT_TYPE_LIST_GRID_GENERIC_NAME = 'amAuditTypeListGridGenericName',
  AM_AUDIT_TYPE_TO_COMMON_CRIT_GRID_CONTAINER = 'amAuditTypeToCommonCriTGridContainer',
  AM_AUDIT_TYPE_TO_COMMON_CRIT_GRID_GENERIC_NAME = 'amAuditTypeToCommonCritGridGenericName',

    // DM Category grid
    DM_CATEGORY_GRID_CONTAINER = "dmCategoryGridContainer",
    DM_CATEGORY_GRID_GENERIC_NAME = "dmCategoryGridGenericName",
    DM_CATEGORY_APPROVAL_GRID_CONTAINER = "dmCategoryApprovalGridContainer",
    DM_CATEGORY_APPROVAL_GRID_GENERIC_NAME = "dmCategoryApprovalGridGenericName",

    // Tm Job Code List
    TM_JOB_TO_SKILL_LIST_GRID_CONTAINER = 'tmJobCodeListGridContainer',
    TM_JOB_TO_SKILL_LIST_GENERIC_NAME = 'tmJobCodeListGridGenericName',

    // Tm Job Code Relation List
    TM_JOB_TO_SKILL_RELATION_GRID_CONTAINER = 'tmJobCodeToSkillRelListGridContainer',
    TM_JOB_TO_SKILL_RELATION_GRID_GENERIC_NAME = 'tmJobCodeToSkillRelListGridGenericName',

    // Tm Personnel To Skill Rel Grid
    TM_PERSONNEL_TO_SKILL_REL_GRID_CONTAINER = 'tmPersonnelToSkilRelGridContainer',
    TM_PERSONNEL_TO_SKILL_REL_LIST_GENERIC_NAME = 'tmPersonnelToSkilRelGridGenericName',

  // AM Specific Criteria
  AM_SPECIFIC_CRITERIA_LIST_GRID_CONTAINER = "amSpecificCriteriaListGridContainer",
  AM_SPECIFIC_CRITERIA_LIST_GENERIC_NAME = "amSpecificCriteriaList",
  AM_SPECIFIC_CRITERIA_HISTORY_LIST_GRID_CONTAINER = "amSpecificCriteriaHistoryListGridContainer",
  AM_SPECIFIC_CRITERIA_HISTORY_LIST_GENERIC_NAME = "amSpecificCriteriaHistoryListGenericname",
  // AM > Common Criteria
  AM_COMMON_CRITERIA_GRID_CONTAINER = "amCommonCriteriaListGridContainer",
  AM_COMMON_CRITERIA_GRID_GENERIC_NAME = "amCommonCriteriaList",

 // MD > Location Code
  MD_LOCATION_CODE_GRID_CONTAINER = "mdLocationCodeGridContainer",
  MD_LOCATION_CODE_GRID_GENERIC_NAME = "mdLocationCodeGridGenericName",
  LOCATION_CODE_BIN_LOCATION_GRID_CONTAINER = "locationCodeBinLocationGridContainer",
  LOCATION_CODE_BIN_LOCATION_GRID_GENERIC_NAME = "locationCodeBinLocationGenericName",

    //MD > Commodity Code
    COMMODITY_CODE_LIST_GRID_CONTAINER = "commodityCodeListGridContainer",
    COMMODITY_CODE_LIST_GRID_GENERIC_NAME = "commodityCodeListGenericName",
    COMMODITY_CODE_LOGIN_ID_RELATION_LIST_GRID_CONTAINER = "commodityCodeLoginIdRelationListGridContainer",
    COMMODITY_CODE_LOGIN_ID_RELATION_LIST_GENERIC_NAME = "commodityCodeLoginIdRelationListGenericName",
    COMMODITY_CODE_CLAUSE_CODE_RELATION_LIST_GRID_CONTAINER = "commodityCodeClauseCodeRelationListGridContainer",
    COMMODITY_CODE_CLAUSE_CODE_RELATION_LIST_GENERIC_NAME = "commodityCodeClauseCodeRelationListGenericName",

    //CM Process Report Type
    CM_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER = "cmProcessReportTypeListGridContainer",
    CM_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME = "cmProcessReportTypeListGridGenericName",

    //FME Process Report Type
    FME_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER = "fmeProcessReportTypeListGridContainer",
    FME_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME = "fmeProcessReportTypeListGridGenericName",

    //RSK Process Report Type
    RSK_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER = "rskProcessReportTypeListGridContainer",
    RSK_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME = "rskProcessReportTypeListGridGenericName",

    // SN Process Report Type
    SN_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER = "snProcReportTypeListGridContainer",
    SN_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME = "snProcReportTypeListGenericName",

    //CH Process Report Type
    CH_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER = "chProcessReportTypeListGridContainer",
    CH_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME = "chProcessReportTypeListGridGenericName",

    // CH > CH General > Persons/Approval Group
    CH_PERSON_OR_APPROVAL_GROUP_GRID_CONTAINER = "chPersonOrApprovalGroupGridContainer",
    CH_PERSON_OR_APPROVAL_GROUP_GRID_GENERIC_NAME = "chPersonOrApprovalGroupListGenericName",

    // Task Plan Template
    DM_TASK_TEMPLATE_UPPER_LIST_GRID_CONTAINER = "dmTaskTemplateUpperListGridContainer",
    DM_TASK_TEMPLATE_UPPER_LIST_GENERIC_NAME = "dmTaskTemplateUpperListGenericName",
    DM_TASK_TEMPLATE_LOWER_LIST_GRID_CONTAINER = "dmTaskTemplateLowerListGridContainer",
    DM_TASK_TEMPLATE_LOWER_LIST_GENERIC_NAME = "dmTaskTemplateLowerListGenericName",

    //CA Process Report Type
    CA_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER = "caProcessReportTypeListGridContainer",
    CA_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME = "caProcessReportTypeListGridGenericName",

    //NC Process Report Type
    NC_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER = "ncProcessReportTypeListGridContainer",
    NC_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME = "ncProcessReportTypeListGridGenericName",

    // Task Plan Template
    CA_TASK_TEMPLATE_UPPER_LIST_GRID_CONTAINER = "caTaskTemplateUpperListGridContainer",
    CA_TASK_TEMPLATE_UPPER_LIST_GENERIC_NAME = "caTaskTemplateUpperListGenericName",
    CA_TASK_TEMPLATE_LOWER_LIST_GRID_CONTAINER = "caTaskTemplateLowerListGridContainer",
    CA_TASK_TEMPLATE_LOWER_LIST_GENERIC_NAME = "caTaskTemplateLowerListGenericName",

    // Task Plan Template
    NC_TASK_TEMPLATE_UPPER_LIST_GRID_CONTAINER = "ncTaskTemplateUpperListGridContainer",
    NC_TASK_TEMPLATE_UPPER_LIST_GENERIC_NAME = "ncTaskTemplateUpperListGenericName",
    NC_TASK_TEMPLATE_LOWER_LIST_GRID_CONTAINER = "ncTaskTemplateLowerListGridContainer",
    NC_TASK_TEMPLATE_LOWER_LIST_GENERIC_NAME = "ncTaskTemplateLowerListGenericName",

  //MD Repair Order
  MD_REPAIR_ORDER_LIST_GRID_CONTAINER = "mdRepairOrderListGridContainer",
  MD_REPAIR_ORDER_LIST_GRID_GENERIC_NAME = "mdRepairOrderListGridGenericName",

  //MD Repair Order Work Orders grid
  REPAIR_ORDER_WORK_ORDERS_LIST_GRID_CONTAINER = "mdRepairOrderWorkOrdersListGridContainer",
  REPAIR_ORDER_WORK_ORDERS_LIST_GENERIC_NAME = "mdRepairOrderWorkOrdersListGridGenericName",

  // DM > Department To Approval
  DM_DEPT_TO_APPROVAL_GRP_LIST_GRID_CONTAINER = "dmDeptToApprGrpListGridContainer",
  DM_DEPT_TO_APPROVAL_GRP_LIST_GENERIC_NAME = "dmDeptToApprGrpListGenericName",
  DM_DEPT_TO_APPROVAL_GRP_RELATION_LIST_GRID_CONTAINER = "dmDeptToApprGrpRelationListGridContainer",
  DM_DEPT_TO_APPROVAL_GRP_RELATION_LIST_GENERIC_NAME = "dmDeptToApprGrpRelationListGenericName",

  //IP > Process to common relation
  PROCESS_TO_COMMON_CRITERIA_GRID_CONTAINER = "processToCommonCriteriaGridContainer",
  PROCESS_TO_COMMON_CRITERIA_GENERIC_NAME = "processToCommonCriteria",
  // SM >  Supplier Letter Type
  SM_LETTER_TYPE_LIST_GENERIC_NAME = "smLetterTypeGenericName",
  SM_LETTER_TYPE_LIST_GRID_CONTAINER = "smLetterTypeGridContainer",

 //Commodity to Common Relation
   IP_COMMODITY_LIST_GRID_CONTAINER = "ipCommodityListGridContainer",
   IP_COMMODITY_LIST_GENERIC_NAME = "ipCommodityListGenericName",
   IP_COMMODITY_TO_COMMON_CRIT_GRID_CONTAINER = "ipCommodityToCommonCriteriaGridContainer",
   IP_COMMODITY_TO_COMMON_CRIT_GRID_GENERIC_NAME = "ipCommodityToCommonCriteriaGenericName",

     // IP Common Criteria
     IP_COMMON_CRITERIA_LIST_GRID_CONTAINER = "ipCommonCriteriaListGridContainer",
     IP_COMMON_CRITERIA_LIST_GENERIC_NAME = "ipCommonCriteriaList",
     IP_COMMON_CRITERIA_HISTORY_LIST_GRID_CONTAINER = "ipCommonCriteriaHistoryListGridContainer",
     IP_COMMON_CRITERIA_HISTORY_LIST_GENERIC_NAME = "ipCommonCriteriaHistoryList",
     IP_COMMON_CRITERIA_CUSTOM_GRID_CONTAINER = 'ipCommonCritCustomDataGridContainer',
     IP_COMMON_CRITERIA_GRID_GENERIC_NAME = 'ipCommonCritCustomDataGridGeneric',

     REQUIRED_TOOLS_GRID_CONTAINER = "requiredToolsGridContainer",
     REQUIRED_TOOLS_GENERIC_NAME = "requiredToolsGenericName",

    IP_SETUP_HISTORY_LIST_GRID_CONTAINER = "ipSetupHistoryListGridContainer",
    IP_SETUP_HISTORY_LIST_GRID_GENERIC_NAME = "ipSetupHistoryListGridGenericName",

  // IP > Skip Lot
  IP_SKIP_LOT_LIST_GRID_CONTAINER = 'ipSkipLotListGridContainer',
  IP_SKIP_LOT_LIST_GENERIC_NAME = 'ipSkipLotListGenericName',
  IP_SKIP_LOT_AUDIT_TRAIL_LIST_GRID_CONTAINER = 'ipSkipLotAuditTrailListGridContainer',
  IP_SKIP_LOT_AUDIT_TRAIL_LIST_GENERIC_NAME = 'ipSkipLotAuditTrailListGenericName',
  // Export License grid
  EXPORT_LICENSE_LIST_GRID_CONTAINER = "exportLicenseListGridContainer",
  EXPORT_LICENSE_LIST_GENERIC_NAME = "exportLicenseListGridGenericName",
  AUDIT_EXPORT_LICENSE_GRID_CONTAINER = "auditExportLicenseGridContainer",
  AUDIT_EXPORT_LICENSE_GRID_GENERIC_NAME = "auditExportLicenseGridGenericName",
  AUDIT_LOGIN_ID_RELATION_GRID_CONTAINER = "auditLoginIdRelationListGridContainer",
  AUDIT_LOGIN_ID_RELATION_GRID_GENERIC_NAME = "auditLoginIdRelationGridGenericeName",
  AUDIT_COUNTRY_CODE_RELATION_GRID_CONTAINER = "auditCountryCodeRelationListGridContainer",
  AUDIT_COUNTRY_CODE_RELATION_GRID_GENERIC_NAME = "auditCountryCodeRelationGridGenericeName",
  AUDIT_UPPER_PART_NUM_RELATION_GRID_CONTAINER = "auditUpperPartNumRelListGridContainer",
  AUDIT_UPPER_PART_NUM_RELATION_GRID_GENERIC_NAME = "auditUpperLevelPartNumberGridGenericeName",
  AUDIT_LOWER_PART_NUM_RELATION_GRID_CONTAINER = "auditLowerPartNumRelListGridContainer",
  AUDIT_LOWER_PART_NUM_RELATION_GRID_GENERIC_NAME = "auditLowerLevelPartNumberGridGenericName",
  EXPORT_LICENSE_COUNTRY_CODE_REL_LIST_GRID_CONTAINER = "exportLicenseCountryCodeRelListGridContainer",
  EXPORT_LICENSE_COUNTRY_CODE_REL_LIST_GRID_GENERIC_NAME = "exportLicenseCountryCodeRelListGridGenericName",
  EXPORT_LICENSE_LOGINID_REL_LIST_GRID_CONTAINER = "exportLicenseLoginIdRelListGridContainer",
  EXPORT_LICENSE_LOGINID_REL_LIST_GRID_GENERIC_NAME = "exportLicenseLoginIdRelListGridGenericName",
  EXPORT_LICENSE_PART_NUMBER_REL_LIST_GRID_CONTAINER = "exportLicensePartNumberRelListGridContainer",
  EXPORT_LICENSE_PART_NUMBER_REL_LIST_GRID_GENERIC_NAME = "exportLicensePartNumberRelListGridGenericName",
  EXPORT_LICENSE_LOWER_PART_NUMBER_REL_LIST_GRID_CONTAINER = "exportLicenseLowerPartNumberRelListGridContainer",
  EXPORT_LICENSE_LOWER_PART_NUMBER_REL_LIST_GRID_GENERIC_NAME = "exportLicenseLowerPartNumberRelListGridGenericName",
  EXPORT_LICENSE_BOM_PART_REV_LIST_GRID_CONTAINER = "exportLicenseBomPartRevListGridContainer",
  EXPORT_LICENSE_BOM_PART_REV_LIST_GRID_GENERIC_NAME = "exportLicenseBomPartRevListGridGenericName",

  // RI Warning Recipient
  RI_WARNING_RECIPIENT_GRID_CONTAINER = "riWarningRecipientGridContainer",
  RI_WARNING_RECIPIENT_GENERIC_NAME = "riWarningRecipientGenericName",

  // View Allocations
  VIEW_ALLOCATIONS_GRID_CONTAINER = 'viewAllocationsGridContainer',
  VIEW_ALLOCATIONS_GRID_GENERIC_NAME = 'viewAllocationsGridGenericName',
  MATERIAL_EXP_VIEW_OVER_GRID_CONTAINER = "materialExpViewOverGridContainer",
  MATERIAL_EXP_VIEW_OVER_GRID_GENERIC_NAME = "materialExpViewOverGridContainer",
  VIEW_ALLOCATIONS_MASS_UPDATE_GRID_CONTAINER = 'viewAllocMassUpdateGridContainer',
  VIEW_ALLOCATIONS_MASS_UPDATE_GRID_GENERIC_NAME = 'viewAlloMassUpdateGridGenericName',

  // GT > Procedure to common Relation
  PROCEDURE_TO_COMMON_REL_PROCEDURE_GRID_CONTAINER = 'procedureToCommonRelProcedureGridContainer',
  PROCEDURE_TO_COMMON_REL_PROCEDURE_GRID_GENERIC_NAME = 'procedureToCommonRelProcedureGridGenericName',
  PROCEDURE_TO_COMMON_REL_COMMON_RELATION_GRID_CONTAINER = 'procedureToCommonRelCommonRelationGridContainer',
  PROCEDURE_TO_COMMON_REL_COMMON_RELATION_GRID_GENERIC_NAME = 'procedureToCommonRelCommonRelationGridGenericName',

//RI > Part Group To Common Relation
    RI_PART_GROUP_GRID_CONTAINER     = 'riPartGroupListGridContainer',
    RI_PART_GROUP_GENERIC_NAME  = 'riPartGroupListGenericName',

  // Condition Format
  CONDITION_FORMAT_EMAIL_LIST_GRID_CONTAINER = "conditionFormatEmailGridContainer",
  CONDITION_FORMAT_EMAIL_LIST_GENERIC_NAME = "conditionFormatEmailGenericName",

  //TM > Personnel Master
  TM_PERSONNEL_MASTER_LIST_GRID_CONTAINER = "tmPersonnelMasterListGridContainer",
  TM_PERSONNEL_MASTER_LIST_GRID_GENERIC_NAME = "tmPersonnelMasterListGridGenericName",
  TM_PM_HISTORY_LIST_GRID_CONTAINER = "tmPmHistoryListGridContainer",
  TM_PM_HISTORY_LIST_GRID_GENERIC_NAME = "tmPmHistoryListGridGenericName",
  TM_PERSONNEL_MASTER_BU_GRID_CONTAINER = "tmSkillRelationByPersonnelGridContainer",
  TM_PERSONNEL_MASTER_BU_GRID_GENERIC_NAME = "tmSkillRelationByPersonnelGridGenericName",
  TM_PERSONNEL_MASTER_LIST_PIVOT_CONTAINER = 'tmPersonnelMasterListPivotContainer',
  TM_PERSONNEL_MASTER_LIST_PIVOT_GENERIC_NAME = 'tmPersonnelMasterListPivotGenericName',

    // RI -> Clause to Common Relation
    CLAUSE_TO_COMMON_CRIT_GRID_GENERIC_NAME = "clauseToCommonRelationGenericName",
    CLAUSE_TO_COMMON_CRIT_GRID_CONTAINER = "clauseToCommonRelationGridContainer",
    RI_CLAUSE_TO_COMMON_CRIT_LIST_GRID_GENERIC_NAME = "riClauseToCommonCritListGridGenericName",
    RI_CLAUSE_TO_COMMON_CRIT_LIST_GRID_CONTAINER = "riClauseToCommonCritListGridContainer",

    //RI -> Commodity To Common Relation
    COMMODITY_TO_COMMON_CRIT_GRID_GENERIC_NAME = "riCommodityCodeListGridGenericName",
    COMMODITY_TO_COMMON_CRIT_GRID_CONTAINER = "riCommodityCodeListGridContainer",
    RI_COMMODITY_TO_COMMON_CRIT_LIST_GRID_GENERIC_NAME = "riCommodityToCommonCritListGridGenericName",
    RI_COMMODITY_TO_COMMON_CRIT_LIST_GRID_CONTAINER = "riCommodityToCommonCritListGridContainer",

    // RI > Default Criteria
    RI_DEFAULT_CRITERIA_LIST_GRID_GENERIC_NAME = "riDefaultCriteriaListGridGenericName",
    RI_DEFAULT_CRITERIA_LIST_GRID_CONTAINER = "riDefaultCriteriaListGridContainer",
  // NC > Factory To Disposition Code
  FACTORY_TO_DISPOSITION_GRID_CONTAINER = "factoryToDispositionGridContainer",
  FACTORY_TO_DISPOSITION_GRID_GENERIC_NAME = "factoryToDispositionGridGenericName",
  FACTORY_TO_DISPOSITIO_RELATION_GRID_CONTAINER = "factoryToDispositionRelationGridContainer",
  FACTORY_TO_DISPOSITIO_RELATION_GRID_GENERIC_NAME = "factoryToDispositionRelationGridGenericName",

  OPERATION_TO_COMMON_LIST_GRID_CONTAINER = 'operationToCommonListGridContainer',
  OPERATION_TO_COMMON_LIST_GENERIC_NAME = 'operationToCommonListGenericName',
    // Ip > Ip Master Relation
    IP_MASTER_RELATION_LIST_GRID_CONTAINER = "ipMasterRelationListGridContainer",
    IP_MASTER_RELATION_LIST_GENERIC_NAME = "ipMasterRelationListGenericName",
    IP_MASTER_SAMPLING_LIST_GRID_CONTAINER = "ipMasterRelationSamplingListGridContainer",
    IP_MASTER_SAMPLING_LIST_GRID_GENERIC_NAME = "ipMasterRelationSamplingListGeneraicName",
    IP_MASTER_SAMPLING_LIST_HIST_GRID_CONTAINER = "ipMasterRelationSamplingListHistGridContainer",
    IP_MASTER_SAMPLING_LIST_HIST_GRID_GENERIC_NAME = "ipMasterRelationSamplingListHistGeneraicName",

    // IP > Part Group to Common Criteria
    IP_PART_GROUP_TO_COMMON_CRIT_GRID_CONTAINER = 'partGroupToCommonCriteriaGridContainer',
    IP_PART_GROUP_TO_COMMON_CRIT_GRID_GENERIC_NAME = 'partGroupToCommonCriteria',
    IP_PART_GROUP_TO_COMMON_LIST_GRID_CONTAINER = "partGroupToCommonListGridContainer",
    IP_PART_GROUP_TO_COMMON_LIST_GENERIC_NAME = "partGroupToCommonList",

  // MD -> Sample Method To Sample Size
  SAMPLE_METHOD_FOR_SAMPLE_SIZE_RELATION_LIST_GRID_CONTAINER = "sampleMethodForSampleSizeRelationListGridContainer",
  SAMPLE_METHOD_FOR_SAMPLE_SIZE_RELATION_LIST_GENERIC_NAME = "sampleMethodForSampleSizeRelationListGenericName",
  SAMPLE_METHOD_TO_SAMPLE_SIZE_RELATION_LIST_GRID_CONTAINER = "sampleMethodToSampleSizeRelationListGridContainer",
  SAMPLE_METHOD_TO_SAMPLE_SIZE_RELATION_LIST_GENERIC_NAME = "sampleMethodToSampleSizeRelationListGenericName",
  // RI Master Relation grid
  RI_MASTER_RELATION_LIST_GRID_CONTAINER = "riMasterRelationListGridContainer",
  RI_MASTER_RELATION_LIST_GENERIC_NAME = "riMasterRelationListGenericNamer",
  SKIP_LOT_HISTORY_LIST_GRID_CONTAINER = "skipLotHistoryListGridContainer",
  SKIP_LOT_HISTORY_LIST_GENERIC_NAME = "skipLotHistoryListGenericName",
  FIRST_RECEIPT_HISTORY_LIST_GRID_CONTAINER = "firstReceiptHistoryListGridContainer",
  FIRST_RECEIPT_HISTORY_LIST_GENERIC_NAME = "firstReceiptHistoryListGenericName",
  RI_MASTER_SAMPLING_LIST_GRID_CONTAINER = "riMasterSamplingListGridContainer",
  RI_MASTER_SAMPLING_LIST_GRID_GENERIC_NAME = "riMasterSamplingListGridGenericName",
  RI_MASTER_SAMPLING_HISTORY_LIST_GRID_CONTAINER = "riMasterSamplingHistoryListGridContainer",
  RI_MASTER_SAMPLING_HISTORY_LIST_GENERIC_NAME = "riMasterSamplingHistoryListGridGenericName",

  // GT > Program to Notification Group Relation
  PROGRAM_TO_NOTIFICATION_GROUP_GRID_CONTAINER = "programToNotificationGridContainer",
  PROGRAM_TO_NOTIFICATION_GROUP_GRID_GENERIC_NAME = "programToNotificationGridGenericName",
  PROGRAM_TO_NOTIFICATION_GROUP_RELATION_GRID_CONTAINER = "programToNotificationRelationGridContainer",
  PROGRAM_TO_NOTIFICATION_GROUP_RELATION_GRID_GENERIC_NAME = "programToNotificationGridGenericName",

  TRACEABLE_BOM_UPPER_HISTORY_GRID_CONTAINER = "traceableBOMUpperHistoryGridContainer",
  TRACEABLE_BOM_UPPER_HISTORY_GRID_GENERIC_NAME = "traceableBOMUpperHistoryGridGenericName",
  TRACEABLE_BOM_LOWER_HISTORY_GRID_CONTAINER = "traceableBOMLowerHistoryGridContainer",
  TRACEABLE_BOM_LOWER_HISTORY_GRID_GENERIC_NAME = "traceableBOMLowerHistoryGridGenericName",
  TRACEABLE_BOM_UPPER_LIST_GRID_CONTAINER = "traceableBOMUpperListGridContainer",
  TRACEABLE_BOM_UPPER_LIST_GRID_GENERIC_NAME = "traceableBOMUpperListGridGenericName",
  TRACEABLE_BOM_LOWER_REL_GRID_CONTAINER = "traceableBOMLowerRelGridContainer",
  TRACEABLE_BOM_LOWER_REL_GRID_GENERIC_NAME = "traceableBOMLowerRelGridGenericName",

  //Global Product Parameters
  GLOBAL_PRODUCT_PARAMETERS_REVISION_HISTORY_GRID_CONTAINER = "globalProductParametersHistoryContainer",
  GLOBAL_PRODUCT_PARAMETERS_REVISION_HISTORY_GRID_GENERIC_NAME = "globalProductParametersHistoryGenericName",
  ENABLE_MODULE_LIST_GRID_CONTAINER = "enabledModulesListGridContainer",
  ENABLE_MODULE_LIST_GRID_GENERIC_NAME = "enabledModulesListGridGenericName",
  GLOBAL_PRODUCT_PARAMETERS_DM_VIEWER_GRID_CONTAINER = "globalProductParametersDmViewerGridContainer",
  GLOBAL_PRODUCT_PARAMETERS_DM_VIEWER_GRID_GENERIC_NAME = "globalProductParametersDmViewerGridGenericName",

  //SM > Letter Distribution
  SUPPLIER_LETTER_DISTRIBUTION_GRID_CONTAINER = "smLetterDistributionGridContainer",
  SUPPLIER_LETTER_DISTRIBUTION_GENERIC_NAME = "smLetterDistributionGenericName",
    // TCM > TCM Parameters
    IM_SETUP_REVISION_HISTORY_GRID_CONTAINER = "imSetupRevisionHistoryGridContainer",
    IM_SETUP_REVISION_HISTORY_GENERIC_NAME = "imSetupRevisionHistoryGenericName",
    IM_SETUP_EXCLUDE_LOCATION_GRID_CONTAINER = "imSetupExcludedLocationGridContainer",
    IM_SETUP_EXCLUDE_LOCATION_GENERIC_NAME = "imSetupExcludedLocationGenericName",

    //Spc Parameters Revision History
    SPC_PARAMETERS_REVISION_HISTORY_GRID_CONTAINER = "spcParametersRevisionHistoryGridContainer",
    SPC_PARAMETERS_REVISION_HISTORY_GRID_GENERIC_NAME = "spcParametersRevisionHistoryGridGenericName",

    // Change Management.
    CHANGE_MANAGEMENT_LIST_GRID_CONTAINER = "cmListGridContainer",
    CHANGE_MANAGEMENT_LIST_GRID_GENERIC_NAME = "cmListGridGenericName",
    CHANGE_MANAGEMENT_TYPE_LIST_GRID_CONTAINER = "cmTypeListGridContainer",
    CHANGE_MANAGEMENT_TYPE_LIST_GRID_GENERIC_NAME = "cmTypeListGridGenericName",
    //CM Subscription Grid
    CM_SUBSCRIPTION_GRID_CONTAINER = "cmSubscriptionGridContainer",
    CM_SUBSCRIPTION_GRID_GENERIC_NAME = "cmSubscriptionGridGenericName",
    // CM History Grid
    CM_ACTION_HISTORY_GRID_CONTAINER = "cmActionHistoryGridContainer",
    CM_ACTION_HISTORY_GENERIC_NAME = "cmActionHistoryGenericName",

    //TM Skill Level
    TM_SKILL_LEVEL_LIST_GRID_CONTAINER = "tmSkillLevelListGridContainer",
    TM_SKILL_LEVEL_LIST_GENERIC_NAME = "tmSkillLevelListGenericName",
    TM_SKILL_LEVEL_HISTORY_LIST_GRID_CONTAINER = "tmSkillLevelHistoryListGridContainer",
    TM_SKILL_LEVEL_HISTORY_LIST_GENERIC_NAME = "tmSkillLevelHistoryListGenericName",
    TM_SKILL_RELATION_BY_PERSONNEL_GRID_CONTAINER = "tmSkillRelationByPersonnelGridContainer",
    TM_SKILL_RELATION_BY_PERSONNEL_GRID_GENERIC_NAME = "tmSkillRelationByPersonnelGridGenericName",
    TM_APPLICABLE_PROCEDURES_GRID_CONTAINER = "applicableProcListGridContainer",
    TM_APPLICABLE_GRID_GENERIC_NAME = "applicableProcListGenericName",
    PRE_REQ_SKILLS_LIST_GRID_CONTAINER = "preqSkillsReqListGridContainer",
    PRE_REQ_SKILL_LIST_GENERIC_NAME = "preqSkillsReqListGenericName",
    COUTRSE_TEMP_LIST_GRID_CONTAINER = "courseTempListGridContainer",
    COURSE_TEMP_LIST_GENERIC_NAME = "courseTempListGenericName",
    ASSET_INVENTORY_LIST_GENERIC_NAME = "assetInventoryListGenericName",
    ASSET_INVENTORY_LIST_GRID_CONTAINER = "assetInventoryGridContainer",

  // AC > Login ID
  ACCESS_CONTROL_LOGIN_ID_LIST_GRID_CONTAINER = "accessControlLoginIdListGridContainer",
  ACCESS_CONTROL_LOGIN_ID_LIST_GENERIC_NAME = "accessControlLoginIdListGenericName",
  LOGIN_ID_COUNTRY_CODE_LIST_GRID_CONTAINER = "loginIdCountryCodeListGridContainer",
  LOGIN_ID_COUNTRY_CODE_LIST_GENERIC_NAME = "loginIdCountryCodeList",
  LOGIN_ID_ASSOCIATION_LIST_GRID_CONTAINER = "loginIdAssociationistGridContainer",
  LOGIN_ID_ASSOCIATION_LIST_GENERIC_NAME = "loginIdAssociationList",
  LOGIN_ID_COUNTRY_CODE_AUDIT_TRAIL_LIST_GRID_CONTAINER = "loginIdCountryCodeAuditTrailListGridContainer",
  LOGIN_ID_COUNTRY_CODE_AUDIT_TRAIL_LIST_GENERIC_NAME = "loginIdCountryCodeAuditTrailList",
  LOGIN_ID_ASSOCIATION_AUDIT_TRAIL_LIST_GRID_CONTAINER = "loginIdAssociationAuditTrailListGridContainer",
  LOGIN_ID_ASSOCIATION_AUDIT_TRAIL_LIST_GENERIC_NAME = "loginIdAssociationAuditTrailList",
  LOGIN_ID_AUDIT_TRAIL_LIST_GRID_CONTAINER = "loginIdAuditTrailListGridContainer",
  LOGIN_ID_AUDIT_TRAIL_LIST_GENERIC_NAME = "loginIdAuditTrailList",
  CURRENT_BUSINESS_UNIT_AUDIT_TRAIL_LIST_GRID_CONTAINER = "currentBusinessUnitAuditTrailListGridContainer",
  CURRENT_BUSINESS_UNIT_AUDIT_TRAIL_LIST_GENERIC_NAME = "currentBusinessUnitAuditTrailList",
  ALL_BUSINESS_UNIT_LIST_GRID_CONTAINER = "allBusinessUnitListGridContainer",
  ALL_BUSINESS_UNIT_LIST_GRID_GENERIC_NAME = "allBusinessUnitListGridGenericName",
  LOGIN_ID_SECURITY_GROUP_LIST_GRID_CONTAINER = "loginIdSecurityGroupListGridContainer",
  LOGIN_ID_SECURITY_GROUP_LIST_GENERIC_NAME = "loginIdSecurityGroupList",
  SECURITY_GROUP_AUDIT_TRAIL_GRID_CONTAINER = "securityGroupAuditTrailGridContainer",
  SECURITY_GROUP_AUDIT_TRAIL_GENERIC_NAME = "securityGroupAuditTrail",
  ACCESS_CONTROL_LOGIN_ID_LIST_PIVOT_CONTAINER = 'acLoginIdListPivotContainer',
  ACCESS_CONTROL_LOGIN_ID_LIST_PIVOT_GENERIC_NAME = 'acLoginIdListPivotGenericName',

  //supplierAccess
  LOGIN_ID_SUPPLIER_ACCESS_GRID_CONTAINER = "loginIdSupplierAccessGridContainer",
  LOGIN_ID_SUPPLIER_ACCESS_GENERIC_NAME = "loginIdSupplierAccessGenericName",
  LOGIN_ID_SUPPLIER_HISTORY_GRID_CONTAINER = "loginIdSupplierHistoryGridContainer",
  LOGIN_ID_SUPPLIER_HISTORY_GENERIC_NAME = "loginIdSupplierHistoryGenericName",
  LOGIN_ID_ALL_BUSINESS_UNITS_GRID_CONTAINER = "loginIdSupplierAllBusinessUnitsGridContainer",
  LOGIN_ID_ALL_BUSINESS_UNITS_GENERIC_NAME = "loginIdSupplierAllBusinessUnitsGenericName",

  //projectAccess
  LOGIN_ID_PROJECT_ACCESS_GRID_CONTAINER = "loginIdProjectAccessGridContainer",
  LOGIN_ID_PROJECT_ACCESS_GENERIC_NAME = "loginIdProjectAccessGenericName",
  LOGIN_ID_PROJECT_HISTORY_GRID_CONTAINER = "loginIdProjectHistoryGridContainer",
  LOGIN_ID_PROJECT_HISTORY_GENERIC_NAME = "loginIdProjectHistoryGenericName",
  LOGIN_ID_PROJECT_ALL_BUSINESS_UNITS_GRID_CONTAINER = "loginIdProjectAllBusinessUnitsGridContainer",
  LOGIN_ID_PROJECT_ALL_BUSINESS_UNITS_GENERIC_NAME = "loginIdProjectAllBusinessUnitsGenericName",

      // program code access

  LOGIN_ID_PROGRAM_CODE_ACCESS_GRID_CONTAINER = "loginIdProgramCodeAccessGridContainer",
  LOGIN_ID_PROGRAM_CODE_ACCESS_GENERIC_NAME = "loginIdProgramCodeAccessGenericName",
  LOGIN_ID_PROGRAM_CODE_HISTORY_GRID_CONTAINER = "loginIdProgramCodeHistoryGridContainer",
  LOGIN_ID_PROGRAM_CODE_HISTORY_GENERIC_NAME = "loginIdProgramCodeHistoryGenericName",
  LOGIN_ID_PROGRAM_CODE_ALL_BUSINESS_UNITS_GRID_CONTAINER = "loginIdProgramCodeAllBusinessUnitsGridContainer",
  LOGIN_ID_PROGRAM_CODE_ALL_BUSINESS_UNITS_GENERIC_NAME = "loginIdProgramCodeAllBusinessUnitsGenericName",

  DM_TYPE_LIST_GRID_CONTAINER = "dmTypeListGridContainer",
  DM_TYPE_LIST_GRID_GENERIC_NAME = "dmTypeList",

  APPROVAL_GROUP_DM_TYPE_LIST_GRID_CONTAINER = "approvalGroupDMTypeListGridContainer",
  APPROVAL_GROUP_DM_TYPE_LIST_GRID_GENERIC_NAME = "approvalGroupDMTypeListGeneraicName",

  CATEGORY_DM_TYPE_LIST_GRID_CONTAINER = "dmcategoryTypeListGridContainer",
  CATEGORY_DM_TYPE_TYPE_LIST_GRID_GENERIC_NAME = "dmcategoryTypeListGridGenericName",

  // Operation Code
  OPERATION_CODE_DEFECT_RELATION_LIST_GRID_CONTAINER = "operationCodeDefectRelationGridContainer",
  OPERATION_CODE_DEFECT_RELATION_LIST_GENERIC_NAME = "operationCodeDefectRelation",
  OPERATION_CODE_LIST_GRID_CONTAINER = "operationCodeListGridContainer",
  OPERATION_CODE_LIST_GENERIC_NAME = "operationCodeList",
  PIECE_LEVEL_DATA_CAPTURE_GRID = "pieceLevelDataCaptureGridContainer",
  OPERATION_CODE_SKILL_LEVEL_RELATION_LIST_GRID_CONTAINER = "operationCodeSkillLevelRelationGridContainer",
  OPERATION_CODE_SKILL_LEVEL_RELATION_LIST_GENERIC_NAME = "operationCodeSkillLevelRelation",
  OPERATION_CODE_AUDIT_TRAIL_CONTAINER = "operationCodeAuditTrailContainer",
  OPERATION_CODE_AUDIT_TRAIL_GENERIC_NAME = "operationCodeDetails",
  ROUTE_CODE_TEMPLATE_GENERIC_NAME = "routeCodeTemplate",
  ROUTE_CODE_TEMPLATE_CONTAINER = "routeCodeContainer",
  OPEN_WORK_ORDER_CONTAINER = "openWorkOrderContainer",
  OPEN_WORK_ORDER_GENERIC_NAME = "openWorkOrder",

  DATA_SEGMENT_INVENTORY_GRID_CONTAINER = "dataSegmentInvItemNumberGridContainer",
  DATA_SEGMENT_INVENTORY_GRID_GENERIC_NAME = "dataSegmentTcmTransactionInGenericName",
  DATA_SEGMENT_RECORD_ASSET_GROUPS_GRID_CONTAINER = "dataSegmentRecordAssetGroupsGridContainer",
  DATA_SEGMENT_RECORD_ASSET_GROUPS_GENERIC_NAME = "dataSegmentRecordAssetGroupsGenericName",

  TIME_LAPSE_EVENT_LIST_GRID_CONTAINER = "timeLapseEventListGridContainer",
  TIME_LAPSE_EVENT_LIST_GENERIC_NAME = "timeLapseEventListGenericName",

  OPERATION_REQUIRED_TOOLS_GRID_CONTAINER = "operatinRequiredToolsGridContainer",
  OPERATION_REQUIRED_TOOLS_GENERIC_NAME = "operatinRequiredToolsGenericName",

  CUSTOM_DATA_CALC_GRID_CONTAINER = "opCodeCustomDataCalcGridContainer",
  CUSTOM_DATA_CALC_GENERIC_NAME = "opCodeCustomDataCalcGenericName",
  RECORD_TOOL_USAGE_GRID_GENERIC_NAME = "recordToolUsageGridContainer",
  RECORD_TOOL_USAGE_GRID_CONTAINER = "recordToolUsageGridGenericNam",

  // Specific Criteria
  SPECIFIC_CRITERIA_LIST_GRID_CONTAINER = "specificCriteriaListGridContainer",
  SPECIFIC_CRITERIA_LIST_GENERIC_NAME = "specificCriteriaListGenericName",
  SPECIFIC_CRITERIA_USAGE_LIST_GRID_CONTAINER = "specificCriteriaUsageListGridContainer",
  SPECIFIC_CRITERIA_USAGE_LIST_GENERIC_NAME = "specificCriteriaUsageListGenericName",
  SPECIFIC_CRITERIA_HISTORY_LIST_GRID_CONTAINER = "specificCriteriaHistoryListGridContainer",
  SPECIFIC_CRITERIA_HISTORY_LIST_GENERIC_NAME = "specificCriteriaHistoryListGridGenericName",
  SPECIFIC_CRITERIA_CUSTOM_DATA_GRID_CONTAINER = "specificCritCustomDataGridContainer",
  SPECIFIC_CRITERIA_CUSTOM_DATA_GRID_GENERIC_NAME = "specificCritCustomDataGridGenericName",
  SPEC_CRIT_WIZ_LIST_GRID_CONTAINER = "specCriteriaWizListGridContainer",
  SPEC_CRIT_WIZ_LIST_GENERIC_NAME = "specCriteriaWizListGridGenericName",
  NEW_SPEC_CRIT_WIZ_LIST_GRID_CONTAINER = "newSpecCriteriaWizListGridContainer",
  NEW_SPEC_CRIT_WIZ_LIST_GENERIC_NAME = "newSpecCriteriaWizListGridGenericName",
  PREV_SPEC_CRIT_WIZ_LIST_GRID_CONTAINER = "prevSpecCriteriaWizListGridContainer",
  PREV_SPEC_CRIT_WIZ_LIST_GENERIC_NAME = "prevSpecCriteriaWizListGridGenericName",
  // CH Type
  CH_TYPE_LIST_GRID_CONTAINER = 'chTypeListGridContainer',
  CH_TYPE_LIST_GRID_GENERIC_NAME = 'chtypelist',
  COMPLAINT_HANDLING_ACTION_HISTORY_GRID_CONTAINER = "chActionHistoryGridContainer",
  COMPLAINT_HANDLING_ACTION_HISTORY_GENERIC_NAME = "chActionHistoryGenericName",
  CH_TYPE_REL_CA_TYPE_GRID_CONTAINER = 'chTypeRelCaTypeGridContainer',
  CH_TYPE_REL_CA_TYPE_GRID_GENERIC_NAME = 'chTypeRelCaTypeGridGenericName',
  CH_TYPE_REL_CAUSE_CODE_GRID_CONTAINER = 'chTypeRelCauseCodeGridContainer',
  CH_TYPE_REL_CAUSE_CODE_GRID_GENERIC_NAME = 'chTypeRelCauseCodeGridGenericName',
  CH_TYPE_REL_SOURCE_CODE_GRID_CONTAINER = 'chTypeRelSourceCodeGridContainer',
  CH_TYPE_REL_SOURCE_CODE_GRID_GENERIC_NAME = 'chTypeRelSourceCodeGridGenericName',
  CH_TYPE_REL_PROCESS_REPORT_TYPE_GRID_CONTAINER = 'chTypeRelProcessReportTypeGridContainer',
  CH_TYPE_REL_PROCESS_REPORT_TYPE_GRID_GENERIC_NAME = 'chTypeRelProcessReportTypeGridGenericName',
  CH_TYPE_REL_PRODUCT_GROUP_GRID_CONTAINER = 'chTypeRelProductGroupGridContainer',
  CH_TYPE_REL_PRODUCT_GROUP_GRID_GENERIC_NAME = 'chTypeRelProductGroupGridGenericName',
  CH_TYPE_REL_PRODUCT_SUB_GROUP_GRID_CONTAINER = 'chTypeRelProductSubGroupGridContainer',
  CH_TYPE_REL_PRODUCT_SUB_GROUP_GRID_GENERIC_NAME = 'chTypeRelProductSubGroupGridGenericName',
  CH_TYPE_REL_PROGRAM_CODE_GRID_CONTAINER = 'chTypeRelProgramCodeGridContainer',
  CH_TYPE_REL_PROGRAM_CODE_GRID_GENERIC_NAME = 'chTypeRelProgramCodeGridGenericName',
  CH_TYPE_REL_COMPLAINT_CODE_GRID_CONTAINER = 'chTypeComplaintCodeGridContainer',
  CH_TYPE_REL_COMPLAINT_CODE_GRID_GENERIC_NAME = 'chTyperelComplaintCodeGridGenericName',
  CH_TYPE_REL_APPROVAL_GROUP_GRID_CONTAINER = 'chTypeRelApprovalGroupGridContainer',
  CH_TYPE_REL_APPROVAL_GROUP_GRID_GENERIC_NAME = 'chTypeRelArrovalGroupGridGenericName',

    //CH Grids
    COMPLAINT_HANDLING_LIST_GRID_CONTAINER = 'chListGridContainer',
    COMPLAINT_HANDLING_LIST_GENERIC_NAME = 'chlist',
    CH_SUBSCRIPTION_GRID_CONTAINER = "chSubscriptionGridContainer",
    CH_SUBSCRIPTION_GRID_GENERIC_NAME = "chSubscriptionGridGenericName",
    CH_KEY_DATA_GRID_CONTAINER = "keyDataGridContainer",
    CH_KEY_DATA_GRID_GENERIC_NAMES = "keyDataGridGenericName",
    CH_LIST_PIVOT_GRID_CONTAINER = "chListPivot",
    CH_LIST_PIVOT_GRID_GENERIC_NAME = 'chListPivotGeneric',
    CH_IDENT_TRACE_BY_SERIAL_GRID_CONTAINER = 'traceBySerialGridContainer',
    CH_IDENT_TRACE_BY_SERIAL_GRID_GENRIC_NAME = 'traceBySerialGridGenericName',
    CH_PROD_COMP_SERIAL_ASSIGN_GRID_CONTAINER = 'chProductComplaintSerialAssignGridContainer',
    CH_PROD_COMP_SERIAL_ASSIGN_GRID_GENERIC_NAME = 'chProductComplaintSerialAssignGridGenericName',
    CH_PROD_COMP_TRACE_GRID_CONTAINER = 'chProductComplaintTraceGridContainer',
    CH_PROD_COMP_TRACE_GRID_GENERIC_NAME = 'chProductComplaintTraceGridGenericName',
    CH_PROD_COMP_LETTER_LIST_GRID_CONTAINER = 'chProductComplaintLetterListGridContainer',
    CH_PROD_COMP_LETTER_LIST_GRID_GENERIC_NAME = 'chProductComplaintLetterListGridGenericName',
    CH_PROD_COMP_ASSIGN_GRID_CONTAINER = 'chProductComplaintAssignGridContainer',
    CH_PROD_COMP_ASSIGN_GRID_GENERIC_NAME = 'chProductComplaintAssignGridGenericName',
    CH_PROD_COMP_LOGIN_GRID_CONTAINER = 'chProductComplaintLoginIdGridContainer',
    CH_PROD_COMP_LOGIN_GRID_GENERIC_NAME = 'chProductComplaintLoginIdGridGenericName',
    CH_CA_CO_LOGIN_GRID_CONTAINER = 'chCauseCorrectiveLoginIdGridContainer',
    CH_CA_CO_LOGIN_GRID_GENERIC_NAME = 'chCauseCorrectiveLoginIdGridGenericName',

 //Approval Group Maintenance
  // CM Type
  CM_TYPE_LIST_GRID_CONTAINER = 'cmTypeListGridContainer',
  CM_TYPE_LIST_GRID_GENERIC_NAME = 'cmTypeListGridGenericName',

  // CM Type relation approval group
  CM_TYPE_REL_APPROVAL_GROUP_LIST_GRID_CONTAINER = "cmTypeRelApprovalGroupListGridContainer",
  CM_TYPE_REL_APPROVAL_GROUP_LIST_GRID_GENERIC_NAME = "cmTypeRelApprovalGroupListGridName",

  // CM Type relation Task Plan Template
  CM_TYPE_REL_TASK_PLAN_TEMPLATE_GRID_CONTAINER = "cmTypeRelTaskPlanTemplateGridContainer",
  CM_TYPE_REL_TASK_PLAN_TEMPLATE_GENERIC_NAME = "cmTypeRelTaskPlanTemplateGridName",

  // CM Type Process Report Type grid
  CM_TYPE_REL_PROCESS_REPORT_LIST_GRID_CONTAINER = "cmTypeRelProcessReportListGridContainer",
  CM_TYPE_REL_PROCESS_REPORT_LIST_GENERIC_NAME = "cmTypeRelProcessReportListGenericName",

  // Cm Type CA Type Relation grid
  CM_TYPE_REL_CA_TYPE_GRID_CONTAINER = "cmTypeRelCaTypeGridContainer",
  CM_TYPE_REL_CA_TYPE_GRID_GENERIC_NAME = "cmTypeRelCaTypeGridGenericName",

  // CM Processsing List Grid
  CM_PROCESSING_GRID_CONTAINER = 'cmProcessingGridContainer',
  CM_PROCESSING_GRID_GENERIC_NAME = 'cmProcessingGridGenericName',

  // CM Task Plan Grid
  CM_TASK_PLAN_GRID_CONTAINER = "cmTaskPlanGridContainer",
  CM_TASK_PLAN_GRID_GENERIC_NAME = "cmTaskPlanGridGenericName",
  CM_TASK_CODE_GRID_CONTAINER = "cmTaskCodeGridContainer",
  CM_TASK_PLAN_TEMPLATE_UPPER_GRID_CONTAINER = "cmTaskPlanTemplateUpperGridContainer",
  CM_TASK_PLAN_TEMPLATE_LOWER_GRID_CONTAINER = "cmTaskPlanTemplateLowerGridContainer",

  // CM Approvals
  CM_APPROVALS_GRID_CONTAINER = "cmApprovalsGridContainer",
  CM_APPROVALS_GRID_GENERIC_NAME = "cmApprovalsGridGenericName",

  //Approval Group Maintenance
   APPROVAL_GROUP_LIST_GRID_CONTAINER = "approvalGroupListGridContainer",
   APPROVAL_GROUP_LIST_GENERIC_NAME = "approvalGroupList",

  //Approval Group Supplier Access
  APPROVAL_GROUP_SUPPLIER_ACCESS_GRID_CONTAINER = "approvalGroupSupplierAccessGridContainer",
  APPROVAL_GROUP_SUPPLIER_ACCESS_GENERIC_NAME = "approvalGroupSupplierAccessGenericName",
  APPROVAL_GROUP_SUPPLIER_HISTORY_GRID_CONTAINER = "approvalGroupSupplierHistoryGridContainer",
  APPROVAL_GROUP_SUPPLIER_HISTORY_GENERIC_NAME = "approvalGroupSupplierHistoryGenericName",

  //SFE multiple operation clocked warning modal grid
  MULTIPLE_OPERATION_CLOCK_ON_WARNING_GRID_CONTAINER = "multipleOperationClockOnWarningGridContainer",
  MULTIPLE_OPPERATION_CLOCK_ON_WARNING_GRID_GENERIC_NAME = "multipleOperationClockOnWarningGridGenericName",
    /// MD > Customer Master
    CUSTOMER_MASTER_GRID_CONTAINER = "customerMasterListContainer",
    CUSTOMER_MASTER_GRID_GENERIC_NAME = "customerMasterListGenericName",
    CUSTOMER_MASTER_SITE_CODE_GRID_CONTAINER = 'customerMasterSiteCodeGridContainer',
    CUSTOMER_MASTER_SITE_CODE_GRID_GENERIC_NAME = 'customerMasterSiteCodeGridGenericName',
    CUSTOMER_MASTER_PART_NUMBER_RELATION_GRID_CONTAINER = 'customerMasterPartNumberRelationGridContainer',
    CUSTOMER_MASTER_PART_NUMBER_RELATION_GRID_GENERIC_NAME = 'customerMasterPartNumberRelationGridGenericName',

    // SM > Process Monthly Results
    SUPPLIER_PMR_DELIVERY_GENERIC_NAME = "suppmrdeliveryGenericName",
    SUPPLIER_PMR_QUALITY_GENERIC_NAME = "suppmrqualityGenericName",
    SUPPLIER_PMR_PODELIVERY_GENERIC_NAME = "suppmrpodeliveryGenericName",
    SUPPLIER_PMR_NONCOMFORMANCE_GENERIC_NAME = "suppmnncGenericName",
    SUPPLIER_PMR_CORRECTIVE_GENERIC_NAME = "suppmrcorrectGenericName",
    SUPPLIER_PMR_DELIVERY_GRID_CONTAINER = "suppmrdeliveryGridContainer",
    SUPPLIER_PMR_QUALITY_GRID_CONTAINER = "suppmrqualityGridContainer",
    SUPPLIER_PMR_PODELIVERY_GRID_CONTAINER = "suppmrpodeliveryGridContainer",
    SUPPLIER_PMR_NONCOMFORMANCE_GRID_CONTAINER = "suppmnncGridContainer",
    SUPPLIER_PMR_CORRECTIVE_GRID_CONTAINER = "suppmrcorrectGridContainer",
    SUPPLIER_PMR_DELIVERY_EARLY_LATE_GRID_CONTAINER = "suppmrdeliveryEarlyLate",
    SUPPLIER_PMR_NONCOMFORMANCE_EARLY_LATE_GRID_CONTAINER = "suppmnncEarlyLate",
    SUPPLIER_PMR_PODELIVERY_EARLY_LATE_GRID_CONTAINER = "suppmrpodeliveryEarlyLate",
    SUPPLIER_PMR_NC_EARLY_LATE_GENERIC_NAME = "suppmrNcEarlyLateGenericName",
    SUPPLIER_PMR_PO_DELIVERY_EARLY_LATE_GENERIC_NAME = "suppmrPodeliveryEarlyLateGenericName",
    SUPPLIER_PMR_DELIVERY_EARLY_LATE_GENERIC_NAME = "suppmrdeliveryEarlyLateGenericName",

  // RI Specific Criteria
  RI_SPECIFIC_CRITERIA_LIST_GRID_CONTAINER = "riSpecificCriteriaListGridContainer",
  RI_SPECIFIC_CRITERIA_LIST_GENERIC_NAME = "riSpecificCriteriaListGenericName",
  RI_SPECIFIC_CRITERIA_USAGE_LIST_GRID_CONTAINER = "riSpecificCriteriaUsageListGridContainer",
  RI_SPECIFIC_CRITERIA_USAGE_LIST_GENERIC_NAME = "riSpecificCriteriaUsageListGenericName",
  RI_SPEC_CRIT_WIZ_LIST_GRID_CONTAINER = "riSpecCriteriaWizListGridContainer",
  RI_SPEC_CRIT_WIZ_LIST_GENERIC_NAME = "riSpecCriteriaWizListGridGenericName",
  RI_NEW_SPEC_CRIT_WIZ_LIST_GRID_CONTAINER = "riNewSpecCriteriaWizListGridContainer",
  RI_NEW_SPEC_CRIT_WIZ_LIST_GENERIC_NAME = "riNewSpecCriteriaWizListGridGenericName",
  RI_PREV_SPEC_CRIT_WIZ_LIST_GRID_CONTAINER = "riPrevSpecCriteriaWizListGridContainer",
  RI_PREV_SPEC_CRIT_WIZ_LIST_GENERIC_NAME = "riPrevSpecCriteriaWizListGridGenericName",
  RI_SPECIFIC_CRITERIA_HISTORY_LIST_GRID_CONTAINER = "riSpecificCriteriaHistoryListGridContainer",
  RI_SPECIFIC_CRITERIA_HISTORY_LIST_GENERIC_NAME = "riSpecificCriteriaHistoryListGridGenericName",
  RI_SPECIFIC_CRITERIA_CUSTOM_DATA_GRID_CONTAINER = "riSpecificCritCustomDataGridContainer",
  RI_SPECIFIC_CRITERIA_CUSTOM_DATA_GRID_GENERIC_NAME = "riSpecificCritCustomDataGridGenericName",
    //IP/RI Charecteristic Management
    CHAR_MANAGEMENT_LIST_CONTAINER = "charManagementGridContainer",
    CHAR_MANAGEMENT_LIST_GENERIC_NAME = "charManagementGridGenericName",

  // CH -> Approvals
    CH_APPROVALS_GRID_CONTAINER = 'chApprovalsGridContainer',
    CH_APPROVALS_GRID_GENERIC_NAME = 'chApprovalsGridGenericName',

// RSK Process
  SELECT_RSK_TYPE_LIST_GRID_CONTAINER = 'rskTypeGridContainer',
  SELECT_RSK_TYPE_LIST_GRID_GENERIC_NAME = 'rskTypeGridGenericName',

  MFG_PLAN_REPORT_OP_STEP_GRID_CONTAINER = "mfgPlanReportOpStepGridContainer",
  MFG_PLAN_REPORT_OP_STEP_GRID_GENERIC_NAME = "mfgPlanReportOpStepGridGenericName",

   //MD MANUFACTURING PLAN LIST
   MD_MANUFACTURING_PLAN_GRID_LIST_CONTAINER = "mdManufacturingPlanGridListContainer",
   MD_MANUFACTURING_PLAN_GRID_LIST_GENERIC_NAME = "mdManufacturingPlanGridListGenericName",
   MD_MANUFACTURING_PLAN_AUDIT_TRAIL_CONTAINER = "mdManufacturingPlanAuditTrailContainer",
   MD_MANUFACTURING_PLAN_AUDIT_TRAIL_GENERIC_NAME = "mdManufacturingPlanFormView",
   MD_SUMMARY_CHANGE_GRID_CONTAINER = "mdSummaryChangeGridContainer",
   MD_SUMMARY_CHANGE_GRID_GENERIC_NAME = "mdSummaryChangeGridGenericName",
 WO_LIST_GRID_CONTAINER = 'woListGridContainer',
  WO_LIST_GRID_GENERIC_NAME = 'woListGridGenericName',

  //Work Order Maintenance
  WO_OPERATION_STEP_GRID_CONTAINER = "woOperationStepGridContainer",
  WO_OPERATION_STEP_GRID_GENERIC_NAME = "woOperationStepList",

   // Generic Approvals
   GENERIC_APPROVALS_GRID_CONTAINER = "gaApprovalsGridContainer",
   GENERIC_APPROVALS_GRID_GENERIC_NAME = "gaApprovalsGridGenericName",

  // Maintenance Details
  PREVENT_DEFAULT_GRID_CONTAINER = 'preventDefaultGridContainer',
  PREVENT_DEFAULT_GRID_GENERIC_NAME = 'preventDefaultGridGenericName',
   //Specific Instruction
   SPECIFIC_INSTRUCTION_LIST_GRID_CONTAINER = "specificInstructionListGridContainer",
   SPECIFIC_INSTRUCTION_LIST_GENERIC_NAME = "specificInstructionList",
   SPECIFIC_INSTRUCTION_AUDIT_TRAIL_CONTAINER = "specificInstructionAuditTrailContainer",
   SPECIFIC_INSTRUCTION_AUDIT_TRAIL_GENERIC_NAME = "specificInstructionDetails",

  //SFE Grids
    SFE_REQUIRED_TOOL_LISTING_GRID_CONTAINER = "sfeRequiredToolListingGridContainer",
    SFE_REQUIRED_TOOL_LISTING_GRID_GENERIC_NAME = "sfeRequiredToolListingGridGenericName",
    SFE_LIST_GRID_CONTAINER_WO = "gridContainerWO",
    SFE_LIST_GENERIC_NAME_WO = "shopfloorexecutionlistwo",
    SFE_LIST_GENERIC_NAME_TI = "shopfloorexecutionlistti",
    SFE_LIST_GENERIC_NAME_WO_ROUTE = "shopfloorexecutionlistworoute",

    SFE_OPERATIONS_LIST_GENERIC_NAME = "shopfloorexecutionoperationslist",

    SNASSIGN_GENERIC_NAME = "serialassignlist",
    SNASSIGN_GRID_CONTAINER = "serialassigngrid",

    SFE_SNONLY_GENERIC_NAME = "sfeserialonlylist",
    SFE_SNONLY_GRID_CONTAINER = "sfeserialonlygrid",
    SFE_SNREASSIGN_GENERIC_NAME = "sfeserialreassignlist",
    SFE_SNREASSIGN_GRID_CONTAINER = "sfeserialreassigngrid",
    SFE_SNRANGE_GENERIC_NAME = "sfeserialrangelist",
    SFE_SNRANGE_GRID_CONTAINER = "sfeserialrangegrid",
    SFE_OPERATION_MIN_GRID_CONTAINER = 'sfeOperationQuickGridContainer',
    SFE_OPERATION_MIN_GENERIC_NAME = 'sfeOperationMinimizedView',
    SFE_INTCUSTDATA_GENERIC_NAME = 'sfeinternalcustdatalist',
    SFE_INTCUSTDATA_GRID_CONTAINER = 'sfeinternalcustomergrid',
    SFE_TRANSACTIONS_GENERIC_NAME = 'sfetransactions',
    SFE_TRANSACTIONS_GRID_CONTAINER = 'transGridContainer',
    SFE_TIME_LAPSE_INFO_GRID_CONTAINER = 'sfetimelapseinfogridcontainer',
    SFE_TIME_LAPSE_INFO_GRID_GENERIC_NAME = 'sfetimelapseinfogridgenericname',
    SFE_TIME_LAPSE_COMPLETION_GRID_CONTAINER = 'sfetimelapsecompeltiongridcontainer',
    SFE_TIME_LAPSE_COMPLETION_GRID_GENERIC_NAME = 'sfeTimeLapseCompletionGridGenericName',
    SFE_TIME_LAPSE_COMMENCEMENT_GRID_CONTAINER = 'sfetimelapsecommencementgridcontainer',
    SFE_TIME_LAPSE_COMMENCEMENT_GRID_GENERIC_NAME = 'sfeTimeLapseCommencementGridGenericName',
    SFE_TRANSACTION_MATERIAL_GRID_CONTAINER = 'sfeTransactMaterialGridContainer',
    SFE_TRANSACTION_MATERIAL_GRID_GENERIC_NAME = 'sfeTransactMaterialGridGenericName',
    SFE_DATA_SEGMENT_INVENTORY_GRID_CONTAINER = 'sfeDataSegmentInvItemNumberGridContainer',
    SFE_DATA_SEGMENT_INVENTORY_GRID_GENERIC_NAME = 'sfeDataSegmentTcmTransactionInGenericName',
    SFE_PROMPT_DATA_SEGMENT_INVENTORY_GRID_CONTAINER = 'sfePromptDataSegmentInvItemNumberGridContainer',
    SFE_PROMPT_DATA_SEGMENT_INVENTORY_GRID_GENERIC_NAME = 'sfePromptDataSegmentTcmTransactionInGenericName',
    SFE_MATERIAL_EXPIR_VIEW_OVERRIDE_GRID_CONTAINER = 'sfeMaterialExpirViewOverrideGridContainer',
    SFE_MATERIAL_EXPIR_VIEW_OVERRIDE_GRID_GENERIC_NAME = 'sfeMaterialExpirViewOverrideGridGenericName',
    DATA_SEGMENT_SUP_OVERRIDE_GENERIC_NAME = 'dataSegmentSupOverrideGenericName',
    DATA_SEGMENT_SUP_OVERRIDE_GRID_CONTAINER = 'dataSegmentSupOverrideGridContainer',

    // SFE Time Lapse Non Serialized Batch Select Grid
    TIME_LAPSE_NON_SERIALIZED_BATCH_SELECT_GRID_CONTAINER = "timeLapseNonSerializedBatchSelectGridContainer",
    TIME_LAPSE_NON_SERIALIZED_BATCH_SELECT_GRID_GENERIC_NAME = "timeLapseNonSerializedBatchSelectGenericName",

    // SFE Time Lapse Serialized Batch Select Grid
    TIME_LAPSE_SERIALIZED_BATCH_SELECT_GRID_CONTAINER = "timeLapseSerializedBatchSelectGridContainer",
    TIME_LAPSE_SERIALIZED_BATCH_SELECT_GRID_GENERIC_NAME = "timeLapseSerializedBatchSelectGenericName",

    //SFE_BATCH_PARTIAL_COMPLETE
    SFE_BATCH_PARTIAL_COMPLETION_GRID_CONTAINER = "sfeBatchPartialCompletionGridContainer",
    SFE_BATCH_PARTIAL_COMPLETION_GRID_GENERIC_NAME = "sfeBatchPartialCompletionGridGenericName",

    //SFE batch mangement grids
    SFE_GROUP_LISTING_GRID_GENERIC_NAME = "sfeGroupListingGridGenericName",
    SFE_GROUP_LISTING_GRID_CONTAINER = "sfeGroupListingGridContainer",
    SFE_GROUP_MANAGEMENT_WO_GRID_GENERIC_NAME = "sfeGroupManagementWoGridGenericName",
    SFE_GROUP_MANAGEMENT_WO_GRID_CONTAINER = "sfeGroupManagementWoGridContainer",

    //SFE Group Creation For serial number grid
    SFE_SERIAL_LISTING_FOR_GROUP_CREATION_GRID_CONTAINER = "sfeSerialListingForGroupCreationGridContainer",
    SFE_SERIAL_LISTING_FOR_GROUP_CREATION_GRID_GENERIC_NAME = "sfeSerialListingForGroupCreationGridGenericName",
    SFE_WITNESS_HISTORY_GRID_CONTAINER = "sfeWitnessHistoryGridContainer",
    SFE_WITNESS_HISTORY_GRID_GENERIC_NAME = "sfeWitnessHistoryGridGenericName",
    DUPLICATE_INVENTORY_FOR_TC_LOWER_GRID_CONTAINER = "duplicateInventoryForTcLowerGridContainer",
    DUPLICATE_INVENTORY_FOR_TC_LOWER_GRID_GENERIC_NAME = "duplicateInventoryForTcLowerGridGenericName",

    // Select BOM part revision container
    SELECT_BOM_PART_REVISION_CONTAINER = 'selectBomPartRevisionContainer',
    SELECT_BOM_PART_REVISION_GRID_GENERIC_NAME = "selectBomPartRevisionGridGenericName",
  // Events List grid
  EVENTS_LIST_GRID_CONTAINER = "eventsListGridContainer",
  EVENTS_LIST_GENERIC_NAME = "eventsListGenericName",

  // Events Audit List grid
  EVENTS_AUDIT_LIST_GRID_CONTAINER = "eventsAuditListGridContainer",
  EVENTS_AUDIT_LIST_GENERIC_NAME = "eventsAuditListGenericName",

  // Event Part Number Relation List grid
  EVENT_PART_NUMBER_REL_LIST_GRID_CONTAINER = "eventPartNumberRelListGridContainer",
  EVENT_PART_NUMBER_REL_LIST_GENERIC_NAME = "eventPartNumberRelListGenericName",

  // Event Segment Relation List grid
  EVENT_SEGMENT_REL_LIST_GRID_CONTAINER = "eventSegmentRelListGridContainer",
  EVENT_SEGMENT_REL_LIST_GENERIC_NAME = "eventSegmentRelListGenericName",

  // Event Segment Relation Related Part Number List grid
  EVENT_SEGMENT_REL_PARTS_LIST_GRID_CONTAINER = "eventSegmentRelPartsListGridContainer",
  EVENT_SEGMENT_REL_PARTS_LIST_GENERIC_NAME = "eventSegmentRelPartsListGenericName",

  // FME Grid List
  FME_TYPE_LIST_GRID_CONTAINER = "fmeTypeListGridContainer",
  FME_TYPE_LIST_GRID_GENERIC_NAME = "fmeTypeListGridGenericName",
  //Item Master
  ITEM_MASTER_LIST_GRID_CONTAINER = "itemMasterListGridContainer",
  ITEM_MASTER_LIST_GENERIC_NAME = "itemMasterListGenericName",
  OPPORTUNITY_COUNT_LIST_GRID_CONTAINER = "opportunityCountListGridContainer",
  OPPORTUNITY_COUNT_LIST_GENERIC_NAME = "opportunityCountListGenericName",
  ALTERNATE_PARTS_LIST_GRID_CONTAINER = "alternatePartsListGridContainer",
  ALTERNATE_PARTS_LIST_GENERIC_NAME = "alternatePartsListGenericName",
  RELATED_SEGMENTS_LIST_GRID_CONTAINER = "relatedSegmentListGridContainer",
  RELATED_SEGMENTS_LIST_GENERIC_NAME = "relatedSegmentListGenericName",
  ITEM_MASTER_CONTROL_LIST_GRID_CONTAINER = "itemMasterControlListGridContainer",
  ITEM_MASTER_CONTROL_LIST_GENERIC_NAME = "itemMasterControlListGenericName",
  ITEM_MASTER_CONTROL_AUDIT_LIST_GRID_CONTAINER = "itemMasterControlAuditListGridContainer",
  ITEM_MASTER_CONTROL_AUDIT_LIST_GENERIC_NAME = "itemMasterControlAuditListGenericName",
  UPDATE_TC_BOM_GRID_CONTAINER = "updateTcBomGridContainer",
  UPDATE_TC_BOM_GRID_GENERIC_NAME = "updateTcBomGridGenericName",
  ITEM_MASTER_PIVOT_CONTAINER = "itemMasterPivotContainer",
  ITEM_MASTER_PIVOT_GENERIC_NAME = "itemMasterPivotGenName",

  // TC > Manage Indenture
  TC_MI_DM_LIST_GRID_CONTAINER = "tcManageIndentureDmListGridContainer",
  TC_MI_DM_LIST_GENERIC_NAME = "tcManageIndentureDmListGenericName",
  TC_MI_IP_LIST_GRID_CONTAINER = "tcManageIndentureIpListGridContainer",
  TC_MI_IP_LIST_GENERIC_NAME = "tcManageIndentureIpListGenericName",
  TC_MI_NC_LIST_GRID_CONTAINER = "tcManageIndentureNcListGridContainer",
  TC_MI_NC_LIST_GENERIC_NAME = "tcManageIndentureNcListGenericName",
  TC_MI_RI_LIST_GRID_CONTAINER = "tcManageIndentureRiListGridContainer",
  TC_MI_RI_LIST_GENERIC_NAME = "tcManageIndentureRiListGenericName",
  TC_MI_TI_LIST_GRID_CONTAINER = "tcManageIndentureTiListGridContainer",
  TC_MI_TI_LIST_GENERIC_NAME = "tcManageIndentureTiListGenericName",
  TC_MI_ROUTING_LIST_GRID_CONTAINER = "tcManageIndentureRoutingListGridContainer",
  TC_MI_ROUTING_LIST_GENERIC_NAME = "tcManageIndentureRoutingListGenericName",

  // SI -> Log Events
  LOG_EVENTS_GRID_CONTAINER = "logEventsGridContainer",
  LOG_EVENTS_GRID_GENERIC_NAME = "logEventsGridGenericName",
  LOG_EVENTS_LOG_EVENT_LIST_GRID_CONTAINER = "logEventsLogEventsGridContainer",
  LOG_EVENTS_LOG_EVENT_LIST_GENERIC_NAME = "logEventsLogEventsGridGenericName",

  // Log Events Header Interval Control List Grid
  HEADER_INTERVAL_CONTROL_LIST_GRID_CONTAINER = 'headerIntervalControlListGridContainer',
  HEADER_INTERVAL_CONTROL_LIST_GRID_GENERIC_NAME = 'headerIntervalControlListGridGenericName',

  // Event Type List Grid
  EVENT_TYPE_LIST_GRID_CONTAINER = 'eventTypeListGridContainer',
  EVENT_TYPE_LIST_GRID_GENERIC_NAME = 'eventTypeListGridGenericName',

  // RI -> Common Criteria
    RI_COMMON_COMMODITY_REL_LIST_GRID_CONTAINER = "riCommonCommodityRelListGridContainer",
    RI_COMMON_COMMODITY_REL_LIST_GENERIC_NAME = "riCommonCommodityRelListGenericName",
    RI_COMMON_PART_GROUP_REL_LIST_GRID_CONTAINER = "riCommonPartGroupRelListGridContainer",
    RI_COMMON_PART_GROUP_REL_LIST_GENERIC_NAME = "riCommonPartGroupRelListGenericName",
    RI_COMMON_CLAUSE_REL_LIST_GRID_CONTAINER = "riCommonClauseRelListGridContainer",
    RI_COMMON_CLAUSE_REL_LIST_GENERIC_NAME = "riCommonClauseRelListGenericName",
    RI_COMMON_CRIT_LIST_GRID_CONTAINER = "riCommonCriteriaListGridContainer",
    RI_COMMON_CRIT_LIST_GENERIC_NAME = "riCommonCriteriaListGenericName",
    RI_COMMON_CRITERIA_HISTORY_LIST_GRID_CONTAINER = "riCommonCriteriaHistListGridContainer",
    RI_COMMON_CRITERIA_HISTORY_LIST_GENERIC_NAME = "riCommonCriteriaHistListGenericName",

  // RSK Process
  RISK_MANAGEMENT_LIST_GRID_CONTAINER = "rskListGridContainer",
  RISK_MANAGEMENT_LIST_GRID_GENERIC_NAME = "rskListGridGenericName",
  RISK_MANAGEMENT_PIVOT_CONTAINER = "riskManagementPivotContainer",
  RISK_MANAGEMENT_PIVOT_GENERIC_NAME = "riskManagementPivotGenName",
  //RSK Subscription Grid
  RSK_SUBSCRIPTION_GRID_CONTAINER = "rskSubscriptionGridContainer",
  RSK_SUBSCRIPTION_GRID_GENERIC_NAME = "rskSubscriptionGridGenericName",
  // RSK Type List
  RSK_TYPE_LIST_GRID_CONTAINER = "rskTypeListGridContainer",
  RSK_TYPE_LIST_GRID_GENERIC_NAME = "rskTypeListGridGenericName",

  // RSK Type Relation Approval Group
  RSK_TYPE_REL_APPROVAL_GROUP_LIST_GRID_CONTAINER = "rskTypeRelApprovalGroupGridContainer",
  RSK_TYPE_REL_APPROVAL_GROUP_LIST_GRID_GENERIC_NAME = "rskTypeRelApprovalGroupGridGenericName",

  // RSK Type Relation Process Report
  RSK_TYPE_REL_PROCESS_REPORT_LIST_GRID_CONTAINER = "rskTypeRelProcessReportGridContainer",
  RSK_TYPE_REL_PROCESS_REPORT_LIST_GENERIC_NAME = "rskTypeRelProcessReportGridGenericName",

  // RSK Type Relation Potential Areas of Impact
  RSK_TYPE_REL_POTENTIAL_AREAS_OF_IMPACT_GRID_CONTAINER = "rskTypeRelPotentialAreasOfImpactGridContainer",
  RSK_TYPE_REL_POTENTIAL_AREAS_OF_IMPACT_GRID_GENERIC_NAME = "rskTypeRelPotentialAreasOfImpactGridGenericName",

  // RSK Type Relation CA Type
  RSK_TYPE_REL_CA_TYPE_LIST_GRID_CONTAINER = "rskTypeRelCaTypeGridContainer",
  RSK_TYPE_REL_CA_TYPE_LIST_GENERIC_NAME = "rskTypeRelCaTypeGridGenericName",
  // Consumable Transaction Out Grid
  CONSUMABLE_TRANSACTION_OUT_GRID_CONTAINER = "consumableTransactionOutListGridContainer",
  CONSUMABLE_TRANSACTION_OUT_GENERIC_NAME = "consumableTransactionOutListGenericName",

  // Consumable Transaction In Grid
  CONSUMABLE_TRANSACTION_IN_GRID_CONTAINER = "consumableTransactionInListGridContainer",
  CONSUMABLE_TRANSACTION_IN_GENERIC_NAME = "consumableTransactionInListGenericName",

  //GT Asset Transaction Grid
  GT_ASSET_TRANS_GRID_CONTAINER = 'gtAssetTransGridContainter',
  GT_ASSET_TRANS_GENERIC_NAME = 'gtAssetTransactionsList',

  // GT gtMaster > Revision History
  GT_MASTER_REVISION_LIST_GRID_CONTAINER = 'gtMasterRevisionHistoryListGridContainer',
  GT_MASTER_REVISION_LIST_GENERIC_NAME = 'gtMasterRevisionHistoryList',

  SUPPLIER_RECOVERY_GRID_CONTAINER = 'gridContainer',
  SUPPLIER_RECOVERY_GRID_GENERIC_NAME = 'supplierrecovery',

  // SPC Data Entry constants
  SPC_DATA_ENTRY_LIST_CONTAINER = "spcDataEntryListContainer",
  SPC_DATA_ENTRY_GENERIC_NAME = "spcDataEntryGenericName",

  // GT Asset Type
  GT_TYPE_LIST_GRID_CONTAINER = "gtTypeListGridContainer",
  GT_TYPE_LIST_GRID_GENERIC_NAME = "gtTypeListGridGenericName",
  GT_TYPE_HISTORY_LIST_GRID_CONTAINER = "gtTypeHistoryListGridContainer",
  GT_TYPE_HISTORY_LIST_GRID_GENERIC_NAME = "gtTypeHistoryListGridGenericName",

   // GT -> Transaction In (Tree List)
  GT_IN_FROM_CUSTOMER_TREE_LIST_CONTAINER = "gtInFromCustomerTreeListContainer",
  GT_IN_FROM_SUPPLIER_TREE_LIST_CONTAINER = "gtInFromSupplierTreeListContainer",
  GT_IN_TRANSFER_IN_TREE_LIST_CONTAINER = "gtInTransferInTreeListContainer",
  GT_IN_BY_EMPLOYEE_TREE_LIST_CONTAINER = "gtInByEmployeeTreeListContainer",
  GT_OUT_BY_EMPLOYEE_TREE_LIST_CONTAINER = "gtOutByEmployeeTreeListContainer",
  GT_OUT_TO_SUPPLIER_TREE_LIST_CONTAINER = "gtOutToSupplierTreeListContainer",
  GT_OUT_TO_CUSTOMER_TREE_LIST_CONTAINER = "gtOutToCustomerTreeListContainer",
  GT_OUT_TRANSFER_IN_TREE_LIST_CONTAINER = "gtOutTransferOutreeListContainer",

  GT_IN_BY_EMPLOYEE_TREE_LIST_GENERIC_NAME = "gtInByEmployeeTreeListGenericName",
  GT_IN_FROM_CUSTOMER_TREE_LIST_GENERIC_NAME = "gtInFromCustomerTreeListGenericName",
  GT_IN_TRANSFER_IN_TREE_LIST_GENERIC_NAME = "gtInTransferInTreeListGenericName",
  GT_IN_FROM_SUPPLIER_TREE_LIST_GENERIC_NAME = "gtInFromSupplierTreeListGenericName",

  GT_OUT_BY_EMPLOYEE_TREE_LIST_GENERIC_NAME = "gtOutByEmployeeTreeListGenericName",
  GT_OUT_TO_CUSTOMER_TREE_LIST_GENERIC_NAME = "gtOutFromCustomerTreeListGenericName",
  GT_OUT_TRANSFER_OUT_TREE_LIST_GENERIC_NAME = "gtOutTransferOutTreeListGenericName",
  GT_OUT_TO_SUPPLIER_TREE_LIST_GENERIC_NAME = "gtOutFromSupplierTreeListGenericName",

  //Security Group Maintenance
  AC_SECURITY_GROUP_GRID_CONTAINER = "acSecurityGroupGridContainer",
  AC_SECURITY_GROUP_GRID_GENERIC_NAME = "acSecurityGroupList",

    // SFE traceability Bom Grid
    SFE_TRACEABILITY_BOM_GRID_CONTAINER = "sfeTraceabilityBomGridContainer",
    SFE_TRACEABILITY_BOM_GRID_GENERIC_NAME = "sfeTraceabilityBomGridGenericName",

    // SFE Action Items History List
    ACTION_ITEMS_HISTORY_GRID_CONTAINER = "actionItemHistoryListGridContainer",
    ACTION_ITEMS_HISTORY_GRID_GENERIC_NAME = "actionItemHistoryListGridGenericName",

    // SFE Action Items List
    ACTION_ITEMS_GRID_CONTAINER = "actionItemsGridContainer",
    ACTION_ITEMS_GRID_GENERIC_NAME = "actionItemsGridGenericName",

    // SFE Test Inspect
    SOURCE_NC_GENERIC_NAME = 'sourcenccriteriaselect',

  //RSK Task Plan Grid
  RSK_TASK_PLAN_GRID_CONTAINER = "rskTaskPlanGridContainer",
  RSK_TASK_PLAN_GRID_GENERIC_NAME = "rskTaskPlanGridGenericName",

  //RSK Task Plan Records for CA Grid
  RSK_TASK_PLAN_RECORDS_FOR_CA_GRID_CONTAINER = "rskTaskPlanForCaGridContainer",
  RSK_TASK_PLAN_RECORDS_FOR_CA_GRID_GENERIC_NAME = "rskTaskPlanForCaGridGenericName",

  // RSK Approvals
  RSK_APPROVALS_GRID_CONTAINER = "rskApprovalsGridContainer",
  RSK_APPROVALS_GRID_GENERIC_NAME = "rskApprovalsGridGenericName",

  // RSK Action History
  RSK_ACTION_HISTORY_GRID_CONTAINER = "rskActionHistoryGridContainer",
  RSK_ACTION_HISTORY_GENERIC_NAME = "rskActionHistoryGenericName",

  //TM > Class Scheduling
  TM_TRAINING_CLASS_LIST_GRID_CONTAINER = "tmTrainingClassListGridContainer",
  TM_TRAINING_CLASS_LIST_GENERIC_NAME = "tmTrainingClassListGenericName",
  TM_TRAINING_CLASS_AUDIT_GRID_CONTAINER = "tmTrainingClassAuditGridContainer",
  TM_TRAINING_CLASS_AUDIT_GENERIC_NAME = "tmTrainingClassAuditGenericName",
  TM_CLASS_SCHEDULING_LIST_GRID_CONTAINER = "tmClassSchedulingListGridContainer",
  TM_CLASS_SCHEDULING_LIST_GENERIC_NAME = "tmClassSchedulingListGenericName",

  UID_FORM_SERIAL_NUMBER_LIST_GRID_CONTAINER = 'uidFormSerialNumberListGridContainer',

  // FME Task Plan Grids
  FME_TASK_PLAN_GRID_CONTAINER = 'fmeTaskPlanGridContainer',
  FME_TASK_PLAN_GRID_GENERIC_NAME = 'fmeTaskPlanGridGenericName',
  FME_TASK_PLAN_RECORDS_FOR_CA_GRID_CONTAINER = 'fmeTaskPlanRecordsForCaGridContainer',
  FME_TASK_PLAN_RECORDS_FOR_CA_GRID_GENERIC_NAME = 'fmeTaskPlanRecordsForCaGridGenericName',

    //IP/RI Charecteristic Management Criteria List
    CHAR_MANAGEMENT_CRIT_LIST_CONTAINER = "charManagementCritListContainer",
    CHAR_MANAGEMENT_CRIT_LIST_GENERIC_NAME = "charManagementCritListGenericName",
    CHAR_MNG_PART_NUMBER_HEADER_GRID_CONTAINER = "charMngPartNumberHeaderGridContainer",
    CHAR_MNG_PART_NUMBER_HEADER_TO_MAP_GRID_CONTAINER = "charMngPartNumberHeaderToMapGridContainer",

    // char management part num/part rev grid
    PART_NUM_PART_REV_CONTAINER = "charMangCritPartNumPartRevGridContainer",

 //Agent log
  AGENT_LOG_GRID_CONTAINER = "agentLogGridContainer",
  AGENT_LOG_GRID_GENERIC_NAME = "agentLogGridGenericName2",

  //Interface Configuration Maintenance container
  GRID_AGENT_MAINTENANCE_CONTAINER = 'gridAgentMaintenanceContainer',

  // Email Integration Event Viewer
  EVENT_VIEWER_EMAIL_RECORD_GRID_CONTAINER = 'eventViewerEmailRecordGridContainer',
  EVENT_VIEWER_EMAIL_RECORD_GENERIC_NAME = 'eventViewerEmailRecordGenericName',

  GRID_AGENT_WIP_OPERATION_CONTAINER = 'gridAgentWipOperationContainer',
  GRID_AGENT_OVERWRITE_SETTINGS_CONTAINER = 'gridAgentOverwriteSettingsContainer',
  GRID_AGENT_SAP_VENDOR_CONTAINER = 'gridAgentSAPVendorContainer',

  // Personnel Agent Active directory and Database Mapping grid
  ACTIVE_DIR_AND_AGENT_DB_FIELD_MAP_GRID_CONTAITER = 'activeDirectoryAgentDBMappingGridContainer',
  ACTIVE_DIR_AND_AGENT_DB_FIELD_MAP_GRID_GENERIC_NAME = 'activeDirectoryAgentDBMappingGridGenName',

  GRID_AGENT_ORGANIZATION_ID_CONTAINER = 'gridAgentOrganizationIdContainer',
  GRID_AGENT_WAREHOUSE_ID_CONTAINER = 'gridAgentwarehouseIdContainer',

 // AC Business Unit Setup
  BUSINESS_UNIT_LIST_GRID_CONTAINER = "businessUnitSetupListGridContainer",
  BUSINESS_UNIT_LIST_GENERIC_NAME = "businessUnitSetupGenericName",

  // DM module setup
  DM_HEADER_PAGE_LIST_GRID_CONTAINER = "dmHeaderPageListGridContainer",
  DM_HEADER_PAGE_LIST_GRID_GENERIC_NAME = "dmHeaderPageListGridGenericName",
  // Program To Ncr Approval Relation
  PROGRAM_TO_NCR_APPROVAL_RELATION_GRID_CONTAINER = "programToNcrApprovalRelationListGridContainer",
  PROGRAM_TO_NCR_APPROVAL_RELATION_GRID_GENERIC_NAME = "programToNcrApprovalRelationListGridGenericName",
  PROGRAM_TO_NCR_APPROVAL_RELATION_RESULT_GRID_CONTAINER = "programToNcrApprovalRelationResultGridContainer",
  PROGRAM_TO_NCR_APPROVAL_RELATION_RESULT_GRID_GENERIC_NAME = "programToNcrApprovalRelationResultGridGenericName",

  // Project to Ncr Approval Relation
  PROJECT_TO_NCR_APPROVAL_RELATION_GRID_CONTAINER = "projectToNcrApprovalRelationListGridContainer",
  PROJECT_TO_NCR_APPROVAL_RELATION_GRID_GENERIC_NAME = "projectToNcrApprovalRelationListGridGenericName",
  PROJECT_TO_NCR_APPROVAL_RELATION_RESULT_GRID_CONTAINER = "projectToNcrApprovalRelationResultGridContainer",
  PROJECT_TO_NCR_APPROVAL_RELATION_RESULT_GRID_GENERIC_NAME = "projectToNcrApprovalRelationResultGridGenericName",

  HISTORY_ROUTE_CODE_GRID_CONTAINER = "historyRouteCodeGridContainer",
  HISTORY_ROUTE_CODE_GENERIC_NAME = "historyRouteCodeGenericName",
  HISTORY_OP_STEPS_GRID_CONTAINER = "historyOpStepsGridContainer",
  HISTORY_OP_STEPS_GENERIC_NAME = "historyOpStepsGenericName",

  MASS_UPDATE_WO_WORK_INSTRUCTION_GRID_CONTAINER = "massUpdateWoWorkInstructionGridContainer",
  MASS_UPDATE_WO_WORK_INSTRUCTION_GRID_GENERIC_NAME = "massUpdateWoWorkInstructionGridGenericName",
  MASS_UPDATE_WO_OPERATION_STEPS_WORK_INSTRUCTION_GRID_CONTAINER = "massUpdateWoOperationStepsWorkInstructionGridContainer",

  // procedure Code action
  PROCEDURE_CODE_LIST_GENERIC_NAME = "procedureCodeListGenericName",
  PROCEDURE_CODE_LIST_GRID_CONTAINER = "procedureCodeGridContainer",

  GT_PREVIEW_CRIT_GRID_CONTAINER = "gtPreviewCritGridContainer",
  GT_PREVIEW_CRIT_GRID_GENERIC_NAME = "gtPreviewCritGridGenericName",

  GT_TOOL_CRITERIA_GRID_CONTAINER = 'gtToolCriteriaGridContainer',
  GT_TOOL_CRITERIA_GENERIC_NAME = 'gtToolCriteriaGenericName',
  GT_REQUIRED_TOOL_LISTING_GRID_CONTAINER = 'gtRequiredToolListingGridContainer',
  // GT Process -> List
  GT_PROCESS_LIST_GRID_CONTAINER = 'gtProcessListGridContainer',
  GT_PROCESS_LIST_GENERIC_NAME = 'gtProcessList',

  GT_STD_TOOL_NUM_CONTAINER = "stdToolNumGridContainer",
  GT_STD_TOOL_NUM_GENERIC_NAME = "stdToolNumGenericName",
  GT_CALIB_STD_TOOL_NUM_HISTORY_LIST_GRID_CONTAINER = "gtCalibStdToolNumHistGridContainer",
  GT_CALIB_STD_TOOL_NUM_HISTORY_LIST_GENERIC_NAME = "gtCalibStdToolNumHistListGenericName",
  MAINT_SCHEDULING_CONTAINER = "maintSchedulingContainer",
  MAINT_SCHEDULING_GENERIC_NAME = "maintSchedulingGenericName",

 //Ip inspection maintenance
 IP_MAIN_LIST_GRID_CONTAINER = 'ipMainListGridContainer',
 IP_MAIN_LIST_GRID_GENERIC_NAME = 'ipMainListGridGenericName',
 IP_MAIN_SERIAL_GRID_CONTAINER = 'ipMainSerialGridContainer',
 IP_MAIN_SERIAL_GRID_GENERIC_NAME = 'ipMainSerialGridGenericName',

//RI Audit Trail
  RI_IDENT_AUDIT_GRID_CONTAINER = "riIdentAuditGridContainer",
  RI_IDENT_AUDIT_GENERIC_NAME = "riIdentAuditGenericName",

  // RI Transaction Audit constants
  RI_TRANSACT_AUDIT_GRID_CONTAINER = "riTransactAuditGridContainer",
  RI_TRANSACT_AUDIT_GENERIC_NAME = "riTransactAuditGenericName",

  //RI Traceability
  RI_ADD_REMOVE_TRACEABILITY_GRID_CONTAINER = 'RIAddRemoveTraceabilityGridContainer',
  RI_ADD_REMOVE_TRACEABILITY_SERIALIZED_GENERIC_NAME = 'RIAddRemoveTraceabilityGridGenericNameSerialized',
  RI_ADD_REMOVE_TRACEABILITY_NONSERIALIZED_GENERIC_NAME = 'RIAddRemoveTraceabilityGridGenericNameNonSerialized',

  //Associated Sub-Tier Suppliers
  ASSOCIATED_SUB_TIER_SUPPLIERS_GRID_CONTAINER = 'associatedSubTierSuppliersGridContainer',
  ASSOCIATED_SUB_TIER_SUPPLIERS_GRID_GENERIC_NAME = 'associaterSubTierSuppliersGridGenericName',

  // Receiving Inspection Criteria grids
  RECEIVING_INSPECTION_CRITERIA_GRID_CONTAINER = "receivingInspectionCriteriaGridContainer",
  RECEIVING_INSPECTION_CRITERIA_GRID_GENERIC_NAME = "receivingInspectionCriteriaGridGenericName",
  RI_FAI_DETAIL_GRID_CONTAINER = "riFaiDetailGridContainer",
  RI_FAI_DETAIL_GRID_GENERIC_NAME = "riFaiDetailGridGenericName",
  RI_TOOL_USAGE_GRID_CONTAINER = "riToolUsageGridContainer",
  RI_TOOL_USAGE_GRID_GENERIC_NAME = "riToolUsageGridGenericName",
  RI_INSPECT_CUSTOM_DATA_CALC_GRID_CONTAINER = "riInspectCustomDataCalcGridContainer",

  // Receiving Inspection Traceable Results grids
  RI_TRACEABLE_RESULT_LIST_GRID_CONTAINER = "riTraceableResultListGridContainer",
  RI_TRACEABLE_RESULT_LIST_GENERIC_NAME = "riTraceableResultListGenericName",
  RI_FAI_COMPLETE_SERIAL_GRID_CONTAINER = "riFaiCompleteSerialGridContainer",
  RI_FAI_COMPLETE_SERIAL_GRID_GENERIC_NAME = "riFaiCompleteSerialGridGenericName",
  RI_FAI_COMP_TRACE_GRID_CONTAINER = "riFaiCompTraceGridContainer",
  RI_FAI_COMP_TRACE_GRID_GENERIC_NAME = "riFaiCompTraceGridGenericName",
  RI_FAI_COMP_ASSIGNED__GRID_CONTAINER = "riFaiCompAssignedGridContainer",
  RI_FAI_COMP_ASSIGNED__GRID_GENERIC_NAME = "riFaiCompAssignedGridGenericName",

  SELECT_BOM_PART_REVISION = "selectBomPartRevision",

  //SI -> View DPM Results
  VIEW_DPM_RESULTS_GRID_CONTAINER = "viewDpmResultsListGridContainer",
  VIEW_DPM_RESULTS_GRID_GENERIC_NAME = "viewDpmResultsListGenericName",

  //SI -> Traceable Element Transactions
  TRACEABLE_ELEMENT_TRANSACTIONS_GRID_CONTAINER = 'transGridContainer',
  TRACEABLE_ELEMENT_TRANSACTIONS_GRID_GENERIC_NAME = 'sfetransactions',

// RI > First Article Inspection
  FAI_LIST_GRID_CONTAINER = 'faiGridContainer',
  FAI_LIST_GRID_GENERIC_NAME = 'failist',
  RI_FAI_LIST_GRID_CONTAINER = 'riFaiGridContainer',
  RI_FAI_LIST_GRID_GENERIC_NAME = 'rifailist',

  //SI -> Traceable Element Status
  TRACE_ELEMENT_STATUS_GRID_CONTAINER = "traceElementStatusGridContainer",
  TRACE_ELEMENT_STATUS_GRID_GENERIC_NAME = "traceElementStatusGenericName",

  SPECIFIC_CALIBRATION_HISTORY_LIST_GRID_CONTAINER = 'specificCalibrationHistoryListGridContainer',
  SPECIFIC_CALIBRATION_HISTORY_LIST_GENERIC_NAME = 'specificCalibrationHistoryListGenericName',

  // Specific Calibration Copy Wizard Grids
  SPECIFIC_CALIBRATION_COPY_WIZ_LIST_GRID_CONTAINER = 'specificCalibrationCopyWizListGridContainer',
  SPECIFIC_CALIBRATION_COPY_WIZ_LIST_GENERIC_NAME = 'specificCalibrationCopyWizListGenericName',
  SPECIFIC_CALIBRATION_COPY_WIZ_CURR_SELECT_GRID_CONTAINER = 'specificCalibrationCopyWizCurrSelectGridContainer',
  SPECIFIC_CALIBRATION_COPY_WIZ_CURR_SELECT_GENERIC_NAME = 'specificCalibrationCopyWizCurrSelectGenericName',
  SPECIFIC_CALIBRATION_COPY_WIZ_PREV_DATA_GRID_CONTAINER = 'specificCalibrationCopyWizPrevDataGridContainer',
  SPECIFIC_CALIBRATION_COPY_WIZ_PREV_DATA_GENERIC_NAME = 'specificCalibrationCopyWizPrevDataGenericName',

 // TCM > Material Allocation
  MATERIAL_ALLOCATION_UPPER_GRID = 'materialAllocationUpperGrid',
  MATERIAL_ALLOCATION_LOWER_GRID = 'materialAllocationLowerGrid',
  DUPLICATE_INVENTORY_FOR_MAT_ALLOC_GRID_CONTAINER = 'duplicateInventoryForMatAllocGridContainer',
  DUPLICATE_INVENTORY_FOR_MAT_ALLOC_GRID_GENERIC_NAME = 'duplicateInventoryForMatAllocGridGenericName',

  // SN Parameters grid
  SN_PARAMS_LIST_GRID_CONTAINER = "snParametersListGridContainer",
  SN_PARAMS_LIST_GRID_GENERIC_NAME = "snParametersListGridGenericName",
  SN_PARAMS_TRACEABLE_REPORT_GRID_CONTAINER = "snParametersTraceableReportGridContainer",
  SN_PARAMS_TRACEABLE_REPORT_GRID_GENERIC_NAME = "snParametersTraceableReportGridGenericName",

  NC_SERIAL_LIST_GRID_CONTAINER = 'ncSerialListGridContainer',
  NC_SERIAL_LIST_GRID_GENERIC_NAME = "ncSerialList",
  EXPORT_IMPORT_LOG_GRID_CONTAINER = "exportImportLogGridContainer",

  SOURCE_INSPECTION_LIST_GENERIC_NAME = "siList",

  // GT grids
  GT_MASTER_LIST_GRID_CONTAINER = 'gtMasterListGridContainer',
  GT_MASTER_LIST_GENERIC_NAME = 'gtMasterList',

  GT_MASTER_LIST_PIVOT_CONTAINER = 'gtMasterListPivotContainer',
  GT_MASTER_LIST_PIVOT_GENERIC_NAME = 'gtMasterListPivotGenericName',

  GT_MASTER_ASSET_TO_STOCK_ROOM_RELATION_GRID_CONTAINER = 'gtMasterAssetToStockRoomLocationGridContainer',
  GT_MASTER_ASSET_TO_STOCK_ROOM_RELATION_GRID_GENERIC_NAMER = 'gtMasterAssetToStockRoomLocationGridGenericName',

  GT_MASTER_TEST_LIST_GRID_CONTAINER = 'gtMasterTestListGridContainer',
  GT_MASTER_TEST_LIST_GENERIC_NAME = 'gtMasterTestList',

  GT_MASTER_STANDARD_GRID_CONTAINER = 'gtMasterStandardListGridContainer',
  GT_MASTER_STANDARD_GENERIC_NAME = 'gtMasterStandardList',

  TEST_STATION_AUDIT_TRAIL_CONTAINER = 'testStationAuditTrailGridContainer',
  TEST_STATION_AUDIT_TRAIL_GENERIC_NAME = 'testStationAuditTrailGenericName',
  GT_TOOL_USAGE_LIST_GRID_CONTAINER = 'gtToolUsageListGridContainer',
  GT_TOOL_USAGE_LIST_GENERIC_NAME = 'gtToolUsageListGridGenericName',

  // Supplier Category
  SUPPLIER_CATEGORY_LIST_GRID_CONTAINER = 'supplierCategoryListGridContainer',
  SUPPLIER_CATEGORY_LIST_GRID_GENERIC_NAME = 'supplierCategoryListGridGenericName',
  REC_DELIVERY_GRID_CONTAINER = 'recDeliveryGridContainer',
  REC_DELIVERY_GRID_GENERIC_NAME = 'recDeliveryGridGenericName',
  NC_SCALE_GRID_CONTAINER = 'ncScaleGridContainer',
  NC_SCALE_GRID_GENERIC_NAME = 'ncScaleGridGenericName',
  PO_DELIVERY_GRID_CONTAINER = 'poDeliveryGridContainer',
  PO_DELIVERY_GRID_GENERIC_NAME = 'poDeliveryGridGenericName',
  QIC_WEIGHTS_GRID_CONTAINER = 'qicWeightsGridContainer',
  QIC_WEIGHTS_GRID_GENERIC_NAME = 'qicWeightsGridGenericName',
  SUPPLIER_CATEGORY_HISTORY_GRID_CONTAINER = 'supplierCategoryHistoryGridContainer',
  SUPPLIER_CATEGORY_HISTORY_GRID_GENERIC_NAME = 'supplierCategoryHistoryGridGenericName',

  // Supplier Master
  SUPPLIER_MASTER_LIST_CONTAINER = "smListGridContainer",
  SUPPLIER_MASTER_QUERY_GENERIC_NAME_SITE_MANAGED = "smSupMasterListSiteManaged",
  SUPPLIER_MASTER_QUERY_GENERIC_NAME_NON_SITE_MANAGED = "smSupMasterListNotSiteManaged",
  SUPPLIER_MASTER_STATUS_UPDATE_GRID_CONTAINER = "smStatusUpdateGridContainer",
  SUPPLIER_MASTER_STATUS_UPDATE_GENERIC_NAME = "smStatusUpdateGenericName",
  SUPPLIER_MASTER_PART_STATUS_GRID_CONTAINER = 'smPartStatusGridContainer',
  SUPPLIER_MASTER_PART_STATUS_GENERIC_NAME = 'smPartStatusGenericName',
  SUPPLIER_MASTER_PART_CERT_GRID_CONTAINER = 'smPartCertificationGridContainer',
  SUPPLIER_MASTER_PART_CERT_GENERIC_NAME = 'smPartCertificationGenericName',
  PART_LIST_GRID_CONTAINER = 'partListGridContainer',
  PART_LIST_GENERIC_NAME = 'partListGenericName',
  SUPPLIER_MASTER_COMMODITY_GRID_CONTAINER = 'smCommodityGridContainer',
  SUPPLIER_MASTER_COMMODITY_GENERIC_NAME = 'smCommodityGenericName',
  SUPPLIER_MASTER_PROCESS_CAPABILITY_GRID_CONTAINER = 'smProcessCapabilityGridContainer',
  SUPPLIER_MASTER_PROCESS_CAPABILITY_GENERIC_NAME = 'smProcessCapabilityGenericName',
  PROCESS_CODES_SELECT_GRID_CONTAINER = 'processCodesSelectGridContainer',
  PROCESS_CODES_SELECT_GENERIC_NAME = 'processCodesSelectGenericName',
  SUPPLIER_MASTER_QUALITATIVE_GRID_CONTAINER = 'smQualitativeGridContainer',
  SUPPLIER_MASTER_QUALITATIVE_GENERIC_NAME = 'smQualitativeGenericName',
  SUPPLIER_MASTER_QUALITATIVE_AUDIT_GRID_CONTAINER = 'smQualitativeAuditGridContainer',
  SUPPLIER_MASTER_QUALITATIVE_AUDIT_GENERIC_NAME = 'smQualitativeAuditGenericName',
  SUPPLIER_MASTER_ASSOCIATED_DOCUMENTS_GRID_CONTAINER = 'smAssociatedDocumentsGridContainer',
  SUPPLIER_MASTER_ASSOCIATED_DOCUMENTS_GENERIC_NAME = 'smAssociatedDocumentsGenericName',
  SUPPLIER_MASTER_DOCUMENTS_SUBMITAL_GRID_CONTAINER = 'smDocumentsSubmittalGridContainer',
  SUPPLIER_MASTER_DOCUMENTS_SUBMITAL_GENERIC_NAME = 'smDocumentsSubmittalGenericName',
  SUPPLIER_MASTER_ASSOCIATED_SUBTIERS_GRID_CONTAINER = 'smAssociatedSubtiersGridContainer',
  SUPPLIER_MASTER_ASSOCIATED_SUBTIERS_GENERIC_NAME = 'smAssociatedSubtiersGenericName',
  SUPPLIER_MASTER_AUDIT_TRAIL_UPPER_LIST_GRID_CONTAINER = 'smAuditTrailUpperListGridContainer',
  SUPPLIER_MASTER_AUDIT_TRAIL_UPPER_LIST_GENERIC_NAME = 'smAuditTrailUpperListGenericName',
  SUPPLIER_MASTER_AUDIT_TRAIL_LOWER_LIST_GRID_CONTAINER = 'smAuditTrailLowerListGridContainer',
  SUPPLIER_MASTER_AUDIT_TRAIL_LOWER_LIST_GENERIC_NAME = 'smAuditTrailLowerListGenericName',
  SUPPLIER_MASTER_PART_STATUS_DM_DOCUMENT_MODAL_GRID_CONTAINER = 'smPartStatusDmDocumentModalGridContainer',
  SUPPLIER_MASTER_PART_STATUS_DM_DOCUMENT_MODAL_GENERIC_NAME = 'smPartStatusDmDocumentModalGenericName',

  // Popup 78 - Supplier Recovery
  POP_UP_78_SUPPLIER_RECOVERY_CONTAINER = "caSupplierRecoveryContainer",
  POP_UP_78_SUPPLIER_RECOVERY_GENERIC_NAME = "caSupplierRecoveryGenericName",

  /** DM VIEWER GRID CONFIG */
  DV_LIST_GRID_CONTAINER = "dvListGridContainer",
  DV_LIST_GENERIC_NAME = "dvListGenericName",

  DM_VIEWR_BUSINESS_UNIT_GRID_CONTAINER = "dmViewertBusinessunitListGridContainer",

  //Tcm Host Inventory
  TCM_HOST_INVENTORY_LIST_GRID_CONTAINER = "tcmHostInventoryGridContainer",
  TCM_HOST_INVENTORY_LIST_GRID_GENERIC_NAME = "tcmHostInventoryGridGenericName",

  // TM > Personnel To Skill Relation
  TM_TEST_RESULT_GRID_CONTAINER = "tmTestResultListGridContainer",
  TM_TEST_RESULT_GRID_GENERIC_NAME = "tmTestResultListGenericName",
  TM_EMP_TO_SKILL_HIST_GRID_CONTAINER = "tmEmpToSkillHistListGridContainer",
  TM_EMP_TO_SKILL_HIST_GRID_GENERIC_NAME = "tmEmpToSkillHistListGenericName",

  // Traceable Configuration Event Type List Grid
  TC_EVENT_TYPE_LIST_GRID_CONTAINER = 'tcEventTypeListGridContainer',
  TC_EVENT_TYPE_LIST_GENERIC_NAME = 'tcEventTypeListGenericName',

  // Manage indenture
  TC_MANAGE_INDENTURE_CONTAINER = 'tcManageIndentureContainer',
  TC_MANAGE_INDENTURE_GENERIC_NAME = 'tcManageIndentureGenericName',

  // AC > SErver Log Maintenance
  SERVER_LOG_MAINTENANCE_GRID_CONTAINER = "serverLogMaintenaceGridContainer",

   /**auditProcess*/
   AUDIT_RESULT_GRID_CONTAINER = 'AuditResultGridContainer',
   AUDIT_RESULT_GRID_GENERIC_NAME = 'auditResult',
   AUDIT_LIST_GRID_CONTAINER = 'gridContainer',
   AUDIT_LIST_GRID_GENERIC_NAME = 'auditlist',
   AUDIT_PROCESS_CODE_GRID_CONTAINER = 'gridContainer1',
   AUDIT_PROCESS_CODE_GRID_GENERIC_NAME = 'auditprocesscodelist',
   AUDIT_COMMODITY_CODE_GRID_CONTAINER = 'gridContainer2',
   AUDIT_COMMODITY_CODE_GRID_GENERIC_NAME = 'auditcommoditycodelist',
   AUDIT_PART_GROUP_GRID_CONTAINER = 'gridContainer3',
   AUDIT_PART_GROUP_GRID_GENERIC_NAME = 'auditpartgrouplist',
   AUDIT_PART_NUMBER_GRID_CONTAINER = 'gridContainer4',
   AUDIT_PART_NUMBER_GRID_GENERIC_NAME = 'auditpartnumberlist',
   AUDIT_TO_CA_LIST_GRID_CONTAINER = 'auditToCaListGridContainer',
   AUDIT_TO_CA_LIST_GRID_GENERIC_NAME = 'auditToCaList',
   AM_LIST_PIVOT_CONTAINER = 'amListPivotContainer',
   AM_LIST_PIVOT_GENERIC_NAME = 'amListPivotGenericName',

    /**Supplier Master */
    PROCESS_CAPABILITY_GRID_CONTAINER = 'smProcessCapabilityGridContainer',
    PROCESS_CAPABILITY_GRID_GENERIC_NAME = 'processcapability',
    PROCESS_CODES_SELECT_GRID_GENERIC_NAME = 'processcodeselect',
    CORRECTIVE_ACTION_LIST_GENERIC_NAME = 'calist',
    NONCONFORMANCE_LIST_GENERIC_NAME = 'nclist',
    SOURCE_INSPECTION_RESULT_GENERIC_NAME = 'siresult',
    SUPPLIER_MASTER_RATINGHIST_GENERIC_NAME = 'smratehist',
    SUPPLIER_MASTER_PARTS_STATUS_GENERIC_NAME = 'smpartstatus',
    SUPPLIER_MASTER_DOCUMENTS_GENERIC_NAME = 'smdocuments',
    SUPPLIER_MASTER_SUBTIERS_GENERIC_NAME = 'smsubtiers',
    SUPPLIER_MASTER_LIST_PIVOT_CONTAINER = 'smListPivotContainer',
    SUPPLIER_MASTER_LIST_PIVOT_GENERIC_NAME = 'smListPivotGenericName',

    SUPPLIER_BID_CALCULATOR_GENERIC_NAME = 'supplierbidcalc',
    SM_LETTER_TYPE_GENERIC_NAME = "smLetterTypeGenericName",
    SUPPLIER_TYPE_LIST_GRID_CONTAINER = 'supplierTypeListGridContainer',
    SUPPLIER_TYPE_LIST_GRID_GENERIC_NAME = 'supplierTypeList',
    CAPABILITY_CODE_LIST_GRID_CONTAINER = 'capabilityCodeListGridContainer',
    CAPABILITY_CODE_LIST_GRID_GENERIC_NAME = 'capabilityCodeListGridGenericName',
    SUPPLIER_STATUS_LIST_GENERIC_NAME = 'supplierStatusListGridGenericName',
    SUPPLIER_STATUS_LIST_GRID_CONTAINER = 'supplierStatusListGridContainer',

       //DM Grids
   DOCUMENT_MANAGMENT_LIST_GENERIC_NAME = 'dmlist',
   DM_LIST_PIVOT_CONTAINER = 'dmListPivotContainer',
   DM_LIST_PIVOT_GENERIC_NAME = 'dmListPivotGenericName',

   SUPPLIER_PURCHASE_GRID_GENERIC_NAME = 'suppurchasegrid',
   SUPPLIER_PURCHASE_CLAUSE_GENERIC_NAME = 'suppurchaseclause',
   SUPPLIER_PURCHASE_RECEIPT_GENERIC_NAME = 'suppurchasereceipts',
   SUPPLIER_PURCHASE_SHIPMENTS_GENERIC_NAME = 'suppurchaseshipments',

   SUPPLIER_VIEWMONTH_LIST_GENERIC_NAME = 'supviewmonthlist',
   SUPPLIER_VIEWMONTH_BYSUPPLIER_GENERIC_NAME = 'supviewmonthbysupplier',
   SUPPLIER_VIEWMONTH_BYPART_GENERIC_NAME = 'supviewmonthbypart',
   SUPPLIER_VIEWMONTH_BYCOMMODITY_GENERIC_NAME = 'supviewmonthbycommodity',

   //IP Grids
   IP_LIST_GRID_CONTAINER = 'ipGridContainer',
   IP_LIST_GRID_GENERIC_NAME = 'iplist',
   IP_TRACEABLE_GRID_CONTAINER = 'ipTraceGridContainer',
   IP_TRACEABLE_GRID_GENERIC_NAME = 'ipTraceList',
   IP_RESULT_TRACEABLE_CONTAINER = 'ipResultTraceGridContainer',
   IP_RESULT_TRACEABLE_GENERIC_NAME = 'ipResultTraceList',
   IP_SETUP_TYPE_LIST_GRID_CONTAINER = "ipTypeSetupListGridContainer",
   IP_SETUP_TYPE_LIST_GRID_GENERIC_NAME = "ipTypeSetupListGridGenericName",
   IP_SERIAL_GRID_CONTAINER = 'ipSerialGridContainer',
   IP_SERIAL_GRID_GENERIC_NAME = 'ipSerialGridGenericName',
   IP_INSPECT_LIST_PIVOT_CONTAINER = 'ipInspectListPivotContainer',
   IP_INSPECT_LIST_PIVOT_GENERIC_NAME = 'ipInspectListPivotGenericName',

    //TC grids
    TC_LIST_GRID_CONTAINER = 'tcGridContainer',
    TC_LIST_GRID_GENERIC_NAME = 'tclist',
    TC_LOWER_LEVEL_GRID_CONTAINER = 'tcLowerLevelGridContainer',
    TC_LOWER_LEVEL_GRID_GENERIC_NAME = 'tclowerlevel',
    TC_LOWER_AUDIT_GRID_CONTAINER = 'tcLowerAuditGridContainer',
    TC_LOWER_AUDIT_GRID_GENERIC_NAME = 'tcloweraudit',
    TC_UPPER_LEVEL_GRID_CONTAINER = 'tcUpperLevelGridContainer',
    TC_UPPER_LEVEL_GRID_GENERIC_NAME = 'tcUpperLevel',

   //SN
   SN_RANGE_GRID_CONTAINER = 'snRangeGridContainer',
   SN_RANGE_GENERIC_NAME = 'snRangeGenericName',
   VIEW_DPM_RESULTS_LIST_GRID_CONTAINER = 'viewDpmResultsListGridContainer',
   VIEW_DPM_RESULTS_LIST_GENERIC_NAME = 'viewDpmResultsListGenericName',
   VIEW_DPM_RESULTS_IP_RECORD_LIST_GRID_CONTAINER = 'viewDpmResultsIpRecordGridContainer',
   VIEW_DPM_RESULTS_IP_RECORD_LIST_GENERIC_NAME = 'viewDpmResultsIpRecordGenericName',
   SN_SETUP_LIST_GRID_CONTAINER = "snSetupListGridContainer",
   SN_SETUP_LIST_GRID_GENERIC_NAME = "snSetupListGridGenericName",
   SN_PROC_REPORT_TYPE_LIST_GRID_CONTAINER = "snProcReportTypeListGridContainer",
   SN_PROC_REPORT_TYPE_LIST_GENERIC_NAME = "snProcReportTypeListGenericName",
   INTERNAL_CUST_SN_REL_LIST_GRID_CONTAINER = "internalCustSnRelListGridContainer",
   INTERNAL_CUST_SN_REL_LIST_GENERIC_NAME = "internalCustSnRelListGenericName",
   INTERNAL_CUST_SN_REL_HISTORY_LIST_GRID_CONTAINER = "internalCustSnRelHistoryListGridContainer",
   INTERNAL_CUST_SN_REL_HISTORY_LIST_GENERIC_NAME = "internalCustSnRelHistoryListGenericName",
   TRACE_ELEMENT_STATUS_HISTORY_LIST_GRID_CONTAINER = "traceElementStatusHistoryListGridContainer",
   TRACE_ELEMENT_STATUS_HISTORY_LIST_GENERIC_NAME = "traceElementStatusHistoryListGenericName",
   TRACE_ELEMENT_TRANS_HISTORY_LIST_GRID_CONTAINER = "traceElementTransHistoryListGridContainer",
   TRACE_ELEMENT_TRANS_HISTORY_LIST_GENERIC_NAME = "traceElementTransHistoryListGenericName",
   SN_SERIAL_ASSIGNS_LIST_GRID_CONTAINER = "serialNumberAssignmentsListGridContainer",
   SN_SERIAL_ASSIGNS_LIST_GENERIC_NAME = "serialNumberAssignmentsListGenericName",
   SN_SERIAL_ASSIGNS_HIST_LIST_GRID_CONTAINER = "serialNumberAssignmentsHistListGridContainer",
   SN_SERIAL_ASSIGNS_HIST_LIST_GENERIC_NAME = "serialNumberAssignmentsHistListGenericName",

   GAGE_R_R_LIST_GRID_CONTAINER = "gageRRListGridContainer",
   GAGE_R_R_LIST_GENERIC_NAME = "gageRRListGenericName",

   // MRU
   MRUWORKORDER = "workorder",
   MRUPARTNUMBER = "partnumber",
   MRUCONTRACT = "contract",
   MRUPLANNER = "planner",
   MRUCUSTOMER = "customer",
   MRUPRODUCTGROUP = "prodgroup",
   MRUPRODSUBGROUP = "prodsubgroup",
   MRUWORKSUPERVISOR = "worksuper",
   MRUROUTECODE = "routecode",
   MRULASTOPERATION = "lastoperation",
   MRUNEXTOPERATION = "nextoperation",
   MRUFACTORYCODE = "factorycode",
   MRULOCATIONCODE = "locationcode",
   MRUOPERATOR = "operator",
   MRUNCNUMBER = "ncnumber",
   MRUWORKCENTER = "workcenter",
   MRUSERIALNUMBER = "serialnumber",

   /** Dashboard */
   DATAMANAGER_GRID_GENERIC_NAME = 'datamanagergrid',
   CHARTWIZARD_GRID_GENERIC_NAME = 'chartwizardgrid',
   DASHBOARD_CNT_GRID_CONTAINER = 'dashboardActionCountContainter',
   DASHBOARD_CNT_GRID_GENERIC_NAME = 'dashboardActionCount',
   DASHBOARD_TREND_GRID_CONTAINER = 'dashboardTrendContainter',
   DASHBOARD_TREND_GRID_GENERIC_NAME = 'dashboardTrend',
   DASHBOARD_APPROVAL_GROUP_ASSIGNED_GRID_CONTAINER = 'dashboardApprovalGroupAssignedGridContainer',
   DASHBOARD_APPROVAL_GROUP_ASSIGNED_GRID_GENERIC_NAME = 'dashboardApprovalGroupAssignedGridGenericName',
   DASHBOARD_SELECT_CONFIG_GRID_CONTAINER = 'dashboardSelectConfigContainter',
   DASHBOARD_SELECT_CONFIG_GRID_GENERIC_NAME = 'dashboardSelectConfig',
   DASHBOARD_TREND_DRILLDOWN_GRID_CONTAINER = 'dashboardTrendDrillDownContainter',
   DASHBOARD_TREND_DRILLDOWN_GRID_GENERIC_NAME = 'dashboardTrendDrillDown',

    //MasterData > Data Segment
 DATA_SEGMENT_LIST_GRID_CONTAINER = "dataSegmentListGridContainer",
 DATA_SEGMENT_LIST_GENERIC_NAME = "dataSegmentList",
 DATA_SEGMENT_HISTORY_GRID_CONTAINER = "dataSegmentAuditTrailGridContainer",
 DATA_SEGMENT_HISTORY_GENERIC_NAME = "dataSegmentAuditTrail",
 DATA_SEGMENT_CUSTOM_DATA_GRID_CONTAINER = "dataSegmentCustomDataGridContainer",
 DATA_SEGMENT_CUSTOM_DATA_GENERIC_NAME = "dataSegmentCustomDataGenericName",

  //Planning Approval Type

  PLANNING_APPROVAL_TYPE_GRID_CONTAINER = "planningApprovalTypeGridContainer",
  PLANNING_APPROVAL_TYPE_GRID_GENERIC_NAME = "planningApprovalTypeGridGenericName",
  APPROVAL_GROUP_RELATION_GRID_CONTAINER = "approvalGroupRelationGridContainer",
  APPROVAL_GROUP_RELATION_GRID_GENERIC_NAME = "approvalGroupRelationGridGenericName",

 //PROJECT_TO_PLAN_APPROVAL
 PROJECT_TO_PLAN_APPROVAL_GRID_CONTAINER = "projectToPlanApprovalGridContainer",
 PROJECT_TO_PLAN_APPROVAL_GRID_GENERIC_NAME = "projectToPlanApprovalGridGenericName",

  //Operation to Common Relation
  OPERATION_TO_COMMON_CRITERIA_GRID_CONTAINER = "operationToCommonCriteriaGridContainer",
  OPERATION_TO_COMMON_CRITERIA_GENERIC_NAME = "operationToCommonCriteria",

  //Part Group To Common Relation
  PART_GROUP_TO_COMMON_LIST_GRID_CONTAINER = "partGroupToCommonListGridContainer",
  PART_GROUP_TO_COMMON_LIST_GENERIC_NAME = "partGroupToCommonList",
  PART_GROUP_TO_COMMON_CRITERIA_GRID_CONTAINER = "partGroupToCommonCriteriaGridContainer",
  PART_GROUP_TO_COMMON_CRITERIA_GENERIC_NAME = "partGroupToCommonCriteria",

   //Process to Common Relation
 PROCESS_TO_COMMON_LIST_GRID_CONTAINER = "processToCommonListGridContainer",
 PROCESS_TO_COMMON_LIST_GENERIC_NAME = "processToCommonList",

 // nonconformance
 NONCONFORMANCE_ACTION_HISTORY_GRID_CONTAINER = "ncActionHistoryGridContainer",
 NONCONFORMANCE_ACTION_HISTORY_GENERIC_NAME = "ncActionHistoryGenericName",

 // title occupation
 TITLE_OCCUPATION_AUDIT_TRAIL_CONTAINER = "specificInstructionAuditTrailContainer",
 TITLE_OCCUPATION_AUDIT_TRAIL_GENERIC_NAME = "specificInstructionDetails",

 //Security Group List
 SECURITY_GROUP_LIST_GRID_CONTAINER = "securityGroupListGridContainer",
 SECURITY_GROUP_LIST_GENERIC_NAME = "securityGroupList",

 //Menu Item Access List
 MENU_ITEM_ACCESS_GRID_CONTAINER = "menuItemAccessListGridContainer",
 MENU_ITEM_ACCESS_GENERIC_NAME = "menuItemAccessList",

 // AM Common Criteria
 AM_COMMON_CRITERIA_LIST_GRID_CONTAINER = "amCommonCriteriaListGridContainer",
 AM_COMMON_CRITERIA_LIST_GENERIC_NAME = "amCommonCriteriaList",
 AM_COMMON_CRITERIA_HISTORY_LIST_GRID_CONTAINER = "amCommonCriteriaHistoryListGridContainer",
 AM_COMMON_CRITERIA_HISTORY_LIST_GENERIC_NAME = "amCommonCriteriaHistoryList",

 //NC Type
 NC_TYPE_LIST_GRID_CONTAINER = "ncTypeListGridContainer",
 NC_TYPE_LIST_GRID_GENERIC_NAME = "ncTypeList",
 NC_TYPE_HISTORY_LIST_GRID_CONTAINER = "ncTypeHistoryListGridContainer",
 NC_TYPE_HISTORY_LIST_GRID_GENERIC_NAME = "ncTypeHistoryListGeneraicName",
 APPROVAL_GROUP_NC_TYPE_LIST_GRID_CONTAINER = "approvalGroupNcTypeListGridContainer",
 APPROVAL_GROUP_NC_TYPE_LIST_GRID_GENERIC_NAME = "approvalGroupNcTypeListGeneraicName",
 PROCESS_REPORT_NC_TYPE_LIST_GRID_CONTAINER = "processReportNcTypeListGridContainer",
 PROCESS_REPORT_NC_TYPE_LIST_GRID_GENERIC_NAME = "processReportNcTypeListGeneraicName",
 TASK_PLAN_TEMPLATE_NC_TYPE_LIST_GRID_CONTAINER = "taskPlanTemplateNcTypeListGridContainer",
 TASK_PLAN_TEMPLATE_NC_TYPE_LIST_GRID_GENERIC_NAME = "taskPlanTemplateNcTypeListGridGenericName",
 CAUSE_CODE_NC_TYPE_LIST_GRID_CONTAINER = "ncTypeCauseCodeRelationListGridContainer",
 CAUSE_CODE_NC_TYPE_LIST_GRID_GENERIC_NAME = "ncTypeCauseCodeRelationListGeneraicName",
 DEFECT_CODE_NC_TYPE_LIST_GRID_CONTAINER = "ncTypeDefectCodeRelationListGridContainer",
 DEFECT_CODE_NC_TYPE_LIST_GRID_GENERIC_NAME = "ncTypeDefectCodeRelationListGeneraicName",
 DISP_CODE_NC_TYPE_LIST_GRID_CONTAINER = "ncTypeDispCodeRelationListGridContainer",
 DISP_CODE_NC_TYPE_LIST_GRID_GENERIC_NAME = "ncTypeDispCodeRelationListGeneraicName",
 TASK_PLAN_TEMPLATE_UPPER_GRID_CONTAINER = "taskPlanTemplateUpperGridContainer",
 TASK_PLAN_TEMPLATE_LOWER_GRID_CONTAINER = "taskPlanTemplateLowerGridContainer",
 NC_TRACEABLE_HISTORY_GRID_CONTAINER = "ncTraceableHistoryGridContainer",
 NC_TRACEABLE_HISTORY_GRID_GENERIC_NAME = "ncTraceableHistoryGenericName",
 CA_TYPE_NC_TYPE_LIST_GRID_CONTAINER = "ncTypeSetupCaTypeRelationGridContainer",
 CA_TYPE_NC_TYPE_LIST_GRID_GENERIC_NAME = "ncTypeSetupCaTypeRelationGenericName",

 // NC Pivot Grid
 NC_LIST_PIVOT_CONTAINER = 'ncListPivotContainer',
 NC_LIST_PIVOT_GENERIC_NAME = 'ncListPivotGenericName',

  //Item Master
  ITEM_MASTER_CONTROL__AUDIT_LIST_GENERIC_NAME = "itemMasterControlAuditListGenericName",

  /** DM VIEWER GRID CONFIG */
  DV_RELDOC_LIST_GRID_CONTAINER = "dvRelDocListGridContainer",
  DV_RELDOC_LIST_GENERIC_NAME = "dvRelDocListGenericName",

  // Code Maintenance

  SUBSCRIPTION_IDENTIFIER_LIST_GRID_CONTAINER = "CodeMaintenanceSubscriptionIdentifierGridContainer",
  SUBSCRIPTION_IDENTIFIER_LIST_GENERIC_NAME = "CodeMaintenanceSubscriptionIdentifier",
  RECORD_LOCK_LIST_GRID_CONTAINER = "recordLockListGridData",
  RECORD_LOCK_LIST_GRID_GENERIC_NAME = "recordLockListGridGenericName",
  WAREHOUSE_LIST_GENERIC_NAME = "masterDataWarehouseListGenericName",
  WAREHOUSE_PART_NUMBER_LIST_GRID_CONTAINER = "wareHousePartNumberRelationGridContainer",
  WAREHOUSE_PART_NUMBER_LIST_GENERIC_NAME = "wareHousePartNumberRelationGenericName",
  FACTORY_CODE_LIST_GRID_CONTAINER = "factoryCodeListGridContainer",
  FACTORY_CODE_LIST_GENERIC_NAME = "factoryCodeListGenericName",
  FACTORY_TO_DEFECT_REL_LIST_GRID_CONTAINER = "factoryToDefectRelListGridContainer",
  FACTORY_TO_DEFECT_REL_LIST_GRID_GENERIC_NAME = "factoryToDefectRelListGridGenericName",
  FACTORY_TO_OPERATION_REL_LIST_GRID_CONTAINER = "factoryToOperationRelListGridContainer",
  FACTORY_TO_OPERATION_REL_LIST_GRID_GENERIC_NAME = "factoryToOperationRelListGridGenericName",
  COMMODITY_CODE_LIST_GENERIC_NAME = "commodityCodeListGenericName",
  PART_GROUP_LIST_GENERIC_NAME = "partGroupListGenericName",
  PART_GROUP_CLAUSE_CODE_RELATION_LIST_GRID_CONTAINER = "partGroupClauseCodeRelationListGridContainer",
  PART_GROUP_CLAUSE_CODE_RELATION_LIST_GENERIC_NAME = "partGroupClauseCodeRelationListGenericName",
  LOCATION_CODE_BIN_LOCATION_GENERIC_NAME = "locationCodeBinLocationGenericName",
  MOTD_LIST_GRID_CONTAINER = "motdListGridContainer",
  MOTD_LIST_GRID_GENERIC_NAME = "motdListGridGenericName",
  TM_SCHEDULING_LIST_GENERIC_NAME = "tmSchedulingListGenericName",

 WORK_CENTER_LIST_GRID_CONTAINER = "workCenteredGridContainer",
 WORK_CENTER_LIST_GENERIC_NAME = "workCenterdGenericName",
 CUSTOMER_MASTER_LIST_GENERIC_NAME = "customerMasterListGenericName",
 CUSTOMER_MASTER_LIST_GRID_CONTAINER = "customerMasterListConteiner",

  // Export License
  COUNTRY_CODE_EXPORT_REL_LIST_GRID_CONTAINER = "countryCodeExportRelListGridContainer",
  COUNTRY_CODE_EXPORT_REL_LIST_GRID_GENERIC_NAME = "countryCodeExportRelListGridGenericName",
  LOGIN_ID_EXPORT_REL_LIST_GRID_CONTAINER = "loginIdExportRelListGridContainer",
  LOGIN_ID_EXPORT_REL_LIST_GRID_GENERIC_NAME = "loginIdExportRelListGridGenericName",
  PN_EXPORT_REL_LIST_GRID_CONTAINER = "pnExportRelListGridContainer",
  PN_EXPORT_REL_LIST_GRID_GENERIC_NAME = "pnExportRelListGridGenericName",
  LOWER_PN_EXPORT_REL_LIST_GRID_CONTAINER = "lowerPnExportRelListGridContainer",
  LOWER_PN_EXPORT_REL_LIST_GRID_GENERIC_NAME = "lowerPnExportRelListGridGenericName",
  EXPORT_LICENSE_LIST_GRID_GENERIC_NAME = 'exportLicenseListGridGenericName',

   //Ca Type List
   CA_TYPE_LIST_GRID_CONTAINER = "caTypeListGridContainer",
   CA_TYPE_LIST_GRID_GENERIC_NAME = "caTypeListGridGenericName",

   //CA Type Approval Group Relation
   CA_TYPE_REL_APPROVAL_GROUP_LIST_GRID_CONTAINER = "caTypeRelApprovalGroupGridContainer",
   CA_TYPE_REL_APPROVAL_GROUP_LIST_GRID_GENERIC_NAME = "caTypeRelApprovalGroupGridGenericName",

   //CA Type Category Code Relation
   CA_TYPE_REL_CATEGORY_CODE_LIST_GRID_CONTAINER = "caTypeRelCategoryCodeGridContainer",
   CA_TYPE_REL_CATEGORY_CODE_LIST_GRID_GENERIC_NAME = "caTypeRelCategoryCodeGridGenericName",

   // CA Type Cause Code Relation
   CA_TYPE_REL_CAUSE_CODE_LIST_GRID_CONTAINER = "caTypeRelCauseCodeGridContainer",
   CA_TYPE_REL_CAUSE_CODE_LIST_GRID_GENERIC_NAME = "caTypeRelCauseCodeGridGenericName",

   CA_TYPE_REL_STANDARD_TEXT_LIST_GRID_CONTAINER = "caTypeRelStandardTextGridContainer",
   CA_TYPE_REL_STANDARD_TEXT_LIST_GRID_GENERIC_NAME = "caTypeRelStandardTextGridGenericName",

  //Am Type List
  AM_TYPE_LIST_GRID_CONTAINER = "amTypeListGridContainer",
  AM_TYPE_LIST_GRID_GENERIC_NAME = "amTypeListGridGenericName",
  AM_TYPE_HISTORY_GRID_CONTAINER = "amTypeHistoryGridContainer",
  AM_TYPE_HISTORY_GRID_GENERIC_NAME = "amTypeHistoryGridGenericName",

  //Am Type CA Type Rel
  AM_TYPE_CA_TYPE_REL_GRID_CONTAINER = "amTypeCATypeRelGridContainer",
  AM_TYPE_CA_TYPE_REL_GRID_GENERIC_NAME = "amTypeCATypeRelGridGenericName",

  // Receiving Inspection
  RECEIVING_INSPECTION_LIST_GRID_CONTAINER = "receivingInspectionGridContainer",
  RECEIVING_INSPECTION_LIST_GENERIC_NAME = "receivingInspectionGridGenericName",
  RECEIVING_INSPECTION_LIST_ASSIGN_CONTAINER = "receivingInspectionAssignContainer",
  RECEIVING_INSPECTION_CRITERIA_LIST_GRID_CONTAINER = "receivingInspectionCriteriaGridContainer",
  RECEIVING_INSPECTION_CRITERIA_LIST_GENERIC_NAME = "receivingInspectionCriteriaGridGenericName",
  RI_NON_TRACEABLE_RESULT_LIST_GRID_CONTAINER = "RINonTraceableResultListGridContainer",
  RI_NON_TRACEABLE_RESULT_LIST_GENERIC_NAME = "RINonTraceableResultListGridGenericName",
  RI_ADD_REMOVE_SERIAL_NUMBER_GRID_CONTAINER = "RIAddRemoveSerialNumberGridContainer",
  RECEIVING_INSPECTION_CRITERIA_RECORD_TOOL_GRID_CONTAINER = "receivingInspectionCriteriaRecordToolGridContainer",
  RECEIVING_INSPECTION_CRITERIA_FAI_GRID_CONTAINER = "receivingInspectionCriteriaFaiDetailsGridContainer",
  RI_HISTORY_LIST_GRID_CONTAINER = "RIHistoryListGridContainer",
  RI_PURCHASING_DETAILS_GRID_CONTAINER = "RiPurchasingDetailsListGridContainer",
  RI_NC_HISTORY_LIST_GRID_CONTAINER = "RiNcHistoryListGridContainer",
  RI_MODIFY_KEY_DATA_GRID_CONTAINER = "RiModifyKeyDataListGridContainer",
  RI_PRINT_SERIAL_LABEL_GRID_CONTAINER = 'riPrintSerialLabelGridContainer',
  RI_PRINT_SERIAL_LABEL_GRID_GENERIC_NAME = 'riPrintSerialLabelGridGenericName',
  RI_INSPECT_LIST_PIVOT_CONTAINER = 'riInspectListPivotContainer',
  RI_INSPECT_LIST_PIVOT_GENERIC_NAME = 'riInspectListPivotGenericName',

  // RI Maintenance
  RI_MAINTENANCE_LIST_GRID_CONTAINER = "riMaintenanceGridContainer",
  RI_MAINTENANCE_LIST_GENERIC_NAME = "riMaintenanceGridGenericName",

  // RI Paramaters
  RI_PARAMS_REVISION_HISTORY_GRID_CONTAINER = "RIParamasRevisionHistoryGridContainer",
  RI_PARAMS_REVISION_HISTORY_GENERIC_NAME = "RIParamasRevisionHistoryGridGenericName",

  // Corrective Action
  CORRECTIVE_ACTION_ACTION_HISTORY_GRID_CONTAINER = "caActionHistoryGridContainer",
  CORRECTIVE_ACTION_ACTION_HISTORY_GENERIC_NAME = "caActionHistoryGenericName",

  // RI Priority by Inspection
  RI_PRIORITY_BY_INSPECTION_LIST_GRID_CONTAINER = "riPriorityByInspectionGridContainer",
  RI_PRIORITY_BY_INSPECTION_LIST_GENERIC_NAME = "riPriorityByInspectionGenericName",

  // asset action
  ASSET_STATUS_LIST_GENERIC_NAME = "assetStatusListGenericName",
  ASSET_STATUS_LIST_GRID_CONTAINER = "assetStatusGridContainer",

  // asset repair action
  SAMPLE_ADJUST_GENERIC_NAME = "sampleAdjustListGenericName",
  SAMPLE_ADJUST_LIST_GRID_CONTAINER = "sampleAdjustGridContainer",

  // asset limitation action
  ASSET_LIMITATION_LIST_GENERIC_NAME = "assetLimitationListGenericName",
  ASSET_LIMITATION_LIST_GRID_CONTAINER = "assetLimitationGridContainer",

  //RI Code Maint RI Clause
  RI_CLAUSE_LIST_GRID_CONTAINER = "riClauseGridContainer",
  RI_CLAUSE_LIST_GRID_GENERIC_NAME = "riClauseListGridGenericName",

  // federal Supply Classification action
  FEDERAL_SUPPLY_CLASSIFICATION_LIST_GENERIC_NAME = "federalSupplyClassificationListGenericName",
  FEDERAL_SUPPY_CLASSIFICATION_LIST_GRID_CONTAINER = "federalSupplyClassificationGridContainer",

  // interval type action
  INTERVAL_TYPE_LIST_GENERIC_NAME = "intervalTypeListGenericName",
  INTERVAL_TYPE_LIST_GRID_CONTAINER = "intervalTypeGridContainer",

  // DM TYPE

  DM_TYPE_HISTORY_LIST_GRID_CONTAINER = "dmTypeHistoryListGridContainer",
  DM_TYPE_HISTORY_LIST_GRID_GENERIC_NAME = "dmTypeHistoryListGeneraicName",
  TASK_CODE_GRID_CONTAINER = 'taskCodeGridContainer',
  TASK_CODE_GRID_GENERIC_NAME = 'taskCodeGridGenericName',

  // DM DOC LIST
  DM_DOC_LIST_GRID_CONTAINER = "dmListGridContainer",
  DM_DOC_LIST_GRID_GENERIC_NAME = "dmDocList",

  // repair action
  REPAIR_LIST_GENERIC_NAME = "repairListGenericName",
  REPAIR_LIST_GRID_CONTAINER = "repairGridContainer",

  // stock Room action
  STOCK_ROOM_LIST_GENERIC_NAME = "stockRoomListGenericName",
  STOCK_ROOM_LIST_GRID_CONTAINER = "stockRoomGridContainer",

  // stock Room Location action
  STOCK_ROOM_LOCATION_LIST_GENERIC_NAME = "stockRoomLocationListGenericName",
  STOCK_ROOM_LOCATION_LIST_GRID_CONTAINER = "stockRoomLocationGridContainer",

  // DM KEYWORD

  KEYWORD_LIST_GENERIC_NAME = "keywordListGridGenericName",
  KEYWORD_LIST_GRID_CONTAINER = "keywordListGridContainer",

  // Manufacturer Code maintenance
  MANUFACTURER_LIST_GRID_CONTAINER = "manufacturerCodeMaintenanceGridContainer",
  MANUFACTURER_LIST_GENERIC_NAME = "manufacturerCodeMaintenanceGridGenericName",

  //CRITERIA STATUS
  CRITERIA_STATUS_GRID_CONTAINER = 'riCriteriaStatusGridContainer',
  CRITERIA_STATUS_GRID_GENERIC_NAME = 'riCriteriaStatusGridGenericName',
  CRITERIA_STATUS_AUDIT_TRAIL_GRID_CONTAINER = 'criteriaStatusAuditTrailGridContainer',
  CRITERIA_STATUS_AUDIT_TRAIL_GRID_GENERIC_NAME = 'criteriaStatusAuditTrailGridGenericName',

  // Inspection Level Codemaintenance
  INSPECTION_LEVEL_LIST_GRID_CONTAINER = 'inspectionLevelCodeMaintenanceGridContainer',
  INSPECTION_LEVEL_LIST_GENERIC_NAME = 'inspectionLevelCodeMaintenanceGridGenericName',

  // Sample Method Codemaintenance
  SAMPLE_METHOD_LIST_GRID_CONTAINER = 'sampleMethodCodeMaintenanceGridContainer',
  SAMPLE_METHOD_LIST_GENERIC_NAME = 'sampleMethodCodeMaintenanceGridGenericName',

  // RI Maintenance
  RI_MAINTENANCE_CLAUSE_CODE_LIST_GRID_CONTAINER = "riMaintenanceClauseCodeListGridContainer",
  RI_MAINTENANCE_CLAUSE_CODE_LIST_GENERIC_NAME = "riMaintenanceClauseCodeListGenericName",
  RI_MAINTENANCE_TRACEABLE_CODE_LIST_GRID_CONTAINER = "riMaintenanceTraceableCodeListGridContainer",
  RI_MAINTENANCE_TRACEABLE_CODE_LIST_GENERIC_NAME = "riMaintenanceTraceableCodeListGenericName",
  RI_MAINTENANCE_DATE_DETAIL_LIST_GRID_CONTAINER = "riMaintenanceDateDetailListGridContainer",
  RI_MAINTENANCE_DATE_DETAIL_LIST_GENERIC_NAME = "riMaintenanceDateDetailListGenericName",

  // Environment
  ENVIRONMENT_LIST_GRID_CONTAINER = 'environmentCodeMaintenanceListGridContainer',
  ENVIRONMENT_LIST_GENERIC_NAME = 'environmentCodeMaintenanceListGridGenericName',

  //Customer Type
  CUSTOMER_TYPE_GRID_CONTAINER = 'customerTypeGridContainer',
  CUSTOMER_TYPE_GRID_GENERIC_NAME = 'customerTypeGridGenericName',

  // Event Location
  EVENT_LOCATION_LIST_GRID_CONTAINER = 'eventLocationCodeMaintenanceListGridContainer',
  EVENT_LOCATION_LIST_GENERIC_NAME = 'eventLocationCodeMaintenanceListGridGenericName',

  // Manufacturer Site
  MANUFACTURER_SITE_LIST_GRID_CONTAINER = 'manufacturerSiteCodeMaintenanceListGridContainer',
  MANUFACTURER_SITE_LIST_GENERIC_NAME = 'manufacturerSiteCodeMaintenanceListGridGenericName',

  // Ch Void Complaint
  CH_VOID_COMPLAINT_LIST_GRID_CONTAINER = 'chVoidComplaintListGridContainer',
  CH_VOID_COMPLAINT_LIST_GENERIC_NAME = 'chVoidComplaintListGridGenericName',

  // TM Course Template
  TM_COURSE_TEMPLATE_LIST_GRID_CONTAINER = 'tmCourseTemplateListGridContainer',
  TM_COURSE_TEMPLATE_LIST_GENERIC_NAME = 'tmCourseTemplateListGenericName',

  MD_DEFECT_CODE_TO_DEFECT_RELATION_GRID_CONTAINER = 'mdDefectCodeToDefectRelationGridListContainer',
  MD_FACTORY_CODE_TO_DEFECT_RELATION_GRID_CONTAINER = 'mdFactoryCodeToDefectRelationGridListContainer',
  MD_PROJECT_CODE_TO_PROGRAM_RELATION_GRID_CONTAINER = 'mdProjectCodeToProgramRelationGridListContainer',
  MD_CONTRACT_CODE_TO_LOCATION_RELATION_GRID_CONTAINER = 'mdContractCodeToLocationRelationGridListContainer',

  CA_TASK_PLAN_TEMPLATE_LIST_GRID_CONTAINER = "caTaskPlanTemplateListGridContainer",
  CA_TASK_PLAN_TEMPLATE_LIST_GENERIC_NAME = "caTaskPlanTemplateListGenericName",
  CA_TASK_PLAN_TEMPLATE_RESULT_LIST_GRID_CONTAINER = "caTaskPlanTemplateResultListGridContainer",
  CA_TASK_PLAN_TEMPLATE_RESULT_LIST_GENERIC_NAME = "caTaskPlanTemplateResultListGenericName",
  MD_CONTRACT_CODE_TO_PROGRAM_RELATION_GRID_CONTAINER = 'mdContractCodeToProgramRelationGridListContainer',

  DM_ESCALATION_LIST_GRID_CONTAINER = "dmEscalationListGridContainer",
  DM_ESCALATION_LIST_GENERIC_NAME = "dmEscalationListGenericName",

  CA_LINKED_DOCUMENT_GRID_CONTAINER = "caLinkedDocumentGridContainer",
  CA_LINKED_DOCUMENT_GRID_GENERIC_NAME = "caLinkedDocumentGridGenericName",

  // DM Category
  FROM_MODE_NEW = "FROM_MODE_NEW",
  FROM_MODE_EDIT = "FROM_MODE_EDIT",

  DM_VOID_DOCUMENT_LIST_GRID_CONTAINER = "dmVoidDocumentListGridContainer",
  DM_VOID_DOCUMENT_LIST_GRID_GENERIC_NAME = "dmVoidDocumentListGenericName",

  // DM Action History
  DM_ACTION_HISTORY_GRID_CONTAINER = "ncActionHistoryGridContainer",
  DM_ACTION_HISTORY_GENERIC_NAME = "ncActionHistoryGenericName",

  // AC Mass Doc Reassignment
  MASS_DOC_REASSIGNMENT_LIST_GRID_CONTAINER = "massDocReassignmentListGridContainer",
  MASS_DOC_REASSIGNMENT_LIST_GENERIC_NAME = "massDocReassignmentListGenericName",

  MASS_UPDATE_ROUTE_WORK_INSTRUCTION_GRID_CONTAINER = "massUpdateRouteWorkInstructionGridContainer",
  MASS_UPDATE_ROUTE_OPERATION_STEPS_WORK_INSTRUCTION_GRID_CONTAINER = "massUpdateRouteOperationStepsWorkInstructionGridContainer",
  MASS_UPDATE_ROUTE_OPERATION_STEPS_WORK_INSTRUCTION_GENERIC_NAME = "massUpdateRouteOperationStepsWorkInstructionGridGenericName",
  MASS_UPDATE_ROUTE_WORK_INSTRUCTION_GRID_GENERIC_NAME = "massUpdateRouteWorkInstructionGridGenericName",

    //Inventory Master
    INVENTORY_MASTER_LIST_GRID_CONTAINER = 'inventoryMasterListGridContainer',
    INVENTORY_MASTER_LIST_GRID_GENERIC_NAME = 'inventoryMasterListGenericName',
    INVENTORY_MASTER_MASS_LIST_GRID_CONTAINER = "inventoryMasterMassListGridContainer",
    INVENTORY_MASTER_MASS_LIST_GRID_GENERIC_NAME = "inventoryMasterMassListGenericName",
    COPY_RECORD_GENERATOR_GRID_CONTAINER = "copyRecordGeneratorGridContainer",

    //TCM Transaction OUT
    TCM_TRANSACTION_OUT_GRID_CONTAINER = 'tcmTransactionOutGridContainer',
    TCM_TRANSACTION_OUT_GRID_GENERIC_NAME = 'tcmTransactionOutGenericName',
    //TCM Transaction IN
    TCM_TRANSACTION_IN_GRID_CONTAINER = 'tcmTransactionInGridContainer',
    TCM_TRANSACTION_IN_GRID_GENERIC_NAME = 'tcmTransactionInGenericName',

    // Work Order Relation
    WORK_ORDER_RELATION_GRID_CONTAINER = "tcmWorkOrderGridContainer",
    WORK_ORDER_RELATION_GRID_GENERIC_NAME = "tcmWorkOrderGridListGenericName",

    //View Transactions
    VIEW_TRANSACTIONS_GRID_LIST_CONTAINER = "viewTransactionsGridListContainer",
    VIEW_TRANSACTIONS_GRID_LIST_GENERIC_NAME = "viewTransactionsGridListGenericName",

    //View Allocations
    VIEW_ALLOCATIONS_GRID_LIST_CONTAINER = "viewAllocationssGridListContainer",
    VIEW_ALLOCATIONS_GRID_LIST_GENERIC_NAME = "viewAllocationsGridListGenericName",
    VIEW_ALLOCATIONS_MASS_GRID_LIST_CONTAINER = "viewAllocationssMassGridListContainer",
    VIEW_ALLOCATIONS_MASS_GRID_LIST_GENERIC_NAME = "viewAllocationsrMassListGenericName",

    //RI InventoryList
    RI_INVENTORY_LIST_GRID_CONTAINER = "riInventoryListGridContainer",
    INVALID_INVENTORY_LIST_GRID_CONTAINER = "invalidInventoryListGridContainer",
    // FRACAS Identifier
    FRACAS_LIST_GRID_CONTAINER = "fracasListGridContainer",
    FRACAS_LIST_GRID_GENERIC_NAME = "fracasListGridGenericName",

    // RI Criteria constants
    FAILED_CRITERIA_LIST_GRID_CONTAINER = "failedCriteriaListGridContainer",
    FAILED_CRITERIA_GENERIC_NAME = "failedCriteriaGenericName",

    // RI Identification Delivery Date Detail
    RI_IDENT_DELIVERY_DATE_DETAIL_GRID_CONTAINER = "RIIdentDeliveryDateDetailGridContainer",

       // PO Audit constants
       PO_AUDIT_GRID_CONTAINER = "poAuditGridContainer",
       PO_AUDIT_GENERIC_NAME = "poAuditGenericName",

       // RI SKip Lot constants
       RI_SKIP_LOT_GENERAL_LIST_GRID_CONTAINER = "riSkipLotGeneralListGridContainer",
       RI_SKIP_LOT_GENERAL_LIST_GRID_GENERIC_NAME = "riSkipLotGeneralListGridGenericName",

       // Machine code find form constants
       FIND_MACHINE_LIST_GRID_CONTAINER = 'findMachineListGridContainer',
       FIND_MACHINE_LIST_GENERIC_NAME = 'findMachineListGridContainer',

       // Criteria classification code find form constants
       FIND_CRITERIA_CLASS_LIST_GRID_CONTAINER = 'findCriteriaClassListGridContainer',
       FIND_CRITERIA_CLASS_LIST_GENERIC_NAME = 'findCriteriaClassListGenericName',

       SELECT_CLOSURE_NCLETTER_CONTAINER = 'selectClosureNcLetterContainer',
       NCLETTER_LIST_CONTAINER = 'ncLetterListGridContainer',
       NCLETTER_LIST_GENERIC_NAME = 'ncLetterListGenericName',
       // Repair Order constants
       REPAIR_ORDER_LIST_GRID_CONTAINER = 'repairOrderListGridContainer',
       REPAIR_ORDER_LIST_GENERIC_NAME = 'repairOrderListGenericName',

       // Lower Level BOM constants
       LL_BOM_LIST_GRID_CONTAINER = 'llBomListGridContainer',
       LL_BOM_LIST_GENERIC_NAME = 'llBomListGenericName',
       LL_BOM_DISP_LIST_GRID_CONTAINER = 'llBomDispListGridContainer',
       LL_BOM_DISP_LIST_GENERIC_NAME = 'llBomDispListGenericName',
       FAILED_RI_COMPLETE_INVENTORY_GRID_CONTAINER = 'failedRiCompleteInventoryGridContainer',

       // Popup 75
       POP_UP_75_SERIAL_NUM_CONTAINER = "popUp75SerialNumContainer",
       POP_UP_75_PN_CONTAINER = "popUp75PnContainer",

       POP_UP_75_PN_GENERIC_NAME = "popUp75PnGenericName",

       // Puchasing details for NC
       PURCHASING_DETAILS_FOR_NC_GENERIC_NAME = "purchasingDetailGenericName",
       PURCHASING_DETAILS_FOR_NC_CONTAINER = "purchasingDetailGridContainer",
       PURCHASING_DETAILS_FOR_NC_GENERIC_NAME_2 = "purchasingDetailGenericName2",
       PURCHASING_DETAILS_FOR_NC_CONTAINER_2 = "purchasingDetailGridContainer2",

       // TCM Filtered Work Order Grid Container
       TCM_FILTERED_WORK_ORDER_BOM_GRID_CONTAINER = "tcmFilteredWordOrderBomGridContainer",
       AVAILABLE_MATERIAL_GRID_CONTAINER = "availableMaterialGridContainer",

       // CA Type Relation Report Type
       CA_TYPE_REL_REPORT_TYPE_LIST_GENERIC_NAME = "caTypeRelReportTypeListGenericName",

       // CA Type Relation Report Type
       CA_TYPE_REL_TASK_PLAN_TEMPLATE_GENERIC_NAME = "caTypeRelTaskPlanTemplateGenericName",
       //CA Type Relation Corrective Action Grid
       CA_TYPE_REL_CORRECTIVE_ACTION_GENERIC_NAME = "caTypeRelCorrectiveActionGenericName",

       //CA Type Relation Defect Location Grid
       CA_TYPE_REL_DEFECT_LOC_GENERIC_NAME = "caTypeRelDefectLocationGenericName",

       //CA Type Relation Factory Code Grid
       CA_TYPE_REL_FACTORY_CODE_GENERIC_NAME =  "caTypeRelFactoryCodeGenericName",

       //CA Type Relation Process Code Grid
       CA_TYPE_REL_PROC_CODE_GENERIC_NAME =  "caTypeRelProcessCodeGenericName",

       // CA Pivot Grid
       CA_LIST_PIVOT_CONTAINER = 'caListPivotContainer',
       CA_LIST_PIVOT_GENERIC_NAME = 'caListPivotGenericName',

       //Export License Audit Grids
       AUDIT_LOGIN_ID_REL_GRID_GENERIC_NAME = "auditLoginIdRelationGridGenericName",
       AUDIT_COUNTRY_CODE_REL_GRID_GENERIC_NAME = "auditCountryCodeRelationGridGenericName",
       AUDIT_UPPER_LEVEL_PART_GRID_GENERIC_NAME = "auditUpperLevelPartNumberGridGenericName",
       AUDIT_LOWER_LEVEL_PART_GRID_GENERIC_NAME = "auditLowerLevelPartNumberGridGenericName",

       SELECT_COPY_STEPS_FOR_WO_COPY_GRID_CONTAINER = "selectCopyStepsForWoCopyGridContainer",
       SELECT_COPY_STEPS_FOR_WO_COPY_GRID_GENERIC_NAME = "selectCopyStepsForWoCopyGridGenericName",

       //Receiving Inspection Select Completed Source Inspection
       RI_SELECT_SI_LIST_GRID_CONTAINER = "riSelectSIListGridContainer",
       RI_SELECT_SI_LIST_GENERIC_NAME = "riSelectSIListGenericName",

       NC_TASK_PLAN_TEMPLATE_RESULT_LIST_CONTAINER = 'ncTaskPlanTemplateResultListContainer',
       NC_TASK_PLAN_TEMPLATE_RESULT_LIST_GENERIC_NAME = 'ncTaskPlanTemplateResultListGenericName',

       SERIAL_NUM_ASSIGNMENTS_TRANSACTIONS_LIST_GRID_CONTAINER = 'serialNumAssignmentsTransactionsListGridContainer',
       SERIAL_NUM_ASSIGNMENTS_TRANSACTIONS_LIST_GENERIC_NAME = 'serialNumAssignmentsTransactionsListGenericName',

       ASSET_TYPE_STOCK_ROOM_LIST_GRID_CONTAINER = 'assetTypeStockRoomListGridContainer',
       ASSET_TYPE_STOCK_ROOM_LIST_GENERIC_NAME = 'assetTypeStockRoomListGenericName',

       IP_MASTER_SAMPLING_HISTORY_LIST_GRID_CONTAINER = "ipSamplingHistoryListContainer",
       IP_MASTER_SAMPLING_HISTORY_LIST_GENERIC_NAME = "ipSamplingHistoryListGenericName",

       // Specific Calibration Copy Wizard Grids
       END_USE_PART_MODEL_LIST_GENERIC_NAME = "CodemaintenanceEndUsePartModel",

       TM_SKILL_CLASSIFICATION_LIST_GRID_CONTAINER = "tmSkillClassificationListGridContainer",
       TM_SKILL_CLASSIFICATION_LIST_GRID_GENERIC_NAME = "tmSkillClassificationListGridGenericName",
       TM_SURVEY_FOLLOW_UP_FREQ_LIST_GRID_CONTAINER = "tmSurveyFollowUpFreqListGridContainer",
       TM_SURVEY_FOLLOW_UP_FREQ_LIST_GRID_GENERIC_NAME = "tmSurveyFollowFreqListGridGenericName",
       TM_TRAINING_METHOD_LIST_GRID_CONTAINER = "tmTrainingMethodListGridContainer",
       TM_TRAINING_METHOD_LIST_GRID_GENERIC_NAME = "tmTrainingMethodListGridGenericName",
       TM_ROOM_SETUP_LIST_GRID_CONTAINER = "tmRoomSetupListGridContainer",
       TM_ROOM_SETUP_LIST_GRID_GENERIC_NAME = "tmRoomSetupListGridGenericName",

       // APQ Type List
       APQ_TYPE_LIST_GRID_CONTAINER = "apqTypeListGridContainer",
       APQ_TYPE_LIST_GRID_GENERIC_NAME = "apqTypeListGridGenericName",

       // APQ Type Approval Group Relation
       APQ_TYPE_REL_APPROVAL_GROUP_LIST_GRID_CONTAINER = "apqTypeRelApprovalGroupGridContainer",
       APQ_TYPE_REL_APPROVAL_GROUP_LIST_GRID_GENERIC_NAME = "apqTypeRelApprovalGroupGridGenericName",

       // APQ Type Process Report Relation
       APQ_TYPE_REL_PROCESS_REPORT_LIST_GRID_CONTAINER = "apqTypeRelProcessReportGridContainer",
       APQ_TYPE_REL_PROCESS_REPORT_LIST_GENERIC_NAME = "apqTypeRelProcessReportGridGenericName",

       // APQ Type Task Plan Template Relation
       APQ_TYPE_REL_TASK_PLAN_TEMPLATE_GRID_CONTAINER = "apqTypeRelTaskPlanTemplateGridContainer",
       APQ_TYPE_REL_TASK_PLAN_TEMPLATE_GENERIC_NAME = "apqTypeRelTaskPlanTemplateGridGenericName",

       //APQ Process List
       ADV_PRODUCT_QUALITY_LIST_GRID_CONTAINER = "advProductQualityGridContainer",
       ADV_PRODUCT_QUALITY_LIST_GRID_GENERIC_NAME = "advProductQualityGridGenericName",

       //APQ Process Report Type
       APQ_PROCESS_REPORT_TYPE_LIST_GRID_CONTAINER = "apqProcessReportTypeListGridContainer",
       APQ_PROCESS_REPORT_TYPE_LIST_GRID_GENERIC_NAME = "apqProcessReportTypeListGridGenericName",

       //APQ Escalation Grid
       APQ_ESCALATION_LIST_GENERIC_NAME =  "apqEscalationListGenericName",
       APQ_ESCALATION_LIST_GRID_CONTAINER =  "apqEscalationListContainer",

       // APQ Type List For APQ Create
       SELECT_APQ_TYPE_LIST_GRID_CONTAINER = "selectApqTypeListGridContainer",
       SELECT_APQ_TYPE_LIST_GRID_GENERIC_NAME = "selectApqTypeListGridGenericName",

       //APQ Subscription Grid
       APQ_SUBSCRIPTION_GRID_CONTAINER = "apqSubscriptionGridContainer",
       APQ_SUBSCRIPTION_GRID_GENERIC_NAME = "apqSubscriptionGridGenericName",

       // Approval Rejection Reason Grid
       APPR_REJECT_GRID_CONTAINER = "apprRejectGridContainer",
       APPR_REJECT_GRID_GENERIC_NAME = "apprRejectGridGenericName",

       // APQ Approvals
       APQ_APPROVALS_GRID_CONTAINER = "apqApprovalsGridContainer",
       APQ_APPROVALS_GRID_GENERIC_NAME = "apqApprovalsGridGenericName",

       //APQ Task Plan Grid
       APQ_TASK_PLAN_GRID_CONTAINER = "apqTaskPlanGridContainer",
       APQ_TASK_PLAN_GRID_GENERIC_NAME = "apqTaskPlanGridGenericName",
       APQ_TASK_CODE_GRID_CONTAINER = "apqTaskCodeGridContainer",
       APQ_TASK_PLAN_TEMPLATE_UPPER_GRID_CONTAINER = "apqTaskPlanTemplateUpperGridContainer",
       APQ_TASK_PLAN_TEMPLATE_LOWER_GRID_CONTAINER = "apqTaskPlanTemplateLowerGridContainer",

       // APQ Action History
       APQ_ACTION_HISTORY_GRID_CONTAINER = "apqActionHistoryGridContainer",
       APQ_ACTION_HISTORY_GENERIC_NAME = "apqActionHistoryGenericName",

       // CA Associated Part Numbers
       ASSOCIATED_PART_NUMBERS_LIST_GRID_CONTAINER = "associatedPartNumbersListContainer",
       ASSOCIATED_PART_NUMBERS_LIST_GRID_GENERIC_NAME = "associatedPartNumbersListGenericName",

       //NC Workflow Hold Status Prompt Grid
       NC_WORKFLOW_HOLD_STATUS_GRID_CONTAINER = "ncWorkflowHoldStatusGridContainer",
       NC_WORKFLOW_HOLD_STATUS_GRID_GENERIC_NAME = "ncWorkflowHoldStatusGridGenericName",

       //TC Mass Completion Approval Grod
       TC_COMPLETION_APPROVAL_GRID_CONTAINER = "tcCompletionApprovalGridContainer",
       TC_COMPLETION_APPROVA_GRID_GENERIC_NAME = "tcCompletionApprovalGridGenericName",

       //Data Segment Export Listing Grid
       DATA_SGEMENT_EXPORT_GRID_CONTAINER = "dataSegmentExportGridContainer",
       DATA_SEGMENT_EXPORT_GRID_GENERIC_NAME = "dataSegmentExportGridGenericName",

       // FME Type Approval Group Relation
       FME_TYPE_REL_APPROVAL_GROUP_LIST_GRID_CONTAINER = "fmeTypeRelApprovalGroupGridContainer",
       FME_TYPE_REL_APPROVAL_GROUP_LIST_GRID_GENERIC_NAME = "fmeTypeRelApprovalGroupGridGenericName",

       // FME Type Process Report Relation
       FME_TYPE_REL_PROCESS_REPORT_LIST_GRID_CONTAINER = "fmeTypeRelProcessReportGridContainer",
       FME_TYPE_REL_PROCESS_REPORT_LIST_GENERIC_NAME = "fmeTypeRelProcessReportGridGenericName",

       // FME Type Process Report Relation
       FME_TYPE_REL_CA_TYPE_LIST_GRID_CONTAINER = "fmeTypeRelCaTypeGridContainer",
       FME_TYPE_REL_CA_TYPE_LIST_GENERIC_NAME = "fmeTypeRelCaTypeGridGenericName",

       //FME Process List
       FAILURE_MODE_EFFECTS_LIST_GRID_CONTAINER = "failureModeEffectsGridContainer",
       FAILURE_MODE_EFFECTS_LIST_GRID_GENERIC_NAME = "failureModeEffectsGridGenericName",

       //FME Escalation Grid
       FME_ESCALATION_LIST_GENERIC_NAME =  "fmeEscalationListGenericName",
       FME_ESCALATION_LIST_GRID_CONTAINER =  "fmeEscalationListContainer",

       //FME Task Plan Template Upper List Grid
       FME_TASK_TEMPLATE_UPPER_LIST_GRID_CONTAINER = "fmeTaskTemplateUpperListGridContainer",
       FME_TASK_TEMPLATE_UPPER_LIST_GENERIC_NAME = "fmeTaskTemplateUpperListGenericName",

       //FME Task Plan Template Lower List Grid
       FME_TASK_TEMPLATE_LOWER_LIST_GRID_CONTAINER = "fmeTaskTemplateLowerListGridContainer",
       FME_TASK_TEMPLATE_LOWER_LIST_GENERIC_NAME = "fmeTaskTemplateLowerListGenericName",

       // FME_TASK_PLAN_TEMPLATE_UPPER_GRID_CONTAINER = 'fmeTaskPlanTemplateUpperGridContainer',
       // FME_TASK_PLAN_TEMPLATE_LOWER_GRID_CONTAINER = 'fmeTaskPlanTemplateLowerGridContainer',
       // RI Trace Select Grid
       RI_TRACE_SELECT_GRID_CONTAINER = "riTraceSelectGridContainer",

       // SFE Work Instruction
       SFE_WORK_INST_ROUTE_GRID_CONTAINER = "sfeWorkInstRouteGridContainer",
       SFE_WORK_INST_ROUTE_GRID_GENERIC_NAME = "sfeWorkInstRouteGridGenericName",
       SFE_WORK_INST_WO_GRID_CONTAINER = "sfeWorkInstWoGridContainer",
       SFE_WORK_INST_WO_GRID_GENERIC_NAME = "sfeWorkInstWoGridGenericName",

       //RSK Escalation Grid
       RSK_ESCALATION_LIST_GENERIC_NAME =  "rskEscalationListGenericName",
       RSK_ESCALATION_LIST_GRID_CONTAINER =  "rskEscalationListContainer",

       //RSK Task Plan Grid
       RSK_TASK_CODE_GRID_CONTAINER = "rskTaskCodeGridContainer",
       RSK_TASK_PLAN_TEMPLATE_UPPER_GRID_CONTAINER = "rskTaskPlanTemplateUpperGridContainer",
       RSK_TASK_PLAN_TEMPLATE_LOWER_GRID_CONTAINER = "rskTaskPlanTemplateLowerGridContainer",

       //RSK Type Relation potentialAreasOfImpact
       POTENTIAL_AREAS_OF_IMPACT_GENERIC_NAME = "potentialAreasOfImpactGenericName",

       // MD Corrective Action
       MD_CORRECTIVE_ACTION_LIST_GRID_CONTAINER = "mdCorrectiveActionGridContainer",
       MD_CORRECTIVE_ACTION_LIST_GENERIC_NAME = "mdCorrectiveActionGridGenericName",

       // MD Design Authority
       MD_DESIGN_AUTHORITY_LIST_GRID_CONTAINER = "mdDesignAuthorityGridContainer",
       MD_DESIGN_AUTHORITY_LIST_GENERIC_NAME = "mdDesignAuthorityGridGenericName",

       // MD Defect Location
       MD_DEFECT_LOCATION_LIST_GENERIC_NAME = "mdDefectLocationGridGenericName",

       // MD Location Code
       MD_LOCATION_CODE_GENERIC_NAME = "mdLocationCodeGridGenericName",

       // MD Process Code
       MD_PROCESS_CODE_GRID_CONTAINER = "mdProcessCodeGridContainer",
       MD_PROCESS_CODE_GENERIC_NAME = "mdProcessCodeGridGenericName",

       // MD Product Group
       MD_PRODUCT_GROUP_GRID_CONTAINER = "mdProductGroupGridContainer",
       MD_PRODUCT_GROUP_GENERIC_NAME = "mdProductGroupGridGenericName",

       //MD Process to defect relation
       PROCESS_TO_DEFECT_RELATION_LIST_GRID_CONTAINER = "mdProcessToDefectRelationGridContainer",
       PROCESS_TO_DEFECT_RELATION_LIST_GRID_GENERIC_NAME = "mdProcessToDefectRelationGridGenericName",

       //MD Program to project relation
       PROGRAM_TO_PROJECT_LIST_GRID_CONTAINER = "mdProgramToProjectRelationGridContainer",
       PROGRAM_TO_PROJECT_LIST_GRID_GENERIC_NAME = "mdProgramToProjectRelationGridGenericName",

       //MD Program to project relation
       PROJECT_TO_PROGRAM_LIST_GRID_CONTAINER = "mdProjectToProgramRelationGridContainer",
       PROJECT_TO_PROGRAM_LIST_GRID_GENERIC_NAME = "mdProjectToProgramRelationGridGenericName",

       // RSK Type Relation Process Report Grid
       RSK_TYPE_REL_PROCESS_REPORT_GRID_CONTAINER = "rskTypeRelProcessReportGridContainer",
       RSK_TYPE_REL_PROCESS_REPORT_GENERIC_NAME = "rskTypeRelProcessReportGenericName",

       //TM Parameter Grid
       TM_SETUP_LIST_GRID_CONTAINER = "tmSetupListGridContainer",
       TM_SETUP_LIST_GRID_GENERIC_NAME = "tmSetupListGenericName",

       NC_DISCREPANCY_SUBASSY_PANEL = 'ncDiscrepancySubAssyPanel',
       NC_DISPOSITION_SUBASSY_PANEL = 'ncDispositionSubAssyPanel',

       // CM Process List
       CM_PROCESS_LIST_GRID_CONTAINER = 'cmProcessListGridContainer',
       CM_PROCESS_LIST_GRID_GENERIC_NAME = 'cmProcessListGridGenericName',
       CM_LIST_PIVOT_CONTAINER = 'cmProcessListPivotGridContainer',
       CM_LIST_PIVOT_GENERIC_NAME = 'cmProcessListPivotGridGenericName',

       //RSK LIST
       RSK_PRODUCT_QUALITY_LIST_GRID_CONTAINER = 'rskProductQualityListGridContainer',
       RSK_PRODUCT_QUALITY_LIST_GRID_GENERIC_NAME = 'rskProductQualityListGridGenericName',

       //RSK Potential Areas Of Impact
       POTENTIAL_AREAS_OF_IMPACT_LIST_GRID_CONTAINER = 'rskPotAreaOfImpactGridContainer',
       POTENTIAL_AREAS_OF_IMPACT_LIST_GRID_GENERIC_NAME = 'rskPotAreaOfImpactGenericName',

       //Change Classification grid
       CM_CHANGE_CLASSIFICATION_LIST_GRID_CONTAINER = 'cmChangeClassificationListGridContainer',
       CM_CHANGE_CLASSIFICATION_LIST_GENERIC_NAME = 'cmChangeClassificationListGenericName',

       //Change Priority grid
       CM_CHANGE_PRIORITY_LIST_GRID_CONTAINER = 'cmChangePriorityListGridContainer',
       CM_CHANGE_PRIORITY_LIST_GENERIC_NAME = 'cmChangePriorityListGenericName',

         //RI Traceable Element Select Grid
         RI_TRACEABLE_ELEMENT_SELECT_GRID_CONTAINER = 'riTraceableElementSelectGridContainer',
         RI_TRACEABLE_ELEMENT_SELECT_GRID_GENERIC_NAME = 'riTraceableElementSelectGridGenericName',

         // CM Type List For CM Create
         SELECT_CM_TYPE_LIST_GRID_CONTAINER = "selectCMTypeListGridContainer",
         SELECT_CM_TYPE_LIST_GRID_GENERIC_NAME = "selectCMTypeListGridGenericName",

         // Item Master Interval Control List Grid
         INTERVAL_CONTROL_LIST_GRID_CONTAINER = 'intervalControlListGridContainer',
         INTERVAL_CONTROL_LIST_GRID_GENERIC_NAME = 'intervalControlListGridGenericName',

         DEFUALT_FROM_EMAIL = "donotreply@tipqa.com",

         CONDITIONAL_FORMAT_EMAIL_TEMPLATE_MODULE_TYPE = "CONDITIONAL_FORMAT",
         CONDITIONAL_FORMAT_DEFAULT_EMAIL_TEMPLATE_DESC_SFE = "Shop Floor Notification",

         // Asset Usage Entry modal grids.
         INSPECTION_CRITERIA_LIST_GRID_CONTAINER = "inspectionCriteriaListGridContainer",
         INSPECTION_CRITERIA_LIST_GENERIC_NAME = "inspectionCriteriaListGenericName",
         ASSETS_LISTING_LIST_GRID_CONTAINER = "assetsListingListGridContainer",
         ASSETS_LISTING_LIST_GENERIC_NAME = "assetsListingListGenericName",
         ASSETS_RECORDED_LIST_GRID_CONTAINER = "assetsRecordedListGridContainer",
         ASSETS_RECORDED_LIST_GENERIC_NAME = "assetsRecordedListGenericName",
         ASSETS_RECORDED_HISTORY_LIST_GRID_CONTAINER = "assetsRecordedHistoryListGridContainer",
         ASSETS_RECORDED_HISTORY_LIST_GENERIC_NAME = "assetsRecordedHistoryListGenericName",

        //CM Escalation Grid
        CM_ESCALATION_LIST_GENERIC_NAME =  "cmEscalationListGenericName",
        CM_ESCALATION_LIST_GRID_CONTAINER =  "cmEscalationListContainer",
        UI_CONFIG_LANGUAGE_CHANGED_BROADCAST = "UI_CONFIG_LANGUAGE_CHANGED",

        // Consumable Item Grid
        CONSUMABLE_ITEM_LIST_GRID_CONTAINER = "consumableItemListGridContainer",
        CONSUMABLE_ITEM_LIST_GENERIC_NAME = "consumableItemListGenericName",

        // Consumable Inventory Grid
        CONSUMABLE_INV_LIST_GRID_CONTAINER = "consumableItemListGridContainer",
        CONSUMABLE_INV_LIST_GENERIC_NAME = "consumableItemListGenericName",

        // View Consumable Transactions Grid
        VIEW_CONSUMABLE_TRANSACTIONS_GENERIC_NAME = "viewConsumableTransactionsListGenericName",

        // AM Pass Fail Code list
        AM_PASS_FAIL_CODE_GENERIC_NAME = "amPassFailCodeListGenericName",

        DEFAULT_ERROR_NOTIFICATION_TEMPLATE_FOR_INTERFACE = "DEFAULT Agent Error Notification",

        // SFE Action Items List

        SFE_ACTION_ITEM_EMAIL_TEMPLATE = "SFE Action Item Notification",

        // AC Ttile Occupation List
        TITLE_OCCUPATION_GRID_CONTAINER = "titleOccupationGridContainer",
        TITLE_OCCUPATION_GRID_GENERIC_NAME = "titleOccupationGridGenericName",

        // MD Risk Assessment Level grid
        RISK_ASSESSMENT_GRID_CONTAINER = "riskAssessmentGridContainer",
        RISK_ASSESSMENT_GRID_GENERIC_NAME = "riskAssessmentGridGenericName",

        APQ_STATUS_PRESENTATION_MODAL_GRID_CONTAINER = 'APQ_STATUS_PRESENTATION_MODAL_GRID_CONTAINER',

        //Group management completetion validation status
        GROUP_MANAGEMENT_VALIDATION_NOT_STARTED = "not started",
        GROUP_MANGEMENT_VALIDATION_COMPLETED = "completed",
        GROUP_MANAGEMENT_VALIDATION_FAILED = "failed",
        GROUP_MANAGEMENT_DATA_SEGMENT_VALIDATION_FAILED = "failedWithDataSegment",

        // Dashboard Work Order Inspection Call Board Grid
        WORK_ORDER_CALL_BOARD_GRID_CONTAINER = "workOrderCallBoardGridContainer",
        WORK_ORDER_CALL_BOARD_GENERIC_NAME = "workOrderCallBoardGridGenericName",

        // DM Category
        FROM_MODE_BROWSE = "FROM_MODE_BROWSE",

        REASON_CODE_GRID_CONTAINER = "reasonCodeGridContainer",
        REASON_CODE_GRID_GENERIC_NAME = "reasonCodeGridGenericName",

    // Pass Or Fail Code Relation Grid
    AM_TYPE_TO_PASS_OR_FAIL_CODE_REL_GRID_CONTAINER = 'amTypeToPassOrFailCodeRelGridContainer',
    AM_TYPE_TO_PASS_OR_FAIL_CODE_REL_GRID_GENERIC_NAME = 'amTypeToPassOrFailCodeRelGridGenericName',

  // Mass Process and Mass Reverse Validation Report Grid
  MASS_VALIDATION_REPORT_GRID_CONTAINER = "massValidationReportGridContainer",

  // MD > Location to Factory Code
  LOCATION_TO_FACTORY_LIST_GRID_CONTAINER = "locationToFactoryListGridContainer",
  LOCATION_TO_FACTORY_LIST_GRID_GENERIC_NAME = "locationToFactoryListGridGenericName",
  LOCATION_TO_FACTORY_RELATION_GRID_CONTAINER = "locationToFactoryRelationGridContainer",
  LOCATION_TO_FACTORY_RELATION_GRID_GENERIC_NAME = "locationToFactoryRelationGridGenericName",

  // MD > Location to Work Center
  LOCATION_TO_WORK_CENTER_LIST_GRID_CONTAINER = "locationToWorkCenterListGridContainer",
  LOCATION_TO_WORK_CENTER_LIST_GRID_GENERIC_NAME = "locationToWorkCenterListGridGenericName",
  LOCATION_TO_WORK_CENTER_RELATION_GRID_CONTAINER = "locationToWorkCenterRelationGridContainer",
  LOCATION_TO_WORK_CENTER_RELATION_GRID_GENERIC_NAME = "locationToWorkCenterRelationGridGenericName",

  // DM Where USed
  DM_WHERE_USED_GRID_CONTAINER = "dmWhereUsedGridContainer",
  DM_WHERE_USED_GRID_GENERIC_NAME = "dmWhereUsedGridGenericName",

  //TCM -> Transaction IN -> Split Record
  TCM_SPLIT_RECORD_LIST_GRID_CONTAINER = 'tcmSplitRecordListGridContainer',

  //Supplier Find Form
  SUPPLIER_FIND_FORM_GRID_CONTAINER = "supplierFindFormGridContainer",
  SUPPLIER_FIND_FORM_GRID_GENERIC_NAME = "supplierFindFormGridGenericName",

  //IP Type Find Form
  IP_TYPE_FIND_FORM_GRID_CONTAINER = "ipTypeFindFormGridContainer",

  //DM > Evaluation
  DM_EVALUATION_SUPPLIER_PART_NUMBER_GRID_CONTAINER = "supplierPartNumberGridContainer",
  DM_EVALUATION_ASSOCIATED_CHILD_DOC_GRID_GENERIC_NAME = "dmAssociatedChildDocumentGridGenericName",
  DM_EVALUATION_ASSOCIATED_SUPPLIERS_GRID_GENERIC_NAME = "dmAssociatedSuppliersGridGenericName",
  DM_EVALUATION_ASSOCIATED_PART_NUMBERS_GRID_GENERIC_NAME = "dmAssociatedPartNumbersGridGenericName",
  DM_EVALUATION_ASSOCIATED_CUSTOMERS_GRID_GENERIC_NAME = "dmAssociatedCustomersGridGenericName",

  // Popup Audit Trail Grid
  POPUP_AUDIT_TRAIL_GRID_CONTAINER = "popupAuditTrailGridContainer",
  POPUP_AUDIT_TRAIL_GRID_GENERIC_NAME = "popupAuditTrailGridGenericName",

  POPUP_CODE_SETUP_GRID_CONTAINER = "popupCodeSetupGridContainer",
  POPUP_CODE_SETUP_GRID_GENERIC_NAME = "popupCodeSetupGridGenericName",
}

export enum FIND_FORM_USE_CASES {
  CM_TYPE_SELECT = 'cmTypeSelect'
}

export enum CHANAGE_MANAGEMENT_ENUMS {
  MODULE_SHORT_NAME = "CM"
}

export enum MESSAGE_DIALOG_BOX {
  YES = "Yes",
  NO = "No",
  CANCEL = "CANCEL",
  OK = "Ok",
  YESNO = "YesNo",
  YESNOCANCEL = "YesNoCancel",
  OKCANCEL = "OkCancel",
  WIPE = "Wipe",
  KEEP = "Keep",
  WIPEKEEPCANCEL = "WipeKeepCancel",
  OKCONTINUE = "OkContinue",
  CONTINUE = "Continue"
}

export enum CODE_MAINTENANCE_TABS {
  QUERY =     "query",
  LIST =      "list",
  FORM_VIEW = "formView",
  RESULT = "result",
  CHART = "chart",
}

export enum DOMAIN_EVENT_TYPES {
    RECORD_CHANGED = "RECORD_CHANGED",
    CREATE_RECORD = "CREATE_RECORD",
    CANCEL_CHANGES = "CANCEL_CHANGES",
    SAVE_CHANGES = "SAVE_CHANGES",
    GRID_DATA_CHANGED = "GRID_DATA_CHANGED"
}

export enum INFO_DRILLDOWN_TYPE {
  ASSIGNTO =     0,
  ITEMMASTER =   1,
  BUYER =        2,
  PLANNER =      3,
  SUPERVISOR =   4,
  PARTNUMBER =   5,
  WORKORDER =    6,
  SPCCRITERIA =  7,
  SUPPLIER =     8,
  COMMODITY =    9,
  CUSTOMER =     10,
  MANUFACTURER = 11,
  DEPARTMENT = 12,
};

export enum STATUS_CODE_TYPE {
  SUPPLIER,
  PART,
  COMMODITY,
  ALL
}

export enum POP_UP_5_WHY_TITLES {
  NC_5_WHY_POPUP_TITLE="Popup Id 84 - NC 5 Why Popup",
  CA_5_WHY_POPUP_TITLE="Popup Id 82 - CA 5 Why Popup",
  CH_5_WHY_POPUP_TITLE="Popup Id 83 - CH 5 Why Popup"
}

export enum EMAIL_TEMPLATE_NAMES {
  CONDITIONAL_FORMAT_EMAIL_TEMPLATE_MODULE_TYPE = "CONDITIONAL_FORMAT",
  CONDITIONAL_FORMAT_DEFAULT_EMAIL_TEMPLATE_DESC_SFE = "Shop Floor Notification"
}

export enum TM_SKILL_LEVEL_TABS  {
  QUERY =     "query",
  LIST =      "list",
  FORM_VIEW =    "formView",
  TRAINING =  "training"
}

export const frequencyTypeList: BasicDropdownElement[] = [ {
  "id":   '',
  "name": ''
}, {
  "id":   'D',
  "name": 'Day'
}, {
  "id":   'W',
  "name": 'Week'
}, {
  "id":   'M',
  "name": 'Month'
}, {
  "id":   'Y',
  "name": 'Year'
} ];

export enum LOGGING_LEVEL  {
  DEBUG = "DEBUG",
  INFO  = "INFO",
  ERROR = "ERROR",
  TRACE = "TRACE"
}

export enum SUPPLIER_PERFORMANCE_ACTIVITY_TYPE {
    NONE = "N",
    RECEIVE = "R",
    QUALITY = "Q",
    PO = "P",
    ACTIVITY_NC = "A",
    DORMANT = "D",
}

export enum SUPPLIER_PERFORMANCE_BY_PROCESS_TYPE {
    UI,
    CRON,
}

export enum SUPPLIER_PERFORMANCE_BY_MONTH_TYPE {
    PREVIOUS= "P",
    SPECIFIC= "S",
    RANGE= "R",
}

export enum MESSAGE_TYPE {
  INFO,
  ERROR,
  WARNING
}

export enum MODULE_NAME {
  AM = 'AM',
  NC = 'NC',
  CA = 'CA',
  CH = 'CH',
  DM = 'DM',
  SFE = 'SFE',
  APQ = 'APQ',
  FME = 'FME',
  RSK = 'RSK',
  CM = 'CM',
  WO = 'WO',
  SN = 'SN',
  OP = 'OP',
  RO = 'RO',
  MFG = 'MFG'
}

export enum LOCAL_STORAGE_KEYS {
  MFG_PLAN_REPORT_INCLUDE_ATTACHMENTS = "",
  MFG_PLAN_REPORT_INCLUDE_HEADER_IMAGE = "",
}

export enum ITEM_MASTER_HOLD {
  CLOSEWORKORDER =        0,
  ASSIGNSERIALS =         1,
  COMPLETECONFIGURATION = 2,
  DEVICEAPPROVAL =        3,
  ADDLOWERCONFIGURATION = 4,
  INTERNALSERIALS =       5,
  SCANTOSTOCK =           6,
  TESTINSPECTION =        7,
  COMPLETEIPINSPECTION =  8,
  COMPLETERIINSPECTION =  9,
  GIVEWARNING =           10,
  COMPLETESFEOPERATION =  11,
  BEGINIPINSPECTION =     12,
  BEGINRIINSPECTION =     13,
  BEGINSFEOPERATION =     14
};

export enum VALIDATION_TYPE {
  'OFF' =        'O',
  'LOOKUP' =     'L',
  'VALIDATION' = 'V',
  'NULL_ALLOW' = 'N',
  'DISABLED' =   'D',
};

export enum SAP_VERSION {
  'S4HANA' =     'S/4 HANA - 1909 Cloud',
  'ECC60' =     'ECC6.0-EhP7',
};

export const gtProcessChoice = [
  {
      "key":     "C",
      "display": "CALIBRATION_STATUS"
  },
  {
      "key":     "P",
      "display": "PREVENTIVE_MAINTENANCE_STATUS"
  }
];

export const gtCalibrationChoice = [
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

export const gtPmChoice = [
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

export const gtPmType = [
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

 //Collapsible Panel State
 export const COLLAPSIBLE_PANEL_STATE = {
  "EXPANDED":  "expanded",
  "COLLAPSED": "collapsed"
};

export  const INVENTORY_STATUS_TYPES = {
  'OUT': 'OUT',
  'IN':  'IN',
  'INV': 'INV'
};

/*Add the line number required in Discrepancy or Cause Corrective if the popup is being displayed from multiple tab.
If line number is not required for the Popup then value should be -1.*/
export enum REQUIRED_LINE_NUM_FOR_TIP_POPUP {
  NC_MARINE_LOCATION_POPUP_64 = 1,
  NC_GENERIC_POPUP_1 = -1,
  NC_PREDISP_POPUP_9 = 0,
  DEFAULT_VALUE = -2,
  NC_CUST_INTERFACE_POPUP = 1,
  NC_DIS_POPUP_7 = 0,
  NC_FAILURE_LEVEL_POPUP = 0,
  NC_WORK_CENTER_POPUP = -1,
  NC_DEVICE_HISTORY_POPUP = -1
}

export enum TIP_POPUP_IDS {
  NC_CA_POPUP = 11,
  NC_5_WHY_POPUP = 84,
  NC_COST_POPUP = 67,
  TRCABLE_SUBCOM_INFO_POPUP = 75,
  NC_PREDISP_POPUP_2 = 13,
  NC_PREDISP_POPUP_1 = 12,
  NC_PREDISP_POPUP_7 = 36,
  NC_DIS_POPUP_4 = 22,
  NC_WD_POPUP_2 = 20,
  NC_DISP_POPUP_3 = 21,
  NC_MARINE_LOCATION_POPUP_64 = 64,
  SUPP_RECOVERY_POPUP = 78,
  CA_6M_POPUP = 81,
  NC_PREDISP_POPUP_4 = 15,
  NC_CONCLUSION_POPUP = 46,
  NC_DISP_POPUP_1 = 16,
  NC_PREDISP_POPUP_3 = 14,
  CA_GENERIC_POPUP_2 = 35,
  SUPPLIER_RECOVERY_POPUP = 78,
  FIVE_WHY_POPUP = 82,
  NC_GENERIC_POPUP_2 = 32,
  NC_CONC_PROD_PERMIT_POPUP = 19,
  NC_PURCHASING_POPUP_1 = 23,
  NC_CLOSURE_POPUP_4 = 31,
  NC_GENERIC_POPUP_1 = 24,
  CA_CONCLUSION_POPUP = 59,
  NC_PREDISP_POPUP_9 = 40,
  NC_CLS_POPUP_1 = 17,
  NC_FAILURE_LEVEL_POPUP = 62,
  CA_DISCREPANCY_POPUP_1 = 34,
  NC_CUST_INTERFACE_POPUP = 63,
  NC_CUSTOMER_INTERFACE_POPUP_2 = 79,
  NC_PREDISP_POPUP_13 = 61,
  CA_MARINE_LOCATION_POPUP = 65,
  NC_WORK_CENTER_POPUP = 70,
  NC_DISP_POPUP_7 = 33,
  AM_MARINE_LOCATION_POPUP = 1001,
  NC_DEVICE_HISTORY_POPUP = 45,
  CA_ENVIRONMENTAL_POPUP = 56,
  NC_GENERIC_POPUP_4 = 44
}

export enum TIP_POPUP_CODE_TYPES {
  NC_PREDISP_POPUP_7_INSP_TYPE = 9,
  NC_PREDISP_POPUP_7_ESCP_TYPE = 10,
  NC_PREDISP_POPUP_7_OBSV_FIND = 15,
  NC_CONCLUSION_POPUP_METHOD_CODE = 16,
  NC_CONCLUSION_POPUP_RESULT_CODE = 17,
  NC_CONCLUSION_POPUP_CONCLUSION_CODE = 18,
  NC_CONCLUSION_POPUP_REMEDIAL_ACTION_CODE = 19,
  NC_CLOSURE_POPUP_4_TEST_TYPE_CODE = 3,
  NC_CLOSURE_POPUP_4_ACTIVITY_CODE = 4,
  NC_CLOSURE_POPUP_4_TEMPERATURE_CODE = 5,
  NC_CLOSURE_POPUP_4_FAULT_CORRECTED_CODE = 6,
  NC_GENERIC_POPUP_1_ENVIRONMENT = 1,
  NC_GENERIC_POPUP_1_SYMPTOM = 2,
  CA_CONCLUSION_POPUP_VALIDATION_REQUIRED = 25,
  CA_CONCLUSION_POPUP_VERIFIED = 26,
  CA_CONCLUSION_POPUP_CA_EFFECTIVITY_REQUIRED = 27,
  CA_CONCLUSION_POPUP_ADVERSE_EFFECT_ON_DEVICE = 28,
  NC_PREDISP_POPUP_9_POST_MORTEM_ANALYSIS_CODE = 14,
  NC_CUST_INTERFACE_POPUP_END_CATEGORY= 34,
  NC_CUST_INTERFACE_POPUP_CLASS_CODE = 35,
  NC_CUST_INTERFACE_POPUP_DEFECT_CLASS_CODE = 36,
  NC_CUSTOMER_INTERFACE_POPUP_2_END_CATEGORY = 58,
  NC_CUSTOMER_INTERFACE_POPUP_2_CLASS_CODE = 59,
  NC_CUSTOMER_INTERFACE_POPUP_2_CLIFS_CODE = 60,
  NC_PREDISP_POPUP_13_ESCP_TYPE = 32,
  NC_PREDISP_POPUP_13_DEPERTMENT_RESPONSIBLE = 33,
  NC_DISP_POPUP_7_SITE_CODE = 7,
  NC_DISP_POPUP_7_INSPECTION_CODE = 8,
}
