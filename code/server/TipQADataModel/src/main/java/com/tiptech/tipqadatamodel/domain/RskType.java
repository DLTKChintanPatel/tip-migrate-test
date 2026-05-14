// LINT_TAG 62E0F49466B93773280B6B55BDDA6E4D8667984A56722A1927FD48D2D307915C

package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "RSK_TYPE")
public class RskType extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "RSK_TYPE_PK")
    private long rskTypePk;
    @Column(name = "TYPE", nullable = false, length = 2)
    private String type;
    @Column(name = "TYPE_REV", nullable = false)
    private long typeRev;
    @Column(name = "TYPE_DESC", length = 30)
    private String typeDesc;
    @Column(name = "APPROVE_ASSIGNMNT", length = 8)
    private String approveAssignmnt;
    @Column(name = "WAIT_CLS_ASSIGNMNT", length = 8)
    private String waitClsAssignmnt;
    @Column(name = "ALW_VD_FROM_NEW", nullable = false, length = 1)
    private String alwVdFromNew;
    @Column(name = "ALW_VD_FROM_WP", nullable = false, length = 1)
    private String alwVdFromWp;
    @Column(name = "ALW_VD_FROM_WA", nullable = false, length = 1)
    private String alwVdFromWa;
    @Column(name = "ALW_VD_FROM_WCL", nullable = false, length = 1)
    private String alwVdFromWcl;
    @Column(name = "ALW_VD_FROM_CLS", nullable = false, length = 1)
    private String alwVdFromCls;
    @Column(name = "ALW_VD_FROM_WFL", nullable = false, length = 1)
    private String alwVdFromWfl;
    @Column(name = "RESTRICT_TASK_COMPLETION", nullable = false, length = 1)
    private String restrictTaskCompletion;
    @Column(name = "EDIT_TASK_PLAN_DATE_COMPLETE", nullable = false, length = 1)
    private String editTaskPlanDateComplete;
    @Column(name = "ACTIVATE_PARALLEL_EMAILS", nullable = false, length = 1)
    private String activateParallelEmails;
    @Column(name = "RESTRICT_CLS", nullable = false, length = 1)
    private String restrictCls;
    @Column(name = "ALW_RVRS_FROM_CLS", nullable = false, length = 1)
    private String alwRvrsFromCls;
    @Column(name = "RVRS_CMNT_PRMPT", nullable = false, length = 1)
    private String rvrsCmntPrmpt;
    @Column(name = "FORCE_REVERSE_COMMENT", nullable = false, length = 1)
    private String forceReverseComment;
    @Column(name = "REAS_CMNT_PRMPT", length = 1)
    private String reasCmntPrmpt;
    @Column(name = "FORCE_REASSIGN_COMMENT", nullable = false, length = 1)
    private String forceReassignComment;
    @Column(name = "RESET_ESC_IF_REASSIGN", nullable = false, length = 1)
    private String resetEscIfReassign;
    @Column(name = "LIMIT_REASSIGN_TO_AUTHOR", nullable = false, length = 1)
    private String limitReassignToAuthor;
    @Column(name = "SEND_TASK_EMAIL_APPROVED", nullable = false, length = 1)
    private String sendTaskEmailApproved;
    @Column(name = "NOTI_TEMPLT_REASSIGNED", length = 100)
    private String notifiTempltReassigned;
    @Column(name = "ESC_NOTIFY_NEW")
    private Long escNotifyNew;
    @Column(name = "ESC_OVERDUE_NEW")
    private Long escOverdueNew;
    @Column(name = "ESC_NOTIFY_WP")
    private Long escNotifyWp;
    @Column(name = "ESC_OVERDUE_WP")
    private Long escOverdueWp;
    @Column(name = "ESC_NOTIFY_WA")
    private Long escNotifyWa;
    @Column(name = "ESC_OVERDUE_WA")
    private Long escOverdueWa;
    @Column(name = "ESC_NOTIFY_WCL")
    private Long escNotifyWcl;
    @Column(name = "ESC_OVERDUE_WCL")
    private Long escOverdueWcl;
    @Column(name = "NOTI_TEMPLT_WARN_USER", length = 100)
    private String notifiTempltWarnUser;
    @Column(name = "NOTI_TEMPLT_ESCALATION", length = 100)
    private String notifiTempltEscalation;
    @Column(name = "REQ_TASK_ACTION_DUE_DATE", nullable = false, length = 1)
    private String reqTaskActionDueDate;
    @Column(name = "SEND_TASK_EMAIL_ASSIGNED", nullable = false, length = 1)
    private String sendTaskEmailAssigned;
    @Column(name = "SEND_TASK_EMAIL_PRIOR", nullable = false, length = 1)
    private String sendTaskEmailPrior;
    @Column(name = "NOTI_TEMPLT_ASSIGNED", length = 100)
    private String notifiTempltTaskCompleted;
    @Column(name = "COMMENTS_MTSN")
    private Long commentsMtsn;
    @Column(name = "ATTACHMENT_GRP", nullable = false)
    private long attachmentGrp;
    @Column(name = "FORCE_RSK_SUMMARY", nullable = false, length = 1)
    private String forceRskSummary;
    @Column(name = "LOCK_SUPPLIER_FLD", nullable = false, length = 1)
    private String lockSupplierFld;
    @Column(name = "LOCK_PN_FLD", nullable = false, length = 1)
    private String lockPnFld;
    @Column(name = "LOCK_CONTRACT_FLD", nullable = false, length = 1)
    private String lockContractFld;
    @Column(name = "LOCK_PROJECT_FLD", nullable = false, length = 1)
    private String lockProjectFld;
    @Column(name = "LOCK_PO_FLD", nullable = false, length = 1)
    private String lockPoFld;
    @Column(name = "LOCK_PLANNER_FLD", nullable = false, length = 1)
    private String lockPlannerFld;
    @Column(name = "LOCK_PROGRAM_FLD", nullable = false, length = 1)
    private String lockProgramFld;
    @Column(name = "LOCK_CUSTOMER_NUMBER", nullable = false, length = 1)
    private String lockCustomerNumber;
    @Column(name = "LOCK_PO_LINE_FLD", nullable = false, length = 1)
    private String lockPoLineFld;
    @Column(name = "LOCK_SITE_CODE", nullable = false, length = 1)
    private String lockSiteCode;
    @Column(name = "LOCK_BUYER_FLD", nullable = false, length = 1)
    private String lockBuyerFld;
    @Column(name = "PO_NUMBER_VALIDATE", nullable = false, length = 1)
    private String poNumberValidate;
    @Column(name = "SN_VALIDATE", nullable = false, length = 1)
    private String snValidate;
    @Column(name = "PN_VALIDATE", nullable = false, length = 1)
    private String pnValidate;
    @Column(name = "CONTRACT_VALIDATE", nullable = false, length = 1)
    private String contractValidate;
    @Column(name = "PROJECT_VALIDATE", nullable = false, length = 1)
    private String projectValidate;
    @Column(name = "CUSTOMER_NUMBER_VALIDATE", nullable = false, length = 1)
    private String customerNumberValidate;
    @Column(name = "PROGRAM_VALIDATE", nullable = false, length = 1)
    private String programValidate;
    @Column(name = "OWNER_VALIDATE", nullable = false, length = 1)
    private String ownerValidate;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Transient
    private String flwAssignmnt;
    @Column(name = "ALLOW_RSK_IN_SR_RPT", nullable = false, length = 1)
    private String allowRskInSrRpt;
    @Column(name = "CALC_RESP_W_WRKDAY", nullable = false, length = 1)
    private String calcRespWWrkday;
    @Column(name = "APPLIES_TO_SR", nullable = false, length = 1)
    private String appliesToSr;
    @Column(name = "LOCK_PRIORITY_FLD", nullable = false, length = 1)
    private String lockPriorityFld;
    @Column(name = "USE_RSK_TO_CC", nullable = false, length = 1)
    private String useRskToCc;
    @Column(name = "USE_RSK_TO_CA", nullable = false, length = 1)
    private String useRskToCa;
    @Column(name = "EDIT_OWNER_WO_REVERSE", nullable = false, length = 1)
    private String editOwnerWoReverse;
    @Column(name = "FRC_DSPLY_RSK_POP", nullable = false, length = 1)
    private String frcDsplyRskPop;
    @Column(name = "FRC_CMPLT_RSK_POP", nullable = false, length = 1)
    private String frcCmpltRskPop;
    @Column(name = "RSK_SHOW_RSK_DESC", nullable = false, length = 1)
    private String rskShowRskDesc;
    @Column(name = "RSK_SHOW_CC_DESC", nullable = false, length = 1)
    private String rskShowCcDesc;
    @Column(name = "FRC_DSPLY_DIS_POP", nullable = false, length = 1)
    private String frcDsplyDisPop;
    @Column(name = "FRC_CMPLT_DIS_POP", nullable = false, length = 1)
    private String frcCmpltDisPop;
    @Column(name = "FRC_DSPLY_FLW_POP", nullable = false, length = 1)
    private String frcDsplyFlwPop;
    @Column(name = "FRC_CMPLT_FLW_POP", nullable = false, length = 1)
    private String frcCmpltFlwPop;
    @Column(name = "TYPE_IDN_POPUP", nullable = false)
    private long typeIdnPopup;
    @Column(name = "FRC_DSPLY_IDN_POP", nullable = false, length = 1)
    private String frcDsplyIdnPop;
    @Column(name = "FRC_CMPLT_IDN_POP", nullable = false, length = 1)
    private String frcCmpltIdnPop;
    @Column(name = "PRINT_RSK_POPUP", nullable = false, length = 1)
    private String printRskPopup;
    @Column(name = "PRINT_DIS_POPUP", nullable = false, length = 1)
    private String printDisPopup;
    @Column(name = "PRINT_FLW_POPUP", nullable = false, length = 1)
    private String printFlwPopup;
    @Column(name = "PRINT_IDN_POPUP", nullable = false, length = 1)
    private String printIdnPopup;
    @Column(name = "ALW_IDENT_EDIT", nullable = false, length = 1)
    private String alwIdentEdit;
    @Column(name = "LOCK_RSK_LOT_QTY", nullable = false, length = 1)
    private String lockRskLotQty;
    @Column(name = "LOCK_RSK_QTY_INSP", nullable = false, length = 1)
    private String lockRskQtyInsp;
    @Column(name = "LOCK_RSK_QTY_NC", nullable = false, length = 1)
    private String lockRskQtyNc;
    @Column(name = "USE_RSK_TO_CATEGORY", nullable = false, length = 1)
    private String useRskToCategory;
    @Column(name = "AUTO_ASSIGN_AUTHOR_WFL", nullable = false, length = 1)
    private String autoAssignAuthorWfl;
    @Column(name = "FACTRY_CD_VALIDATE", nullable = false, length = 1)
    private String factryCdValidate;
    @Column(name = "LOCATION_VALIDATE", nullable = false, length = 1)
    private String locationValidate;
    @Column(name = "FILL_CC_WCA", nullable = false, length = 1)
    private String fillCcWca;
    @Column(name = "FILL_RSK_WCA", nullable = false, length = 1)
    private String fillRskWca;
    @Column(name = "ACTIVATE_TASK_PLANNING_DIS", nullable = false, length = 1)
    private String activateTaskPlanningDis;
    @Column(name = "MUST_COMPLETE_ASSIGN_TO", nullable = false, length = 1)
    private String mustCompleteAssignTo;
    @Column(name = "WCA_ASSIGNMNT_CC", length = 8)
    private String wcaAssignmntCc;
    @Column(name = "RSK_TYPE_CLASS", nullable = false, length = 2)
    private String rskTypeClass;
    @Column(name = "MUST_ENTER_RSK_DESC", nullable = false, length = 1)
    private String mustEnterRskDesc;
    @Column(name = "APPLIES_TO_PS", nullable = false, length = 1)
    private String appliesToPs;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @Column(name = "TYPE_ORDER")
    private Long typeOrder;
    @Column(name = "AUTO_ASSIGN_AUTHOR_WA", nullable = false, length = 1)
    private String autoAssignAuthorWa;
    @Column(name = "AUTO_ASSIGN_AUTHOR_WCL", nullable = false, length = 1)
    private String autoAssignAuthorWcl;
    @Column(name = "USE_EMAIL_FOR_RSK", nullable = false, length = 1)
    private String useEmailForRsk;
    @Column(name = "USE_RSK_TO_STD_TEXT", nullable = false, length = 1)
    private String useRskToStdText;
    @Column(name = "MUST_ENTER_PA_DESC", nullable = false, length = 1)
    private String mustEnterPaDesc;
    @Column(name = "FORCE_PROCESS_DIS", length = 20)
    private String forceProcessDis;
    @Column(name = "FILL_PC_NEW", nullable = false, length = 1)
    private String fillPcNew;
    @Column(name = "FILL_CAT_NEW", nullable = false, length = 1)
    private String fillCatNew;
    @Column(name = "WC_VALIDATE", nullable = false, length = 1)
    private String wcValidate;
    @Column(name = "LOCK_WORK_CNTR_FLD", nullable = false, length = 1)
    private String lockWorkCntrFld;
    @Column(name = "LOCK_CATEGORY_FLD", nullable = false, length = 1)
    private String lockCategoryFld;
    @Column(name = "LOCK_PROCESS_FLD", nullable = false, length = 1)
    private String lockProcessFld;
    @Column(name = "VALIDATE_FRACAS_IDENTIFIER", nullable = false, length = 1)
    private String validateFracasIdentifier;
    @Column(name = "USE_DATE_RESPONSE_RECEIVED", nullable = false, length = 1)
    private String useDateResponseReceived;
    @Column(name = "MUST_ENTER_DISCREPANCY_DESC", nullable = false, length = 1)
    private String mustEnterDiscrepancyDesc;
    @Column(name = "TYPE_STYLE", nullable = false, length = 1)
    private String typeStyle;
    @Column(name = "EMERGENCY_RESPONSE", nullable = false, length = 1)
    private String emergencyResponse;
    @Column(name = "CONTAINMENT", nullable = false, length = 1)
    private String containment;
    @Column(name = "EFFECTIVENESS", nullable = false, length = 1)
    private String effectiveness;
    @Column(name = "ALLOW_POPUP_PRINTING", nullable = false, length = 1)
    private String allowPopupPrinting;
    @Column(name = "MUST_ENTER_CAUSE_DESC", nullable = false, length = 1)
    private String mustEnterCauseDesc;
    @Column(name = "MUST_ENTER_CONTAINMENT_TEXT", nullable = false, length = 1)
    private String mustEnterContainmentText;
    @Column(name = "ALLOW_PORTAL_VIEW_WO_CAUSE", nullable = false, length = 1)
    private String allowPortalViewWoCause;
    @Column(name = "PRIORITY_RATING_VALIDATE", nullable = false, length = 1)
    private String priorityRatingValidate;
    @Column(name = "FORCE_RSK_DATE_IDENTIFIED", nullable = false, length = 1)
    private String forceRskDateIdentified;
    @Column(name = "REQUIRE_RSKNUMBER", nullable = false, length = 1)
    private String requireRsknumber;
    @Column(name = "USE_RSK_TO_PROCESS", nullable = false, length = 1)
    private String useRskToProcess;
    @Column(name = "USE_RSK_TYPE_TO_FACTORY", nullable = false, length = 1)
    private String useRskTypeToFactory;
    @Column(name = "ACTIVATE_FIRST_PASS", nullable = false, length = 1)
    private String activateFirstPass;
    @Column(name = "LOCK_WORK_SUPERVISOR_FLD", nullable = false, length = 1)
    private String lockWorkSupervisorFld;
    @Column(name = "WORK_SUPERVISOR_VALIDATE", nullable = false, length = 1)
    private String workSupervisorValidate;
    @Column(name = "IGNORE_PREDECESSOR", nullable = false, length = 1)
    private String ignorePredecessor;
    @Column(name = "LOCK_DATE_CREATED", nullable = false, length = 1)
    private String lockDateCreated;
    @Column(name = "REQ_FOLLOWUP_COMMENT", nullable = false, length = 1)
    private String reqFollowupComment;
    @Column(name = "REQ_FOLLOWUP_COMMENT_TASK", nullable = false, length = 1)
    private String reqFollowupCommentTask;
    @Column(name = "PROMPT_DATE_EXTENDED_COMMENT", nullable = false, length = 1)
    private String promptDateExtendedComment;
    @Column(name = "REQUIRE_DATE_EXTENDED_COMMENT", nullable = false, length = 1)
    private String requireDateExtendedComment;
    @Column(name = "USE_RSK_TO_DEFECT_LOCATION", nullable = false, length = 1)
    private String useRskToDefectLocation;
    @Column(name = "FORCE_LOT_QTY", nullable = false, length = 1)
    private String forceLotQty;
    @Column(name = "FORCE_INSPECT_QTY", nullable = false, length = 1)
    private String forceInspectQty;
    @Column(name = "FORCE_NC_QTY", nullable = false, length = 1)
    private String forceNcQty;
    @Column(name = "CATEGORY_VALIDATE", nullable = false, length = 1)
    private String categoryValidate;
    @Column(name = "PROCESS_VALIDATE", nullable = false, length = 1)
    private String processValidate;
    @Column(name = "FORCE_COST_OF_QUALITY", nullable = false, length = 1)
    private String forceCostOfQuality;
    @Column(name = "MSL_LEVEL_VALIDATE", nullable = false, length = 1)
    private String mslLevelValidate;
    @Column(name = "PLANNER_VALIDATE", nullable = false, length = 1)
    private String plannerValidate;
    @Column(name = "PRODUCT_GROUP_VALIDATE", nullable = false, length = 1)
    private String productGroupValidate;
    @Column(name = "PRODUCT_SUB_GROUP_VALIDATE", nullable = false, length = 1)
    private String productSubGroupValidate;
    @Column(name = "MAN_PART_NUM_VALIDATE", nullable = false, length = 1)
    private String manPartNumValidate;
    @Column(name = "SITE_CODE_VALIDATE", nullable = false, length = 1)
    private String siteCodeValidate;
    @Column(name = "BUYER_VALIDATE", nullable = false, length = 1)
    private String buyerValidate;
    @Column(name = "SUPPLIER_PART_VALIDATE", nullable = false, length = 1)
    private String supplierPartValidate;
    @Column(name = "WO_VALIDATE", nullable = false, length = 1)
    private String woValidate;
    @Column(name = "DRAWING_NUM_VALIDATE", nullable = false, length = 1)
    private String drawingNumValidate;
    @Column(name = "DRAWING_REV_VALIDATE", nullable = false, length = 1)
    private String drawingRevValidate;
    @Column(name = "ENDITEM_SN_VALIDATE", nullable = false, length = 1)
    private String enditemSnValidate;
    @Column(name = "CUST_RSK_NUMBER_VALIDATE", nullable = false, length = 1)
    private String custRskNumberValidate;
    @Column(name = "LOT_NUM_VALIDATE", nullable = false, length = 1)
    private String lotNumValidate;
    @Column(name = "PART_CRITICALITY_VALIDATE", nullable = false, length = 1)
    private String partCriticalityValidate;
    @Column(name = "COST_VALIDATE", nullable = false, length = 1)
    private String costValidate;
    @Column(name = "QUANTITY_VALIDATE", nullable = false, length = 1)
    private String quantityValidate;
    @Column(name = "SALES_ORD_NUM_VALIDATE", nullable = false, length = 1)
    private String salesOrdNumValidate;
    @Column(name = "SALES_ORD_LINE_NUM_VALIDATE", nullable = false, length = 1)
    private String salesOrdLineNumValidate;
    @Column(name = "FORCE_DATE_ACTION_DUE", nullable = false, length = 1)
    private String forceDateActionDue;
    @Column(name = "DEF_LOC_VALIDATE", nullable = false, length = 1)
    private String defLocValidate;
    @Column(name = "LOCK_DEF_LOC_FLD", nullable = false, length = 1)
    private String lockDefLocFld;
    @Column(name = "ACTIVATE_HUMAN_FACTOR", nullable = false, length = 1)
    private String activateHumanFactor;
    @Column(name = "VALIDATE_HUMAN_FACTOR_CATEGORY", nullable = false, length = 1)
    private String validateHumanFactorCategory;
    @Column(name = "LOCK_HUMAN_FACTOR_CATEGORY", nullable = false, length = 1)
    private String lockHumanFactorCategory;
    @Column(name = "EDIT_SUPPLIER_WO_REVERSE", nullable = false, length = 1)
    private String editSupplierWoReverse;
    @Column(name = "LOCK_LOCATION_FLD", nullable = false, length = 1)
    private String lockLocationFld;
    @Column(name = "EDIT_SUMMARY_WO_REVERSE", nullable = false, length = 1)
    private String editSummaryWoReverse;
    @Column(name = "EDIT_PART_WO_REVERSE", nullable = false, length = 1)
    private String editPartWoReverse;
    @Column(name = "EDIT_ASSOC_DOCS_WO_REVERSE", nullable = false, length = 1)
    private String editAssocDocsWoReverse;
    @Column(name = "EDIT_WORK_ORDER_WO_REVERSE", nullable = false, length = 1)
    private String editWorkOrderWoReverse;
    @Column(name = "EDIT_FACTORY_WO_REVERSE", nullable = false, length = 1)
    private String editFactoryWoReverse;
    @Column(name = "EDIT_WORK_CENTER_WO_REVERSE", nullable = false, length = 1)
    private String editWorkCenterWoReverse;
    @Column(name = "EDIT_FRACAS_WO_REVERSE", nullable = false, length = 1)
    private String editFracasWoReverse;
    @Column(name = "EDIT_DATE_RESP_REC_WO_REVERSE", nullable = false, length = 1)
    private String editDateRespRecWoReverse;
    @Column(name = "EDIT_DATE_RESP_DUE_WO_REVERSE", nullable = false, length = 1)
    private String editDateRespDueWoReverse;
    @Column(name = "EDIT_DATE_EXTENDED_WO_REVERSE", nullable = false, length = 1)
    private String editDateExtendedWoReverse;
    @Column(name = "EDIT_RSK_PRIORITY_WO_REVERSE", nullable = false, length = 1)
    private String editRskPriorityWoReverse;
    @Column(name = "EDIT_ASSOC_PARTS_WO_REVERSE", nullable = false, length = 1)
    private String editAssocPartsWoReverse;
    @Column(name = "EDIT_CUST_DUE_DATE_WO_REVERSE", nullable = false, length = 1)
    private String editCustDueDateWoReverse;
    @Column(name = "EDIT_DATE_SUB_CUST_WO_REVERSE", nullable = false, length = 1)
    private String editDateSubCustWoReverse;
    @Column(name = "EDIT_PROJ_CONT_WO_REVERSE", nullable = false, length = 1)
    private String editProjContWoReverse;
    @Column(name = "EDIT_POPUP_WO_REVERSE_ID", nullable = false, length = 1)
    private String editPopupWoReverseId;
    @Column(name = "EDIT_CAT_ON_DISCREP_TAB", nullable = false, length = 1)
    private String editCatOnDiscrepTab;
    @Column(name = "EDIT_PROCESS_ON_DISCREP_TAB", nullable = false, length = 1)
    private String editProcessOnDiscrepTab;
    @Column(name = "EDIT_DEF_LOC_ON_DISCREP_TAB", nullable = false, length = 1)
    private String editDefLocOnDiscrepTab;
    @Column(name = "EDIT_DISC_DESC_ON_DISCREP_TAB", nullable = false, length = 1)
    private String editDiscDescOnDiscrepTab;
    @Column(name = "EDIT_POPUP_WO_REVERSE_DISC", nullable = false, length = 1)
    private String editPopupWoReverseDisc;
    @Column(name = "EDIT_CAUSE_ON_CAUSE_TAB", nullable = false, length = 1)
    private String editCauseOnCauseTab;
    @Column(name = "EDIT_CAUSE_DESC_ON_CAUSE_TAB", nullable = false, length = 1)
    private String editCauseDescOnCauseTab;
    @Column(name = "EDIT_RSK_ON_CAUSE_TAB", nullable = false, length = 1)
    private String editRskOnCauseTab;
    @Column(name = "EDIT_RSK_DESC_ON_CAUSE_TAB", nullable = false, length = 1)
    private String editRskDescOnCauseTab;
    @Column(name = "EDIT_POPUP_WO_REVERSE_WCA", nullable = false, length = 1)
    private String editPopupWoReverseWca;
    @Column(name = "EDIT_FLW_COMM_ON_FLW_TAB", nullable = false, length = 1)
    private String editFlwCommOnFlwTab;
    @Column(name = "EDIT_DATE_ACT_DUE_ON_FLW_TAB", nullable = false, length = 1)
    private String editDateActDueOnFlwTab;
    @Column(name = "EDIT_DATE_EFF_ON_FLW_TAB", nullable = false, length = 1)
    private String editDateEffOnFlwTab;
    @Column(name = "EDIT_QTY_EFF_ON_FLW_TAB", nullable = false, length = 1)
    private String editQtyEffOnFlwTab;
    @Column(name = "EDIT_UNIT_EFF_ON_FLW_TAB", nullable = false, length = 1)
    private String editUnitEffOnFlwTab;
    @Column(name = "EDIT_POPUP_WO_REVERSE_FLW", nullable = false, length = 1)
    private String editPopupWoReverseFlw;
    @Column(name = "EDIT_PREV_DESC_ON_CAUSE_TAB", nullable = false, length = 1)
    private String editPrevDescOnCauseTab;
    @Column(name = "CUST_DUE_DATE_VALIDATE", nullable = false, length = 1)
    private String custDueDateValidate;
    @Column(name = "DATE_SUBMIT_TO_CUST_VALIDATE", nullable = false, length = 1)
    private String dateSubmitToCustValidate;
    @Column(name = "CONSOLIDATE_TASK_PLAN", nullable = false, length = 1)
    private String consolidateTaskPlan;
    @Column(name = "DISABLE_TASK_PLAN", nullable = false, length = 1)
    private String disableTaskPlan;
    @Column(name = "ALLOW_TYPE_EDIT_TASK_PLAN_REQ", nullable = false, length = 1)
    private String allowTypeEditTaskPlanReq;
    @Column(name = "USE_PROJECT_TO_PROGRAM", nullable = false, length = 1)
    private String useProjectToProgram;
    @Column(name = "USE_RISK_ASSESSMENT", nullable = false, length = 1)
    private String useRiskAssessment;
    @Column(name = "EDIT_LOCATION_CODE_WO_REVERSE", nullable = false, length = 1)
    private String editLocationCodeWoReverse;
    @Column(name = "ENABLE_APPROVAL_RELATION", nullable = false, length = 1)
    private String enableApprovalRelation;
    @Column(name = "MUST_ENTER_EFFECTIVENESS_TEXT", nullable = false, length = 1)
    private String mustEnterEffectivenessText;
    @Column(name = "CALC_WFL_DUE_WITH_DEF_FLW_DAYS", nullable = false, length = 1)
    private String calcWflDueWithDefFlwDays;
    @Column(name = "SUBTIER_SUPPLIER_VALIDATE", nullable = false, length = 1)
    private String subtierSupplierValidate;
    @Column(name = "STATUS_FOR_TASK_EMAIL", nullable = false, length = 1)
    private String statusForTaskEmail;
    @Column(name = "RISK_PRIORITY_MED_THRES")
    private Long riskPriorityMedThres;
    @Column(name = "RISK_PRIORITY_HIGH_THRES")
    private Long riskPriorityHighThres;
    @Column(name = "RISK_PRIORITY_EXTR_THRES")
    private Long riskPriorityExtrThres;
    @Column(name = "RISK_PRIORITY_LOW_COLOR", length = 7)
    private String riskPriorityLowColor;
    @Column(name = "RISK_PRIORITY_MED_COLOR", length = 7)
    private String riskPriorityMedColor;
    @Column(name = "RISK_PRIORITY_HIGH_COLOR", length = 7)
    private String riskPriorityHighColor;
    @Column(name = "RISK_PRIORITY_EXTR_COLOR", length = 7)
    private String riskPriorityExtrColor;
    @Column(name = "RISK_PRIORITY_LOW_CA_REQ", nullable = false, length = 1)
    private String riskPriorityLowCaReq;
    @Column(name = "RISK_PRIORITY_MED_CA_REQ", nullable = false, length = 1)
    private String riskPriorityMedCaReq;
    @Column(name = "RISK_PRIORITY_HIGH_CA_REQ", nullable = false, length = 1)
    private String riskPriorityHighCaReq;
    @Column(name = "RISK_PRIORITY_EXTR_CA_REQ", nullable = false, length = 1)
    private String riskPriorityExtrCaReq;
    @Column(name = "LIMIT_TASK_PLAN_COMPLETE", nullable = false, length = 1)
    private String limitTaskPlanComplete;
    @Column(name = "REQ_ALL_LINKED_CA_CLS", nullable = false, length = 1)
    private String reqAllLinkedCaCls;
    @Column(name = "ALW_TASK_PLAN_COMPLETE_WO_CA", nullable = false, length = 1)
    private String alwTaskPlanCompleteWoCa;
    @Column(name = "REQ_CLS_CA_FOR_TASK_PLAN_COMP", nullable = false, length = 1)
    private String reqClsCaForTaskPlanComp;
    @Column(name = "TRANSFER_TEXT_FOR_CA", nullable = false, length = 1)
    private String transferTextForCa;
    @Column(name = "USE_RSK_TYPE_TO_CA_TYPE_REL", nullable = false, length = 1)
    private String useRskTypeToCaTypeRel;
    @Column(name = "RISK_EVAL_ACCEPTABLE")
    private Long riskEvalAcceptable;
    @Column(name = "RISK_EVAL_TOLERABLE")
    private Long riskEvalTolerable;
    @Column(name = "RISK_EVAL_UNDESIRABLE")
    private Long riskEvalUndesirable;
    @Column(name = "RISK_EVAL_INTOLERABLE")
    private Long riskEvalIntolerable;
    @Column(name = "RISK_EVAL_RARE")
    private Long riskEvalRare;
    @Column(name = "RISK_EVAL_IMPROBABLE")
    private Long riskEvalImprobable;
    @Column(name = "RISK_EVAL_POSSIBLE")
    private Long riskEvalPossible;
    @Column(name = "RISK_EVAL_PROBABLE")
    private Long riskEvalProbable;
    @Column(name = "RISK_PRIORITY_SPEC_RATIO")
    private Long riskPrioritySpecRatio;
    @Column(name = "USING_CA_TRACE", nullable = false, length = 1)
    private String usingCaTrace;
    @Column(name = "RISK_PRIORITY_LOW_RE_EVAL_REQ", nullable = false, length = 1)
    private String riskPriorityLowReEvalReq;
    @Column(name = "RISK_PRIORITY_MED_RE_EVAL_REQ", nullable = false, length = 1)
    private String riskPriorityMedReEvalReq;
    @Column(name = "RISK_PRIORITY_HIGH_RE_EVAL_REQ", nullable = false, length = 1)
    private String riskPriorityHighReEvalReq;
    @Column(name = "RISK_PRIORITY_EXTR_RE_EVAL_REQ", nullable = false, length = 1)
    private String riskPriorityExtrReEvalReq;
    @Column(name = "REQUIRE_COMMENT_ON_DATE_EXTENDED", nullable = false, length = 1)
    private String requireCommentOnDateExtended;

    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "REV_DATE", length = 7)
    private Date nextRunDate;
    @Column(name = "CUSTOMER_NAME_VALIDATE", nullable = false, length = 1)
    private String customerNameValidate;
    @Column(name = "LOCK_CUSTOMER_NAME", nullable = false, length = 1)
    private String lockCustomerName;

    public String getUsingCaTrace() {
        return usingCaTrace;
    }

    public void setUsingCaTrace(String usingCaTrace) {
        this.usingCaTrace = usingCaTrace;
    }

    public String getCustDueDateValidate() {
        return custDueDateValidate;
    }

    public void setCustDueDateValidate(String custDueDateValidate) {
        this.custDueDateValidate = custDueDateValidate;
    }

    public String getSendTaskEmailApproved() {
        return sendTaskEmailApproved;
    }

    public void setSendTaskEmailApproved(String sendTaskEmailApproved) {
        this.sendTaskEmailApproved = sendTaskEmailApproved;
    }

    public String getDateSubmitToCustValidate() {
        return dateSubmitToCustValidate;
    }

    public void setDateSubmitToCustValidate(String dateSubmitToCustValidate) {
        this.dateSubmitToCustValidate = dateSubmitToCustValidate;
    }

    public String getConsolidateTaskPlan() {
        return consolidateTaskPlan;
    }

    public void setConsolidateTaskPlan(String consolidateTaskPlan) {
        this.consolidateTaskPlan = consolidateTaskPlan;
    }

    public String getCustRskNumberValidate() {
        return custRskNumberValidate;
    }

    public void setCustRskNumberValidate(String custRskNumberValidate) {
        this.custRskNumberValidate = custRskNumberValidate;
    }

    public String getDisableTaskPlan() {
        return disableTaskPlan;
    }

    public void setDisableTaskPlan(String disableTaskPlan) {
        this.disableTaskPlan = disableTaskPlan;
    }

    public String getAllowTypeEditTaskPlanReq() {
        return allowTypeEditTaskPlanReq;
    }

    public void setAllowTypeEditTaskPlanReq(String allowTypeEditTaskPlanReq) {
        this.allowTypeEditTaskPlanReq = allowTypeEditTaskPlanReq;
    }

    public String getUseProjectToProgram() {
        return useProjectToProgram;
    }

    public void setUseProjectToProgram(String useProjectToProgram) {
        this.useProjectToProgram = useProjectToProgram;
    }

    public String getUseRiskAssessment() {
        return useRiskAssessment;
    }

    public void setUseRiskAssessment(String useRiskAssessment) {
        this.useRiskAssessment = useRiskAssessment;
    }

    public String getEditLocationCodeWoReverse() {
        return editLocationCodeWoReverse;
    }

    public void setEditLocationCodeWoReverse(String editLocationCodeWoReverse) {
        this.editLocationCodeWoReverse = editLocationCodeWoReverse;
    }

    public String getEnableApprovalRelation() {
        return enableApprovalRelation;
    }

    public void setEnableApprovalRelation(String enableApprovalRelation) {
        this.enableApprovalRelation = enableApprovalRelation;
    }

    public String getMustEnterEffectivenessText() {
        return mustEnterEffectivenessText;
    }

    public void setMustEnterEffectivenessText(String mustEnterEffectivenessText) {
        this.mustEnterEffectivenessText = mustEnterEffectivenessText;
    }

    public String getCalcWflDueWithDefFlwDays() {
        return calcWflDueWithDefFlwDays;
    }

    public void setCalcWflDueWithDefFlwDays(String calcWflDueWithDefFlwDays) {
        this.calcWflDueWithDefFlwDays = calcWflDueWithDefFlwDays;
    }

    public String getSubtierSupplierValidate() {
        return subtierSupplierValidate;
    }

    public void setSubtierSupplierValidate(String subtierSupplierValidate) {
        this.subtierSupplierValidate = subtierSupplierValidate;
    }

    public String getStatusForTaskEmail() {
        return statusForTaskEmail;
    }

    public void setStatusForTaskEmail(String statusForTaskEmail) {
        this.statusForTaskEmail = statusForTaskEmail;
    }

    public String getEditPrevDescOnCauseTab() {
        return editPrevDescOnCauseTab;
    }

    public void setEditPrevDescOnCauseTab(String editPrevDescOnCauseTab) {
        this.editPrevDescOnCauseTab = editPrevDescOnCauseTab;
    }

    public String getEditRskDescOnCauseTab() {
        return editRskDescOnCauseTab;
    }

    public void setEditRskDescOnCauseTab(String editRskDescOnCauseTab) {
        this.editRskDescOnCauseTab = editRskDescOnCauseTab;
    }

    public String getEditPopupWoReverseWca() {
        return editPopupWoReverseWca;
    }

    public void setEditPopupWoReverseWca(String editPopupWoReverseWca) {
        this.editPopupWoReverseWca = editPopupWoReverseWca;
    }

    public String getEditFlwCommOnFlwTab() {
        return editFlwCommOnFlwTab;
    }

    public void setEditFlwCommOnFlwTab(String editFlwCommOnFlwTab) {
        this.editFlwCommOnFlwTab = editFlwCommOnFlwTab;
    }

    public String getEditDateActDueOnFlwTab() {
        return editDateActDueOnFlwTab;
    }

    public void setEditDateActDueOnFlwTab(String editDateActDueOnFlwTab) {
        this.editDateActDueOnFlwTab = editDateActDueOnFlwTab;
    }

    public String getEditDateEffOnFlwTab() {
        return editDateEffOnFlwTab;
    }

    public void setEditDateEffOnFlwTab(String editDateEffOnFlwTab) {
        this.editDateEffOnFlwTab = editDateEffOnFlwTab;
    }

    public String getEditQtyEffOnFlwTab() {
        return editQtyEffOnFlwTab;
    }

    public void setEditQtyEffOnFlwTab(String editQtyEffOnFlwTab) {
        this.editQtyEffOnFlwTab = editQtyEffOnFlwTab;
    }

    public String getEditUnitEffOnFlwTab() {
        return editUnitEffOnFlwTab;
    }

    public void setEditUnitEffOnFlwTab(String editUnitEffOnFlwTab) {
        this.editUnitEffOnFlwTab = editUnitEffOnFlwTab;
    }

    public String getEditPopupWoReverseFlw() {
        return editPopupWoReverseFlw;
    }

    public void setEditPopupWoReverseFlw(String editPopupWoReverseFlw) {
        this.editPopupWoReverseFlw = editPopupWoReverseFlw;
    }

    public String getEditPartWoReverse() {
        return editPartWoReverse;
    }

    public void setEditPartWoReverse(String editPartWoReverse) {
        this.editPartWoReverse = editPartWoReverse;
    }

    public String getEditAssocDocsWoReverse() {
        return editAssocDocsWoReverse;
    }

    public void setEditAssocDocsWoReverse(String editAssocDocsWoReverse) {
        this.editAssocDocsWoReverse = editAssocDocsWoReverse;
    }

    public String getEditWorkOrderWoReverse() {
        return editWorkOrderWoReverse;
    }

    public void setEditWorkOrderWoReverse(String editWorkOrderWoReverse) {
        this.editWorkOrderWoReverse = editWorkOrderWoReverse;
    }

    public String getEditFactoryWoReverse() {
        return editFactoryWoReverse;
    }

    public void setEditFactoryWoReverse(String editFactoryWoReverse) {
        this.editFactoryWoReverse = editFactoryWoReverse;
    }

    public String getEditWorkCenterWoReverse() {
        return editWorkCenterWoReverse;
    }

    public void setEditWorkCenterWoReverse(String editWorkCenterWoReverse) {
        this.editWorkCenterWoReverse = editWorkCenterWoReverse;
    }

    public String getEditFracasWoReverse() {
        return editFracasWoReverse;
    }

    public void setEditFracasWoReverse(String editFracasWoReverse) {
        this.editFracasWoReverse = editFracasWoReverse;
    }

    public String getEditDateRespRecWoReverse() {
        return editDateRespRecWoReverse;
    }

    public void setEditDateRespRecWoReverse(String editDateRespRecWoReverse) {
        this.editDateRespRecWoReverse = editDateRespRecWoReverse;
    }

    public String getEditDateRespDueWoReverse() {
        return editDateRespDueWoReverse;
    }

    public void setEditDateRespDueWoReverse(String editDateRespDueWoReverse) {
        this.editDateRespDueWoReverse = editDateRespDueWoReverse;
    }

    public String getEditDateExtendedWoReverse() {
        return editDateExtendedWoReverse;
    }

    public void setEditDateExtendedWoReverse(String editDateExtendedWoReverse) {
        this.editDateExtendedWoReverse = editDateExtendedWoReverse;
    }

    public String getFrcDsplyRskPop() {
        return frcDsplyRskPop;
    }

    public void setFrcDsplyRskPop(String frcDsplyRskPop) {
        this.frcDsplyRskPop = frcDsplyRskPop;
    }

    public String getFrcCmpltRskPop() {
        return frcCmpltRskPop;
    }

    public void setFrcCmpltRskPop(String frcCmpltRskPop) {
        this.frcCmpltRskPop = frcCmpltRskPop;
    }

    public String getForceRskDateIdentified() {
        return forceRskDateIdentified;
    }

    public void setForceRskDateIdentified(String forceRskDateIdentified) {
        this.forceRskDateIdentified = forceRskDateIdentified;
    }

    public String getEditRskPriorityWoReverse() {
        return editRskPriorityWoReverse;
    }

    public void setEditRskPriorityWoReverse(String editRskPriorityWoReverse) {
        this.editRskPriorityWoReverse = editRskPriorityWoReverse;
    }

    public String getEditAssocPartsWoReverse() {
        return editAssocPartsWoReverse;
    }

    public void setEditAssocPartsWoReverse(String editAssocPartsWoReverse) {
        this.editAssocPartsWoReverse = editAssocPartsWoReverse;
    }

    public String getEditCustDueDateWoReverse() {
        return editCustDueDateWoReverse;
    }

    public void setEditCustDueDateWoReverse(String editCustDueDateWoReverse) {
        this.editCustDueDateWoReverse = editCustDueDateWoReverse;
    }

    public String getEditDateSubCustWoReverse() {
        return editDateSubCustWoReverse;
    }

    public void setEditDateSubCustWoReverse(String editDateSubCustWoReverse) {
        this.editDateSubCustWoReverse = editDateSubCustWoReverse;
    }

    public String getEditProjContWoReverse() {
        return editProjContWoReverse;
    }

    public void setEditProjContWoReverse(String editProjContWoReverse) {
        this.editProjContWoReverse = editProjContWoReverse;
    }

    public String getEditPopupWoReverseId() {
        return editPopupWoReverseId;
    }

    public void setEditPopupWoReverseId(String editPopupWoReverseId) {
        this.editPopupWoReverseId = editPopupWoReverseId;
    }

    public String getEditCatOnDiscrepTab() {
        return editCatOnDiscrepTab;
    }

    public void setEditCatOnDiscrepTab(String editCatOnDiscrepTab) {
        this.editCatOnDiscrepTab = editCatOnDiscrepTab;
    }

    public String getEditProcessOnDiscrepTab() {
        return editProcessOnDiscrepTab;
    }

    public void setEditProcessOnDiscrepTab(String editProcessOnDiscrepTab) {
        this.editProcessOnDiscrepTab = editProcessOnDiscrepTab;
    }

    public String getEditDefLocOnDiscrepTab() {
        return editDefLocOnDiscrepTab;
    }

    public void setEditDefLocOnDiscrepTab(String editDefLocOnDiscrepTab) {
        this.editDefLocOnDiscrepTab = editDefLocOnDiscrepTab;
    }

    public String getEditDiscDescOnDiscrepTab() {
        return editDiscDescOnDiscrepTab;
    }

    public void setEditDiscDescOnDiscrepTab(String editDiscDescOnDiscrepTab) {
        this.editDiscDescOnDiscrepTab = editDiscDescOnDiscrepTab;
    }

    public String getEditPopupWoReverseDisc() {
        return editPopupWoReverseDisc;
    }

    public void setEditPopupWoReverseDisc(String editPopupWoReverseDisc) {
        this.editPopupWoReverseDisc = editPopupWoReverseDisc;
    }

    public String getEditCauseOnCauseTab() {
        return editCauseOnCauseTab;
    }

    public void setEditCauseOnCauseTab(String editCauseOnCauseTab) {
        this.editCauseOnCauseTab = editCauseOnCauseTab;
    }

    public String getEditCauseDescOnCauseTab() {
        return editCauseDescOnCauseTab;
    }

    public void setEditCauseDescOnCauseTab(String editCauseDescOnCauseTab) {
        this.editCauseDescOnCauseTab = editCauseDescOnCauseTab;
    }

    public String getEditRskOnCauseTab() {
        return editRskOnCauseTab;
    }

    public void setEditRskOnCauseTab(String editRskOnCauseTab) {
        this.editRskOnCauseTab = editRskOnCauseTab;
    }

    public String getEditSummaryWoReverse() {
        return editSummaryWoReverse;
    }

    public void setEditSummaryWoReverse(String editSummaryWoReverse) {
        this.editSummaryWoReverse = editSummaryWoReverse;
    }

    public String getLockLocationFld() {
        return lockLocationFld;
    }

    public void setLockLocationFld(String lockLocationFld) {
        this.lockLocationFld = lockLocationFld;
    }

    public String getEditSupplierWoReverse() {
        return editSupplierWoReverse;
    }

    public void setEditSupplierWoReverse(String editSupplierWoReverse) {
        this.editSupplierWoReverse = editSupplierWoReverse;
    }

    public String getLockHumanFactorCategory() {
        return lockHumanFactorCategory;
    }

    public void setLockHumanFactorCategory(String lockHumanFactorCategory) {
        this.lockHumanFactorCategory = lockHumanFactorCategory;
    }

    public String getValidateHumanFactorCategory() {
        return validateHumanFactorCategory;
    }

    public void setValidateHumanFactorCategory(String validateHumanFactorCategory) {
        this.validateHumanFactorCategory = validateHumanFactorCategory;
    }

    public String getActivateHumanFactor() {
        return activateHumanFactor;
    }

    public void setActivateHumanFactor(String activateHumanFactor) {
        this.activateHumanFactor = activateHumanFactor;
    }

    public String getLockDefLocFld() {
        return lockDefLocFld;
    }

    public void setLockDefLocFld(String lockDefLocFld) {
        this.lockDefLocFld = lockDefLocFld;
    }

    public String getDefLocValidate() {
        return defLocValidate;
    }

    public void setDefLocValidate(String defLocValidate) {
        this.defLocValidate = defLocValidate;
    }

    public String getForceDateActionDue() {
        return forceDateActionDue;
    }

    public void setForceDateActionDue(String forceDateActionDue) {
        this.forceDateActionDue = forceDateActionDue;
    }

    public String getSalesOrdLineNumValidate() {
        return salesOrdLineNumValidate;
    }

    public void setSalesOrdLineNumValidate(String salesOrdLineNumValidate) {
        this.salesOrdLineNumValidate = salesOrdLineNumValidate;
    }

    public String getSalesOrdNumValidate() {
        return salesOrdNumValidate;
    }

    public void setSalesOrdNumValidate(String salesOrdNumValidate) {
        this.salesOrdNumValidate = salesOrdNumValidate;
    }

    public String getQuantityValidate() {
        return quantityValidate;
    }

    public void setQuantityValidate(String quantityValidate) {
        this.quantityValidate = quantityValidate;
    }

    public String getCostValidate() {
        return costValidate;
    }

    public void setCostValidate(String costValidate) {
        this.costValidate = costValidate;
    }

    public String getPartCriticalityValidate() {
        return partCriticalityValidate;
    }

    public void setPartCriticalityValidate(String partCriticalityValidate) {
        this.partCriticalityValidate = partCriticalityValidate;
    }

    public String getLotNumValidate() {
        return lotNumValidate;
    }

    public void setLotNumValidate(String lotNumValidate) {
        this.lotNumValidate = lotNumValidate;
    }



    public String getEnditemSnValidate() {
        return enditemSnValidate;
    }

    public void setEnditemSnValidate(String enditemSnValidate) {
        this.enditemSnValidate = enditemSnValidate;
    }

    public String getDrawingRevValidate() {
        return drawingRevValidate;
    }

    public void setDrawingRevValidate(String drawingRevValidate) {
        this.drawingRevValidate = drawingRevValidate;
    }

    public String getDrawingNumValidate() {
        return drawingNumValidate;
    }

    public void setDrawingNumValidate(String drawingNumValidate) {
        this.drawingNumValidate = drawingNumValidate;
    }

    public String getWoValidate() {
        return woValidate;
    }

    public void setWoValidate(String woValidate) {
        this.woValidate = woValidate;
    }

    public String getSupplierPartValidate() {
        return supplierPartValidate;
    }

    public void setSupplierPartValidate(String supplierPartValidate) {
        this.supplierPartValidate = supplierPartValidate;
    }

    public String getBuyerValidate() {
        return buyerValidate;
    }

    public void setBuyerValidate(String buyerValidate) {
        this.buyerValidate = buyerValidate;
    }

    public String getSiteCodeValidate() {
        return siteCodeValidate;
    }

    public void setSiteCodeValidate(String siteCodeValidate) {
        this.siteCodeValidate = siteCodeValidate;
    }

    public String getManPartNumValidate() {
        return manPartNumValidate;
    }

    public void setManPartNumValidate(String manPartNumValidate) {
        this.manPartNumValidate = manPartNumValidate;
    }

    public String getProductSubGroupValidate() {
        return productSubGroupValidate;
    }

    public void setProductSubGroupValidate(String productSubGroupValidate) {
        this.productSubGroupValidate = productSubGroupValidate;
    }

    public String getProductGroupValidate() {
        return productGroupValidate;
    }

    public void setProductGroupValidate(String productGroupValidate) {
        this.productGroupValidate = productGroupValidate;
    }

    public String getPlannerValidate() {
        return plannerValidate;
    }

    public void setPlannerValidate(String plannerValidate) {
        this.plannerValidate = plannerValidate;
    }

    public String getMslLevelValidate() {
        return mslLevelValidate;
    }

    public void setMslLevelValidate(String mslLevelValidate) {
        this.mslLevelValidate = mslLevelValidate;
    }

    public String getForceCostOfQuality() {
        return forceCostOfQuality;
    }

    public void setForceCostOfQuality(String forceCostOfQuality) {
        this.forceCostOfQuality = forceCostOfQuality;
    }

    public String getProcessValidate() {
        return processValidate;
    }

    public void setProcessValidate(String processValidate) {
        this.processValidate = processValidate;
    }

    public String getCategoryValidate() {
        return categoryValidate;
    }

    public void setCategoryValidate(String categoryValidate) {
        this.categoryValidate = categoryValidate;
    }

    public String getForceNcQty() {
        return forceNcQty;
    }

    public void setForceNcQty(String forceNcQty) {
        this.forceNcQty = forceNcQty;
    }

    public String getForceInspectQty() {
        return forceInspectQty;
    }

    public void setForceInspectQty(String forceInspectQty) {
        this.forceInspectQty = forceInspectQty;
    }

    public String getForceLotQty() {
        return forceLotQty;
    }

    public void setForceLotQty(String forceLotQty) {
        this.forceLotQty = forceLotQty;
    }

    public String getUseRskToDefectLocation() {
        return useRskToDefectLocation;
    }

    public void setUseRskToDefectLocation(String useRskToDefectLocation) {
        this.useRskToDefectLocation = useRskToDefectLocation;
    }

    public String getRequireDateExtendedComment() {
        return requireDateExtendedComment;
    }

    public void setRequireDateExtendedComment(String requireDateExtendedComment) {
        this.requireDateExtendedComment = requireDateExtendedComment;
    }

    public String getPromptDateExtendedComment() {
        return promptDateExtendedComment;
    }

    public void setPromptDateExtendedComment(String promptDateExtendedComment) {
        this.promptDateExtendedComment = promptDateExtendedComment;
    }

    public String getReqFollowupCommentTask() {
        return reqFollowupCommentTask;
    }

    public void setReqFollowupCommentTask(String reqFollowupCommentTask) {
        this.reqFollowupCommentTask = reqFollowupCommentTask;
    }

    public String getReqFollowupComment() {
        return reqFollowupComment;
    }

    public void setReqFollowupComment(String reqFollowupComment) {
        this.reqFollowupComment = reqFollowupComment;
    }

    public String getLockDateCreated() {
        return lockDateCreated;
    }

    public void setLockDateCreated(String lockDateCreated) {
        this.lockDateCreated = lockDateCreated;
    }

    public String getIgnorePredecessor() {
        return ignorePredecessor;
    }

    public void setIgnorePredecessor(String ignorePredecessor) {
        this.ignorePredecessor = ignorePredecessor;
    }

    public String getWorkSupervisorValidate() {
        return workSupervisorValidate;
    }

    public void setWorkSupervisorValidate(String workSupervisorValidate) {
        this.workSupervisorValidate = workSupervisorValidate;
    }

    public String getLockWorkSupervisorFld() {
        return lockWorkSupervisorFld;
    }

    public void setLockWorkSupervisorFld(String lockWorkSupervisorFld) {
        this.lockWorkSupervisorFld = lockWorkSupervisorFld;
    }

    public String getActivateFirstPass() {
        return activateFirstPass;
    }

    public void setActivateFirstPass(String activateFirstPass) {
        this.activateFirstPass = activateFirstPass;
    }

    public String getUseRskTypeToFactory() {
        return useRskTypeToFactory;
    }

    public void setUseRskTypeToFactory(String useRskTypeToFactory) {
        this.useRskTypeToFactory = useRskTypeToFactory;
    }

    public String getUseRskToProcess() {
        return useRskToProcess;
    }

    public void setUseRskToProcess(String useRskToProcess) {
        this.useRskToProcess = useRskToProcess;
    }

    public String getRequireRsknumber() {
        return requireRsknumber;
    }

    public void setRequireRsknumber(String requireRsknumber) {
        this.requireRsknumber = requireRsknumber;
    }

    public String getPriorityRatingValidate() {
        return priorityRatingValidate;
    }

    public void setPriorityRatingValidate(String priorityRatingValidate) {
        this.priorityRatingValidate = priorityRatingValidate;
    }

    public String getAllowPortalViewWoCause() {
        return allowPortalViewWoCause;
    }

    public void setAllowPortalViewWoCause(String allowPortalViewWoCause) {
        this.allowPortalViewWoCause = allowPortalViewWoCause;
    }

    public String getMustEnterContainmentText() {
        return mustEnterContainmentText;
    }

    public void setMustEnterContainmentText(String mustEnterContainmentText) {
        this.mustEnterContainmentText = mustEnterContainmentText;
    }

    public String getMustEnterCauseDesc() {
        return mustEnterCauseDesc;
    }

    public void setMustEnterCauseDesc(String mustEnterCauseDesc) {
        this.mustEnterCauseDesc = mustEnterCauseDesc;
    }

    public String getAllowPopupPrinting() {
        return allowPopupPrinting;
    }

    public void setAllowPopupPrinting(String allowPopupPrinting) {
        this.allowPopupPrinting = allowPopupPrinting;
    }

    public String getEffectiveness() {
        return effectiveness;
    }

    public void setEffectiveness(String effectiveness) {
        this.effectiveness = effectiveness;
    }

    public String getContainment() {
        return containment;
    }

    public void setContainment(String containment) {
        this.containment = containment;
    }

    public String getEmergencyResponse() {
        return emergencyResponse;
    }

    public void setEmergencyResponse(String emergencyResponse) {
        this.emergencyResponse = emergencyResponse;
    }

    public long getTypeIdnPopup() {
        return typeIdnPopup;
    }

    public void setTypeIdnPopup(long typeIdnPopup) {
        this.typeIdnPopup = typeIdnPopup;
    }

    public String getTypeStyle() {
        return typeStyle;
    }

    public void setTypeStyle(String typeStyle) {
        this.typeStyle = typeStyle;
    }

    public String getMustEnterDiscrepancyDesc() {
        return mustEnterDiscrepancyDesc;
    }

    public void setMustEnterDiscrepancyDesc(String mustEnterDiscrepancyDesc) {
        this.mustEnterDiscrepancyDesc = mustEnterDiscrepancyDesc;
    }

    public String getUseDateResponseReceived() {
        return useDateResponseReceived;
    }

    public void setUseDateResponseReceived(String useDateResponseReceived) {
        this.useDateResponseReceived = useDateResponseReceived;
    }

    public String getValidateFracasIdentifier() {
        return validateFracasIdentifier;
    }

    public void setValidateFracasIdentifier(String validateFracasIdentifier) {
        this.validateFracasIdentifier = validateFracasIdentifier;
    }

    public String getLockProcessFld() {
        return lockProcessFld;
    }

    public void setLockProcessFld(String lockProcessFld) {
        this.lockProcessFld = lockProcessFld;
    }

    public String getLockCategoryFld() {
        return lockCategoryFld;
    }

    public void setLockCategoryFld(String lockCategoryFld) {
        this.lockCategoryFld = lockCategoryFld;
    }

    public String getLockWorkCntrFld() {
        return lockWorkCntrFld;
    }

    public void setLockWorkCntrFld(String lockWorkCntrFld) {
        this.lockWorkCntrFld = lockWorkCntrFld;
    }

    public String getWcValidate() {
        return wcValidate;
    }

    public void setWcValidate(String wcValidate) {
        this.wcValidate = wcValidate;
    }

    public String getAppliesToPs() {
        return appliesToPs;
    }

    public void setAppliesToPs(String appliesToPs) {
        this.appliesToPs = appliesToPs;
    }

    public String getFillCatNew() {
        return fillCatNew;
    }

    public void setFillCatNew(String fillCatNew) {
        this.fillCatNew = fillCatNew;
    }

    public String getFillPcNew() {
        return fillPcNew;
    }

    public void setFillPcNew(String fillPcNew) {
        this.fillPcNew = fillPcNew;
    }

    public String getForceProcessDis() {
        return forceProcessDis;
    }

    public void setForceProcessDis(String forceProcessDis) {
        this.forceProcessDis = forceProcessDis;
    }

    public String getMustEnterPaDesc() {
        return mustEnterPaDesc;
    }

    public void setMustEnterPaDesc(String mustEnterPaDesc) {
        this.mustEnterPaDesc = mustEnterPaDesc;
    }

    public String getMustEnterRskDesc() {
        return mustEnterRskDesc;
    }

    public void setMustEnterRskDesc(String mustEnterRskDesc) {
        this.mustEnterRskDesc = mustEnterRskDesc;
    }

    public String getRskTypeClass() {
        return rskTypeClass;
    }

    public void setRskTypeClass(String rskTypeClass) {
        this.rskTypeClass = rskTypeClass;
    }

    public String getWcaAssignmntCc() {
        return wcaAssignmntCc;
    }

    public void setWcaAssignmntCc(String wcaAssignmntCc) {
        this.wcaAssignmntCc = wcaAssignmntCc;
    }

    public String getMustCompleteAssignTo() {
        return mustCompleteAssignTo;
    }

    public void setMustCompleteAssignTo(String mustCompleteAssignTo) {
        this.mustCompleteAssignTo = mustCompleteAssignTo;
    }
    public String getActivateTaskPlanningDis() {
        return activateTaskPlanningDis;
    }

    public void setActivateTaskPlanningDis(String activateTaskPlanningDis) {
        this.activateTaskPlanningDis = activateTaskPlanningDis;
    }

    public String getFillRskWca() {
        return fillRskWca;
    }

    public void setFillRskWca(String fillRskWca) {
        this.fillRskWca = fillRskWca;
    }

    public String getFillCcWca() {
        return fillCcWca;
    }

    public void setFillCcWca(String fillCcWca) {
        this.fillCcWca = fillCcWca;
    }

    public String getLocationValidate() {
        return locationValidate;
    }

    public void setLocationValidate(String locationValidate) {
        this.locationValidate = locationValidate;
    }

    public String getFactryCdValidate() {
        return factryCdValidate;
    }

    public void setFactryCdValidate(String factryCdValidate) {
        this.factryCdValidate = factryCdValidate;
    }

    public String getAutoAssignAuthorWfl() {
        return autoAssignAuthorWfl;
    }

    public void setAutoAssignAuthorWfl(String autoAssignAuthorWfl) {
        this.autoAssignAuthorWfl = autoAssignAuthorWfl;
    }

    public String getUseRskToCategory() {
        return useRskToCategory;
    }

    public void setUseRskToCategory(String useRskToCategory) {
        this.useRskToCategory = useRskToCategory;
    }

    public String getLockRskQtyNc() {
        return lockRskQtyNc;
    }

    public void setLockRskQtyNc(String lockRskQtyNc) {
        this.lockRskQtyNc = lockRskQtyNc;
    }

    public String getLockRskQtyInsp() {
        return lockRskQtyInsp;
    }

    public void setLockRskQtyInsp(String lockRskQtyInsp) {
        this.lockRskQtyInsp = lockRskQtyInsp;
    }

    public String getLockRskLotQty() {
        return lockRskLotQty;
    }

    public void setLockRskLotQty(String lockRskLotQty) {
        this.lockRskLotQty = lockRskLotQty;
    }

    public String getAlwIdentEdit() {
        return alwIdentEdit;
    }

    public void setAlwIdentEdit(String alwIdentEdit) {
        this.alwIdentEdit = alwIdentEdit;
    }

    public String getPrintIdnPopup() {
        return printIdnPopup;
    }

    public void setPrintIdnPopup(String printIdnPopup) {
        this.printIdnPopup = printIdnPopup;
    }

    public String getPrintFlwPopup() {
        return printFlwPopup;
    }

    public void setPrintFlwPopup(String printFlwPopup) {
        this.printFlwPopup = printFlwPopup;
    }

    public String getPrintDisPopup() {
        return printDisPopup;
    }

    public void setPrintDisPopup(String printDisPopup) {
        this.printDisPopup = printDisPopup;
    }

    public String getPrintRskPopup() {
        return printRskPopup;
    }

    public void setPrintRskPopup(String printRskPopup) {
        this.printRskPopup = printRskPopup;
    }

    public String getFrcCmpltIdnPop() {
        return frcCmpltIdnPop;
    }

    public void setFrcCmpltIdnPop(String frcCmpltIdnPop) {
        this.frcCmpltIdnPop = frcCmpltIdnPop;
    }


    public String getFrcDsplyIdnPop() {
        return frcDsplyIdnPop;
    }

    public void setFrcDsplyIdnPop(String frcDsplyIdnPop) {
        this.frcDsplyIdnPop = frcDsplyIdnPop;
    }

    public String getFrcCmpltFlwPop() {
        return frcCmpltFlwPop;
    }

    public void setFrcCmpltFlwPop(String frcCmpltFlwPop) {
        this.frcCmpltFlwPop = frcCmpltFlwPop;
    }

    public String getFrcDsplyFlwPop() {
        return frcDsplyFlwPop;
    }

    public void setFrcDsplyFlwPop(String frcDsplyFlwPop) {
        this.frcDsplyFlwPop = frcDsplyFlwPop;
    }

    public String getFrcCmpltDisPop() {
        return frcCmpltDisPop;
    }

    public void setFrcCmpltDisPop(String frcCmpltDisPop) {
        this.frcCmpltDisPop = frcCmpltDisPop;
    }

    public String getFrcDsplyDisPop() {
        return frcDsplyDisPop;
    }

    public void setFrcDsplyDisPop(String frcDsplyDisPop) {
        this.frcDsplyDisPop = frcDsplyDisPop;
    }

    public String getRskShowRskDesc() {
        return rskShowRskDesc;
    }

    public String getRskShowCcDesc() {
        return rskShowCcDesc;
    }

    public void setRskShowCcDesc(String rskShowCcDesc) {
        this.rskShowCcDesc = rskShowCcDesc;
    }

    public void setRskShowRskDesc(String rskShowRskDesc) {
        this.rskShowRskDesc = rskShowRskDesc;
    }

    public String getEditOwnerWoReverse() {
        return editOwnerWoReverse;
    }

    public void setEditOwnerWoReverse(String editOwnerWoReverse) {
        this.editOwnerWoReverse = editOwnerWoReverse;
    }

    public String getUseRskToCa() {
        return useRskToCa;
    }

    public void setUseRskToCa(String useRskToCa) {
        this.useRskToCa = useRskToCa;
    }

    public String getUseRskToCc() {
        return useRskToCc;
    }

    public void setUseRskToCc(String useRskToCc) {
        this.useRskToCc = useRskToCc;
    }

    public String getLockPriorityFld() {
        return lockPriorityFld;
    }

    public void setLockPriorityFld(String lockPriorityFld) {
        this.lockPriorityFld = lockPriorityFld;
    }

    public long getRskTypePk() {
        return rskTypePk;
    }

    public void setRskTypePk(long rskTypePk) {
        this.rskTypePk = rskTypePk;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public String getTypeDesc() {
        return typeDesc;
    }

    public void setTypeDesc(String typeDesc) {
        this.typeDesc = typeDesc;
    }

    public String getApproveAssignmnt() {
        return approveAssignmnt;
    }

    public void setApproveAssignmnt(String approveAssignmnt) {
        this.approveAssignmnt = approveAssignmnt;
    }

    public String getWaitClsAssignmnt() {
        return waitClsAssignmnt;
    }

    public void setWaitClsAssignmnt(String waitClsAssignmnt) {
        this.waitClsAssignmnt = waitClsAssignmnt;
    }

    public String getAlwVdFromNew() {
        return alwVdFromNew;
    }

    public void setAlwVdFromNew(String alwVdFromNew) {
        this.alwVdFromNew = alwVdFromNew;
    }

    public String getAlwVdFromWp() {
        return alwVdFromWp;
    }

    public void setAlwVdFromWp(String alwVdFromWp) {
        this.alwVdFromWp = alwVdFromWp;
    }

    public String getAlwVdFromWa() {
        return alwVdFromWa;
    }

    public void setAlwVdFromWa(String alwVdFromWa) {
        this.alwVdFromWa = alwVdFromWa;
    }

    public String getAlwVdFromWcl() {
        return alwVdFromWcl;
    }

    public void setAlwVdFromWcl(String alwVdFromWcl) {
        this.alwVdFromWcl = alwVdFromWcl;
    }

    public String getAlwVdFromCls() {
        return alwVdFromCls;
    }

    public void setAlwVdFromCls(String alwVdFromCls) {
        this.alwVdFromCls = alwVdFromCls;
    }

    public String getRestrictTaskCompletion() {
        return restrictTaskCompletion;
    }

    public void setRestrictTaskCompletion(String restrictTaskCompletion) {
        this.restrictTaskCompletion = restrictTaskCompletion;
    }

    public String getEditTaskPlanDateComplete() {
        return editTaskPlanDateComplete;
    }

    public void setEditTaskPlanDateComplete(String editTaskPlanDateComplete) {
        this.editTaskPlanDateComplete = editTaskPlanDateComplete;
    }

    public String getFlwAssignmnt() {
        return flwAssignmnt;
    }

    public void setFlwAssignmnt(String flwAssignmnt) {
        this.flwAssignmnt = flwAssignmnt;
    }

    public String getActivateParallelEmails() {
        return activateParallelEmails;
    }

    public void setActivateParallelEmails(String activateParallelEmails) {
        this.activateParallelEmails = activateParallelEmails;
    }

    public String getRestrictCls() {
        return restrictCls;
    }

    public void setRestrictCls(String restrictCls) {
        this.restrictCls = restrictCls;
    }

    public String getAlwRvrsFromCls() {
        return alwRvrsFromCls;
    }

    public void setAlwRvrsFromCls(String alwRvrsFromCls) {
        this.alwRvrsFromCls = alwRvrsFromCls;
    }

    public String getRvrsCmntPrmpt() {
        return rvrsCmntPrmpt;
    }

    public void setRvrsCmntPrmpt(String rvrsCmntPrmpt) {
        this.rvrsCmntPrmpt = rvrsCmntPrmpt;
    }

    public String getForceReverseComment() {
        return forceReverseComment;
    }

    public void setForceReverseComment(String forceReverseComment) {
        this.forceReverseComment = forceReverseComment;
    }

    public String getReasCmntPrmpt() {
        return reasCmntPrmpt;
    }

    public void setReasCmntPrmpt(String reasCmntPrmpt) {
        this.reasCmntPrmpt = reasCmntPrmpt;
    }

    public String getForceReassignComment() {
        return forceReassignComment;
    }

    public void setForceReassignComment(String forceReassignComment) {
        this.forceReassignComment = forceReassignComment;
    }

    public String getResetEscIfReassign() {
        return resetEscIfReassign;
    }

    public void setResetEscIfReassign(String resetEscIfReassign) {
        this.resetEscIfReassign = resetEscIfReassign;
    }

    public String getLimitReassignToAuthor() {
        return limitReassignToAuthor;
    }

    public void setLimitReassignToAuthor(String limitReassignToAuthor) {
        this.limitReassignToAuthor = limitReassignToAuthor;
    }


    public String getNotifiTempltReassigned() {
        return notifiTempltReassigned;
    }

    public void setNotifiTempltReassigned(String notifiTempltReassigned) {
        this.notifiTempltReassigned = notifiTempltReassigned;
    }

    public Long getEscNotifyNew() {
        return escNotifyNew;
    }

    public void setEscNotifyNew(Long escNotifyNew) {
        this.escNotifyNew = escNotifyNew;
    }

    public Long getEscOverdueNew() {
        return escOverdueNew;
    }

    public void setEscOverdueNew(Long escOverdueNew) {
        this.escOverdueNew = escOverdueNew;
    }

    public Long getEscNotifyWp() {
        return escNotifyWp;
    }

    public void setEscNotifyWp(Long escNotifyWp) {
        this.escNotifyWp = escNotifyWp;
    }

    public Long getEscOverdueWp() {
        return escOverdueWp;
    }

    public void setEscOverdueWp(Long escOverdueWp) {
        this.escOverdueWp = escOverdueWp;
    }

    public Long getEscNotifyWa() {
        return escNotifyWa;
    }

    public void setEscNotifyWa(Long escNotifyWa) {
        this.escNotifyWa = escNotifyWa;
    }

    public Long getEscOverdueWa() {
        return escOverdueWa;
    }

    public void setEscOverdueWa(Long escOverdueWa) {
        this.escOverdueWa = escOverdueWa;
    }

    public Long getEscNotifyWcl() {
        return escNotifyWcl;
    }

    public void setEscNotifyWcl(Long escNotifyWcl) {
        this.escNotifyWcl = escNotifyWcl;
    }

    public Long getEscOverdueWcl() {
        return escOverdueWcl;
    }

    public void setEscOverdueWcl(Long escOverdueWcl) {
        this.escOverdueWcl = escOverdueWcl;
    }

    public String getNotifiTempltWarnUser() {
        return notifiTempltWarnUser;
    }

    public void setNotifiTempltWarnUser(String notifiTempltWarnUser) {
        this.notifiTempltWarnUser = notifiTempltWarnUser;
    }

    public String getNotifiTempltEscalation() {
        return notifiTempltEscalation;
    }

    public void setNotifiTempltEscalation(String notifiTempltEscalation) {
        this.notifiTempltEscalation = notifiTempltEscalation;
    }

    public String getReqTaskActionDueDate() {
        return reqTaskActionDueDate;
    }

    public void setReqTaskActionDueDate(String reqTaskActionDueDate) {
        this.reqTaskActionDueDate = reqTaskActionDueDate;
    }

    public String getSendTaskEmailAssigned() {
        return sendTaskEmailAssigned;
    }

    public void setSendTaskEmailAssigned(String sendTaskEmailAssigned) {
        this.sendTaskEmailAssigned = sendTaskEmailAssigned;
    }

    public String getSendTaskEmailPrior() {
        return sendTaskEmailPrior;
    }

    public void setSendTaskEmailPrior(String sendTaskEmailPrior) {
        this.sendTaskEmailPrior = sendTaskEmailPrior;
    }

    public String getNotifiTempltTaskCompleted() {
        return notifiTempltTaskCompleted;
    }

    public void setNotifiTempltTaskCompleted(String notifiTempltTaskCompleted) {
        this.notifiTempltTaskCompleted = notifiTempltTaskCompleted;
    }

    public Long getCommentsMtsn() {
        return commentsMtsn;
    }

    public void setCommentsMtsn(Long commentsMtsn) {
        this.commentsMtsn = commentsMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getForceRskSummary() {
        return forceRskSummary;
    }

    public void setForceRskSummary(String forceRskSummary) {
        this.forceRskSummary = forceRskSummary;
    }

    public String getLockSupplierFld() {
        return lockSupplierFld;
    }

    public void setLockSupplierFld(String lockSupplierFld) {
        this.lockSupplierFld = lockSupplierFld;
    }

    public String getLockPnFld() {
        return lockPnFld;
    }

    public void setLockPnFld(String lockPnFld) {
        this.lockPnFld = lockPnFld;
    }

    public String getLockContractFld() {
        return lockContractFld;
    }

    public void setLockContractFld(String lockContractFld) {
        this.lockContractFld = lockContractFld;
    }

    public String getLockProjectFld() {
        return lockProjectFld;
    }

    public void setLockProjectFld(String lockProjectFld) {
        this.lockProjectFld = lockProjectFld;
    }

    public String getLockPoFld() {
        return lockPoFld;
    }

    public void setLockPoFld(String lockPoFld) {
        this.lockPoFld = lockPoFld;
    }

    public String getLockPlannerFld() {
        return lockPlannerFld;
    }

    public void setLockPlannerFld(String lockPlannerFld) {
        this.lockPlannerFld = lockPlannerFld;
    }

    public String getLockProgramFld() {
        return lockProgramFld;
    }

    public void setLockProgramFld(String lockProgramFld) {
        this.lockProgramFld = lockProgramFld;
    }

    public String getLockCustomerNumber() {
        return lockCustomerNumber;
    }

    public void setLockCustomerNumber(String lockCustomerNumber) {
        this.lockCustomerNumber = lockCustomerNumber;
    }

    public String getLockPoLineFld() {
        return lockPoLineFld;
    }

    public void setLockPoLineFld(String lockPoLineFld) {
        this.lockPoLineFld = lockPoLineFld;
    }

    public String getLockSiteCode() {
        return lockSiteCode;
    }

    public void setLockSiteCode(String lockSiteCode) {
        this.lockSiteCode = lockSiteCode;
    }

    public String getLockBuyerFld() {
        return lockBuyerFld;
    }

    public void setLockBuyerFld(String lockBuyerFld) {
        this.lockBuyerFld = lockBuyerFld;
    }

    public String getPoNumberValidate() {
        return poNumberValidate;
    }

    public void setPoNumberValidate(String poNumberValidate) {
        this.poNumberValidate = poNumberValidate;
    }

    public String getSnValidate() {
        return snValidate;
    }

    public void setSnValidate(String snValidate) {
        this.snValidate = snValidate;
    }

    public String getPnValidate() {
        return pnValidate;
    }

    public void setPnValidate(String pnValidate) {
        this.pnValidate = pnValidate;
    }

    public String getContractValidate() {
        return contractValidate;
    }

    public void setContractValidate(String contractValidate) {
        this.contractValidate = contractValidate;
    }

    public String getProjectValidate() {
        return projectValidate;
    }

    public void setProjectValidate(String projectValidate) {
        this.projectValidate = projectValidate;
    }

    public String getCustomerNumberValidate() {
        return customerNumberValidate;
    }

    public void setCustomerNumberValidate(String customerNumberValidate) {
        this.customerNumberValidate = customerNumberValidate;
    }

    public String getProgramValidate() {
        return programValidate;
    }

    public void setProgramValidate(String programValidate) {
        this.programValidate = programValidate;
    }

    public String getOwnerValidate() {
        return ownerValidate;
    }

    public void setOwnerValidate(String ownerValidate) {
        this.ownerValidate = ownerValidate;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Long getTypeOrder() {
        return typeOrder;
    }

    public void setTypeOrder(Long typeOrder) {
        this.typeOrder = typeOrder;
    }

    public String getAutoAssignAuthorWa() {
        return autoAssignAuthorWa;
    }

    public void setAutoAssignAuthorWa(String autoAssignAuthorWa) {
        this.autoAssignAuthorWa = autoAssignAuthorWa;
    }

    public String getAutoAssignAuthorWcl() {
        return autoAssignAuthorWcl;
    }

    public void setAutoAssignAuthorWcl(String autoAssignAuthorWcl) {
        this.autoAssignAuthorWcl = autoAssignAuthorWcl;
    }

    public String getUseEmailForRsk() {
        return useEmailForRsk;
    }

    public void setUseEmailForRsk(String useEmailForRsk) {
        this.useEmailForRsk = useEmailForRsk;
    }

    public String getUseRskToStdText() {
        return useRskToStdText;
    }

    public void setUseRskToStdText(String useRskToStdText) {
        this.useRskToStdText = useRskToStdText;
    }

    public Date getNextRunDate() {
        return nextRunDate;
    }

    public void setNextRunDate(Date nextRunDate) {
        this.nextRunDate = nextRunDate;
    }

    public String getAlwVdFromWfl() {
        return alwVdFromWfl;
    }

    public void setAlwVdFromWfl(String alwVdFromWfl) {
        this.alwVdFromWfl = alwVdFromWfl;
    }

    public String getAllowRskInSrRpt() {
        return allowRskInSrRpt;
    }

    public void setAllowRskInSrRpt(String allowRskInSrRpt) {
        this.allowRskInSrRpt = allowRskInSrRpt;
    }

    public String getCalcRespWWrkday() {
        return calcRespWWrkday;
    }

    public void setCalcRespWWrkday(String calcRespWWrkday) {
        this.calcRespWWrkday = calcRespWWrkday;
    }

    public String getAppliesToSr() {
        return appliesToSr;
    }

    public void setAppliesToSr(String appliesToSr) {
        this.appliesToSr = appliesToSr;
    }

    public Long getRiskPriorityMedThres() {
        return riskPriorityMedThres;
    }

    public void setRiskPriorityMedThres(Long riskPriorityMedThres) {
        this.riskPriorityMedThres = riskPriorityMedThres;
    }

    public Long getRiskPriorityHighThres() {
        return riskPriorityHighThres;
    }

    public void setRiskPriorityHighThres(Long riskPriorityHighThres) {
        this.riskPriorityHighThres = riskPriorityHighThres;
    }

    public Long getRiskPriorityExtrThres() {
        return riskPriorityExtrThres;
    }

    public void setRiskPriorityExtrThres(Long riskPriorityExtrThres) {
        this.riskPriorityExtrThres = riskPriorityExtrThres;
    }

    public String getRiskPriorityLowColor() {
        return riskPriorityLowColor;
    }

    public void setRiskPriorityLowColor(String riskPriorityLowColor) {
        this.riskPriorityLowColor = riskPriorityLowColor;
    }

    public String getRiskPriorityMedColor() {
        return riskPriorityMedColor;
    }

    public void setRiskPriorityMedColor(String riskPriorityMedColor) {
        this.riskPriorityMedColor = riskPriorityMedColor;
    }

    public String getRiskPriorityHighColor() {
        return riskPriorityHighColor;
    }

    public void setRiskPriorityHighColor(String riskPriorityHighColor) {
        this.riskPriorityHighColor = riskPriorityHighColor;
    }

    public String getRiskPriorityExtrColor() {
        return riskPriorityExtrColor;
    }

    public void setRiskPriorityExtrColor(String riskPriorityExtrColor) {
        this.riskPriorityExtrColor = riskPriorityExtrColor;
    }

    public String getRiskPriorityLowCaReq() {
        return riskPriorityLowCaReq;
    }

    public void setRiskPriorityLowCaReq(String riskPriorityLowCaReq) {
        this.riskPriorityLowCaReq = riskPriorityLowCaReq;
    }

    public String getRiskPriorityMedCaReq() {
        return riskPriorityMedCaReq;
    }

    public void setRiskPriorityMedCaReq(String riskPriorityMedCaReq) {
        this.riskPriorityMedCaReq = riskPriorityMedCaReq;
    }

    public String getRiskPriorityHighCaReq() {
        return riskPriorityHighCaReq;
    }

    public void setRiskPriorityHighCaReq(String riskPriorityHighCaReq) {
        this.riskPriorityHighCaReq = riskPriorityHighCaReq;
    }

    public String getRiskPriorityExtrCaReq() {
        return riskPriorityExtrCaReq;
    }

    public void setRiskPriorityExtrCaReq(String riskPriorityExtrCaReq) {
        this.riskPriorityExtrCaReq = riskPriorityExtrCaReq;
    }

    public String getLimitTaskPlanComplete() {
        return limitTaskPlanComplete;
    }

    public void setLimitTaskPlanComplete(String limitTaskPlanComplete) {
        this.limitTaskPlanComplete = limitTaskPlanComplete;
    }

    public String getReqAllLinkedCaCls() {
        return reqAllLinkedCaCls;
    }

    public void setReqAllLinkedCaCls(String reqAllLinkedCaCls) {
        this.reqAllLinkedCaCls = reqAllLinkedCaCls;
    }

    public String getAlwTaskPlanCompleteWoCa() {
        return alwTaskPlanCompleteWoCa;
    }

    public void setAlwTaskPlanCompleteWoCa(String alwTaskPlanCompleteWoCa) {
        this.alwTaskPlanCompleteWoCa = alwTaskPlanCompleteWoCa;
    }

    public String getReqClsCaForTaskPlanComp() {
        return reqClsCaForTaskPlanComp;
    }

    public void setReqClsCaForTaskPlanComp(String reqClsCaForTaskPlanComp) {
        this.reqClsCaForTaskPlanComp = reqClsCaForTaskPlanComp;
    }

    public String getTransferTextForCa() {
        return transferTextForCa;
    }

    public void setTransferTextForCa(String transferTextForCa) {
        this.transferTextForCa = transferTextForCa;
    }

    public String getUseRskTypeToCaTypeRel() {
        return useRskTypeToCaTypeRel;
    }

    public void setUseRskTypeToCaTypeRel(String useRskTypeToCaTypeRel) {
        this.useRskTypeToCaTypeRel = useRskTypeToCaTypeRel;
    }

    public Long getRiskEvalAcceptable() {
        return riskEvalAcceptable;
    }

    public void setRiskEvalAcceptable(Long riskEvalAcceptable) {
        this.riskEvalAcceptable = riskEvalAcceptable;
    }

    public Long getRiskEvalTolerable() {
        return riskEvalTolerable;
    }

    public void setRiskEvalTolerable(Long riskEvalTolerable) {
        this.riskEvalTolerable = riskEvalTolerable;
    }

    public Long getRiskEvalUndesirable() {
        return riskEvalUndesirable;
    }

    public void setRiskEvalUndesirable(Long riskEvalUndesirable) {
        this.riskEvalUndesirable = riskEvalUndesirable;
    }

    public Long getRiskEvalIntolerable() {
        return riskEvalIntolerable;
    }

    public void setRiskEvalIntolerable(Long riskEvalIntolerable) {
        this.riskEvalIntolerable = riskEvalIntolerable;
    }

    public Long getRiskEvalRare() {
        return riskEvalRare;
    }

    public void setRiskEvalRare(Long riskEvalRare) {
        this.riskEvalRare = riskEvalRare;
    }

    public Long getRiskEvalImprobable() {
        return riskEvalImprobable;
    }

    public void setRiskEvalImprobable(Long riskEvalImprobable) {
        this.riskEvalImprobable = riskEvalImprobable;
    }

    public Long getRiskEvalPossible() {
        return riskEvalPossible;
    }

    public void setRiskEvalPossible(Long riskEvalPossible) {
        this.riskEvalPossible = riskEvalPossible;
    }

    public Long getRiskEvalProbable() {
        return riskEvalProbable;
    }

    public void setRiskEvalProbable(Long riskEvalProbable) {
        this.riskEvalProbable = riskEvalProbable;
    }

    public Long getRiskPrioritySpecRatio() {
        return riskPrioritySpecRatio;
    }

    public void setRiskPrioritySpecRatio(Long riskPrioritySpecRatio) {
        this.riskPrioritySpecRatio = riskPrioritySpecRatio;
    }

    public String getRiskPriorityLowReEvalReq() {
        return riskPriorityLowReEvalReq;
    }

    public void setRiskPriorityLowReEvalReq(String riskPriorityLowReEvalReq) {
        this.riskPriorityLowReEvalReq = riskPriorityLowReEvalReq;
    }

    public String getRiskPriorityMedReEvalReq() {
        return riskPriorityMedReEvalReq;
    }

    public void setRiskPriorityMedReEvalReq(String riskPriorityMedReEvalReq) {
        this.riskPriorityMedReEvalReq = riskPriorityMedReEvalReq;
    }

    public String getRiskPriorityHighReEvalReq() {
        return riskPriorityHighReEvalReq;
    }

    public void setRiskPriorityHighReEvalReq(String riskPriorityHighReEvalReq) {
        this.riskPriorityHighReEvalReq = riskPriorityHighReEvalReq;
    }

    public String getRiskPriorityExtrReEvalReq() {
        return riskPriorityExtrReEvalReq;
    }

    public void setRiskPriorityExtrReEvalReq(String riskPriorityExtrReEvalReq) {
        this.riskPriorityExtrReEvalReq = riskPriorityExtrReEvalReq;
    }

    public String getRecordBusinessUnitKey() {
        return type + '-' + businessUnit;
    }

    public String getRequireCommentOnDateExtended() {
        return requireCommentOnDateExtended;
    }

    public void setRequireCommentOnDateExtended(String requireCommentOnDateExtended) {
        this.requireCommentOnDateExtended = requireCommentOnDateExtended;
    }

    public String getCustomerNameValidate() {
        return customerNameValidate;
    }

    public void setCustomerNameValidate(String customerNameValidate) {
        this.customerNameValidate = customerNameValidate;
    }

    public String getLockCustomerName() {
        return lockCustomerName;
    }

    public void setLockCustomerName(String lockCustomerName) {
        this.lockCustomerName = lockCustomerName;
    }
}