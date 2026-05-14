// LINT_TAG 57B4E2CC6FCC02C5AA6CCB95616048BE595072393F7D886D8583973A8E5C914D
package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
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
@Table(name = "CM_TYPE_HIST")
public class CmTypeHist extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CM_TYPE_HIST_PK")
    private long cmTypeHistPk;
    @Column(name = "CM_TYPE_PK", nullable = false)
    private long cmTypePk;
    @Column(name = "TYPE_REV", nullable = false)
    private long typeRev;
    @Column(name = "TYPE_ORDER")
    private Long typeOrder;
    @Column(name = "DEFAULT_DATE_DUE")
    private Long defaultDateDue;
    @Column(name = "TYPE", nullable = false, length = 4)
    private String type;
    @Column(name = "TYPE_DESC", length = 30)
    private String typeDesc;
    @Column(name = "CM_STYLE", nullable = false, length = 50)
    private String cmStyle;
    @Column(name = "AUTO_ASSIGN_AUTHOR_WCL", nullable = false, length = 1)
    private String autoAssignAuthorWcl;
    @Column(name = "AUTO_ASSIGN_AUTHOR_WA", nullable = false, length = 1)
    private String autoAssignAuthorWa;
    @Column(name = "ACTIVATE_PARALLEL_EMAILS", nullable = false, length = 1)
    private String activateParallelEmails;
    @Column(name = "RESTRICT_TASK_COMPLETION", nullable = false, length = 1)
    private String restrictTaskCompletion;
    @Column(name = "EDIT_TASK_PLAN_DATE_COMPLETE", nullable = false, length = 1)
    private String editTaskPlanDateComplete;
    @Column(name = "LOGIN_APPR_WP_ASSIGNEE", length = 8)
    private String loginApprWpAssignee;
    @Column(name = "LOGIN_APPR_WP_CC_EMAIL", length = 8)
    private String loginApprWpCcEmail;
    @Column(name = "LOGIN_APPR_WP_PRI_INTER_CONT", nullable = false, length = 1)
    private String loginApprWpPriInterCont;
    @Column(name = "LOGIN_APPR_WCL_ASSIGNEE", length = 8)
    private String loginApprWclAssignee;
    @Column(name = "LOGIN_APPR_WCL_CC_EMAIL", length = 8)
    private String loginApprWclCcEmail;
    @Column(name = "LOGIN_APPR_WCL_PRI_INTER_CONT", nullable = false, length = 1)
    private String loginApprWclPriInterCont;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;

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
    @Column(name = "NOTIFI_TEMPLT_WARN_USER", length = 100)
    private String notifiTempltWarnUser;
    @Column(name = "NOTIFI_TEMPLT_ESCALATION", length = 100)
    private String notifiTempltEscalation;
    @Column(name = "REQ_TASK_ACTION_DUE_DATE", nullable = false, length = 1)
    private String reqTaskActionDueDate;
    @Column(name = "SEND_TASK_EMAIL_ASSIGNED", nullable = false, length = 1)
    private String sendTaskEmailAssigned;
    @Column(name = "SEND_TASK_EMAIL_APPROVED", nullable = false, length = 1)
    private String sendTaskEmailApproved;
    @Column(name = "SEND_TASK_EMAIL_PRIOR", nullable = false, length = 1)
    private String sendTaskEmailPrior;
    @Column(name = "USE_EMAIL_FOR_CM", nullable = false, length = 1)
    private String useEmailForCm;
    @Column(name = "NOTIFI_TEMPLT_TASK_COMPLETED", length = 100)
    private String notifiTempltTaskCompleted;
    @Column(name = "NOTIFI_TEMPLT_ASSIGNED", length = 100)
    private String notiTempltAssigned;
    @Column(name = "NOTIFI_TEMPLT_REASSIGNED", length = 100)
    private String notifiTempltReassigned;
    @Column(name = "SEND_EMAIL_REASSIGNED", nullable = false, length = 1)
    private String sendEmailReassigned;
    @Column(name = "REQUIRE_COMMENT_ON_DATE_EXTENDED", nullable = false, length = 1)
    private String requireCommentOnDateExtended;

    //comments
    @Column(name = "COMMENTS_MTSN")
    private Long commentsMtsn;
    @Column(name = "ATTACHMENT_GRP", nullable = false)
    private long attachmentGrp;

    // UI Configuration - Identification
    @Column(name = "FORCE_CM_SUMMARY", nullable = false, length = 1)
    private String forceCmSummary;
    @Column(name = "SN_VALIDATE", nullable = false, length = 1)
    private String snValidate;
    @Column(name = "PN_VALIDATE", nullable = false, length = 1)
    private String pnValidate;
    @Column(name = "CONTRACT_VALIDATE", nullable = false, length = 1)
    private String contractValidate;
    @Column(name = "PROJECT_VALIDATE", nullable = false, length = 1)
    private String projectValidate;
    @Column(name = "PO_NUMBER_VALIDATE", nullable = false, length = 1)
    private String poNumberValidate;
    @Column(name = "PROGRAM_VALIDATE", nullable = false, length = 1)
    private String programValidate;
    @Column(name = "CUSTOMER_NUMBER_VALIDATE", nullable = false, length = 1)
    private String customerNumberValidate;

    // Integration
    @Column(name = "REQ_LINKED_CA_CLS_BEF_COMP_CM", nullable = false, length = 1)
    private String reqlinkedCaClsBefCompCm;
    @Column(name = "TRANSFER_TEXT_GEN_CA", nullable = false, length = 1)
    private String transferTextGenCA;
    @Column(name = "USE_CM_TYPE_TO_CA_TYPE_REL", nullable = false, length = 1)
    private String useCmTypeToCaTypeRel;
    @Column(name = "USING_CA_TRACE", nullable = false, length = 1)
    private String usingCaTrace;
    // Validation
    @Column(name = "REQ_CATEGORY_CODE", nullable = false, length = 1)
    private String reqCategoryCode;
    @Column(name = "REQ_CHANGE_CLASSIFICATION", nullable = false, length = 1)
    private String reqChangeClassification;
    @Column(name = "REQ_CHANGE_DESC", nullable = false, length = 1)
    private String reqChangeDesc;
    @Column(name = "REQ_CHANGE_EFFECTIVITY", nullable = false, length = 1)
    private String reqChangeEffectivity;
    @Column(name = "REQ_CHANGE_PRIORITY", nullable = false, length = 1)
    private String reqChangePriority;
    @Column(name = "REQ_REASON_FOR_CHANGE", nullable = false, length = 1)
    private String reqReasonForChange;
    // Void / Revision / Reassingment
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

    // missing not nullable fields in DB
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
    @Column(name = "OWNER_VALIDATE", nullable = false, length = 1)
    private String ownerValidate;
    @Column(name = "FORCE_CHANGE_DISPOSITION", nullable = false, length = 1)
    private String forceChangeDisposition;
    @Column(name = "FLOW_OVER_SUPPLIER", nullable = false, length = 1)
    private String flowOverSupplier;
    @Column(name = "FLOW_OVER_PART_NUMBER", nullable = false, length = 1)
    private String flowOverPartNumber;
    @Column(name = "FLOW_OVER_CONTRACT", nullable = false, length = 1)
    private String flowOverContract;
    @Column(name = "FLOW_OVER_PROJECT", nullable = false, length = 1)
    private String flowOverProject;
    @Column(name = "FLOW_OVER_PO_NUMBER", nullable = false, length = 1)
    private String flowOverPoNumber;
    @Column(name = "FLOW_OVER_PRODUCT_GROUP", nullable = false, length = 1)
    private String flowOverProductGroup;
    @Column(name = "FLOW_OVER_PROGRAM_CODE", nullable = false, length = 1)
    private String flowOverProgramCode;
    @Column(name = "FLOW_OVER_PLANNER", nullable = false, length = 1)
    private String flowOverPlanner;
    @Column(name = "FLOW_OVER_CUSTOMER", nullable = false, length = 1)
    private String flowOverCustomer;
    @Column(name = "FLOW_OVER_PRODUCT_SUB_GROUP", nullable = false, length = 1)
    private String flowOverProductSubGroup;
    @Column(name = "FLOW_OVER_MANUFACTURER_PART_NUMBER", nullable = false, length = 1)
    private String flowOverManufacturerPartNumber;
    @Column(name = "FLOW_OVER_PART_CRITICALITY", nullable = false, length = 1)
    private String flowOverPartCriticality;
    @Column(name = "FLOW_OVER_SALES_ORDER_NUMBER", nullable = false, length = 1)
    private String flowOverSalesOrderNumber;
    @Column(name = "FLOW_OVER_SALES_ORDER_LINE_NUMBER", nullable = false, length = 1)
    private String flowOverSalesOrderLineNumber;
    @Column(name = "FLOW_OVER_SITE_CODE", nullable = false, length = 1)
    private String flowOverSiteCode;
    @Column(name = "FLOW_OVER_BUYER", nullable = false, length = 1)
    private String flowOverBuyer;
    @Column(name = "FLOW_OVER_PRIORITY", nullable = false, length = 1)
    private String flowOverPriority;
    @Column(name = "FLOW_OVER_RELEASE_NUMBER", nullable = false, length = 1)
    private String flowOverReleaseNumber;
    @Column(name = "FLOW_OVER_PART_REVISION", nullable = false, length = 1)
    private String flowOverPartRevision;
    @Column(name = "FLOW_OVER_COMMODITY_CODE", nullable = false, length = 1)
    private String flowOverCommodityCode;
    @Column(name = "FLOW_OVER_SUMMARY", nullable = false, length = 1)
    private String flowOverSummary;
    @Column(name = "FLOW_OVER_END_USE_PART_MODEL_NUMBER", nullable = false, length = 1)
    private String flowOverEndUsePartModelNumber;
    @Column(name = "FLOW_OVER_PART_DESCRIPTION", nullable = false, length = 1)
    private String flowOverPartDescription;
    @Column(name = "FLOW_OVER_PO_LINE_NUMBER", nullable = false, length = 1)
    private String flowOverPoLineNumber;
    @Column(name = "FLOW_OVER_CHANGE_DESCRIPTION", nullable = false, length = 1)
    private String flowOverChangeDescription;


    @Column(name = "VALIDATE_ASSIGNED_TO_DUE_DATE_WP", nullable = false, length = 1)
    private String validateAssignedToDueDateWp;
    @Column(name = "CUSTOMER_NAME_VALIDATE", length = 1)
    private String customerNameValidate;
    @Column(name = "LOCK_CUSTOMER_NAME", nullable = false, length = 1)
    private String lockCustomerName;

    public CmTypeHist() {
    }

    public long getCmTypeHistPk() {
        return cmTypeHistPk;
    }

    public void setCmTypeHistPk(long cmTypeHistPk) {
        this.cmTypeHistPk = cmTypeHistPk;
    }

    public long getCmTypePk() {
        return cmTypePk;
    }

    public void setCmTypePk(long cmTypePk) {
        this.cmTypePk = cmTypePk;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public Long getTypeOrder() {
        return typeOrder;
    }

    public void setTypeOrder(Long typeOrder) {
        this.typeOrder = typeOrder;
    }

    public Long getDefaultDateDue() {
        return defaultDateDue;
    }

    public void setDefaultDateDue(Long defaultDateDue) {
        this.defaultDateDue = defaultDateDue;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getTypeDesc() {
        return typeDesc;
    }

    public void setTypeDesc(String typeDesc) {
        this.typeDesc = typeDesc;
    }

    public String getCmStyle() {
        return cmStyle;
    }

    public void setCmStyle(String cmStyle) {
        this.cmStyle = cmStyle;
    }

    public String getAutoAssignAuthorWcl() {
        return autoAssignAuthorWcl;
    }

    public void setAutoAssignAuthorWcl(String autoAssignAuthorWcl) {
        this.autoAssignAuthorWcl = autoAssignAuthorWcl;
    }

    public String getAutoAssignAuthorWa() {
        return autoAssignAuthorWa;
    }

    public void setAutoAssignAuthorWa(String autoAssignAuthorWa) {
        this.autoAssignAuthorWa = autoAssignAuthorWa;
    }

    public String getActivateParallelEmails() {
        return activateParallelEmails;
    }

    public void setActivateParallelEmails(String activateParallelEmails) {
        this.activateParallelEmails = activateParallelEmails;
    }

    public String getEditTaskPlanDateComplete() {
        return editTaskPlanDateComplete;
    }

    public String getRestrictTaskCompletion() {
        return restrictTaskCompletion;
    }

    public void setRestrictTaskCompletion(String restrictTaskCompletion) {
        this.restrictTaskCompletion = restrictTaskCompletion;
    }

    public void setEditTaskPlanDateComplete(String editTaskPlanDateComplete) {
        this.editTaskPlanDateComplete = editTaskPlanDateComplete;
    }

    public String getLoginApprWpAssignee() {
        return loginApprWpAssignee;
    }

    public void setLoginApprWpAssignee(String loginApprWpAssignee) {
        this.loginApprWpAssignee = loginApprWpAssignee;
    }

    public String getLoginApprWpCcEmail() {
        return loginApprWpCcEmail;
    }

    public void setLoginApprWpCcEmail(String loginApprWpCcEmail) {
        this.loginApprWpCcEmail = loginApprWpCcEmail;
    }

    public String getLoginApprWpPriInterCont() {
        return loginApprWpPriInterCont;
    }

    public void setLoginApprWpPriInterCont(String loginApprWpPriInterCont) {
        this.loginApprWpPriInterCont = loginApprWpPriInterCont;
    }

    public String getLoginApprWclAssignee() {
        return loginApprWclAssignee;
    }

    public void setLoginApprWclAssignee(String loginApprWclAssignee) {
        this.loginApprWclAssignee = loginApprWclAssignee;
    }

    public String getLoginApprWclCcEmail() {
        return loginApprWclCcEmail;
    }

    public void setLoginApprWclCcEmail(String loginApprWclCcEmail) {
        this.loginApprWclCcEmail = loginApprWclCcEmail;
    }

    public String getLoginApprWclPriInterCont() {
        return loginApprWclPriInterCont;
    }

    public void setLoginApprWclPriInterCont(String loginApprWclPriInterCont) {
        this.loginApprWclPriInterCont = loginApprWclPriInterCont;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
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

    public String getForceCmSummary() {
        return forceCmSummary;
    }

    public void setForceCmSummary(String forceCmSummary) {
        this.forceCmSummary = forceCmSummary;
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

    public String getPoNumberValidate() {
        return poNumberValidate;
    }

    public void setPoNumberValidate(String poNumberValidate) {
        this.poNumberValidate = poNumberValidate;
    }

    public String getProgramValidate() {
        return programValidate;
    }

    public void setProgramValidate(String programValidate) {
        this.programValidate = programValidate;
    }

    public String getCustomerNumberValidate() {
        return customerNumberValidate;
    }

    public void setCustomerNumberValidate(String customerNumberValidate) {
        this.customerNumberValidate = customerNumberValidate;
    }

    public String getReqlinkedCaClsBefCompCm() {
        return reqlinkedCaClsBefCompCm;
    }

    public void setReqlinkedCaClsBefCompCm(String reqlinkedCaClsBefCompCm) {
        this.reqlinkedCaClsBefCompCm = reqlinkedCaClsBefCompCm;
    }

    public String getTransferTextGenCA() {
        return transferTextGenCA;
    }

    public void setTransferTextGenCA(String transferTextGenCA) {
        this.transferTextGenCA = transferTextGenCA;
    }

    public String getUseCmTypeToCaTypeRel() {
        return useCmTypeToCaTypeRel;
    }

    public void setUseCmTypeToCaTypeRel(String useCmTypeToCaTypeRel) {
        this.useCmTypeToCaTypeRel = useCmTypeToCaTypeRel;
    }

    public String getReqCategoryCode() {
        return reqCategoryCode;
    }

    public void setReqCategoryCode(String reqCategoryCode) {
        this.reqCategoryCode = reqCategoryCode;
    }

    public String getReqChangeClassification() {
        return reqChangeClassification;
    }

    public void setReqChangeClassification(String reqChangeClassification) {
        this.reqChangeClassification = reqChangeClassification;
    }

    public String getReqChangeDesc() {
        return reqChangeDesc;
    }

    public void setReqChangeDesc(String reqChangeDesc) {
        this.reqChangeDesc = reqChangeDesc;
    }

    public String getReqChangeEffectivity() {
        return reqChangeEffectivity;
    }

    public void setReqChangeEffectivity(String reqChangeEffectivity) {
        this.reqChangeEffectivity = reqChangeEffectivity;
    }

    public String getReqChangePriority() {
        return reqChangePriority;
    }

    public void setReqChangePriority(String reqChangePriority) {
        this.reqChangePriority = reqChangePriority;
    }

    public String getReqReasonForChange() {
        return reqReasonForChange;
    }

    public void setReqReasonForChange(String reqReasonForChange) {
        this.reqReasonForChange = reqReasonForChange;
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

    public String getOwnerValidate() {
        return ownerValidate;
    }

    public void setOwnerValidate(String ownerValidate) {
        this.ownerValidate = ownerValidate;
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

    public String getSendTaskEmailApproved() {
        return sendTaskEmailApproved;
    }

    public void setSendTaskEmailApproved(String sendTaskEmailApproved) {
        this.sendTaskEmailApproved = sendTaskEmailApproved;
    }

    public String getSendTaskEmailPrior() {
        return sendTaskEmailPrior;
    }

    public void setSendTaskEmailPrior(String sendTaskEmailPrior) {
        this.sendTaskEmailPrior = sendTaskEmailPrior;
    }

    public String getUseEmailForCm() {
        return useEmailForCm;
    }

    public void setUseEmailForCm(String useEmailForCm) {
        this.useEmailForCm = useEmailForCm;
    }

    public String getNotifiTempltTaskCompleted() {
        return notifiTempltTaskCompleted;
    }

    public void setNotifiTempltTaskCompleted(String notifiTempltTaskCompleted) {
        this.notifiTempltTaskCompleted = notifiTempltTaskCompleted;
    }

    public String getNotiTempltAssigned() {
        return notiTempltAssigned;
    }

    public void setNotiTempltAssigned(String notiTempltAssigned) {
        this.notiTempltAssigned = notiTempltAssigned;
    }

    public String getNotifiTempltReassigned() {
        return notifiTempltReassigned;
    }

    public void setNotifiTempltReassigned(String notifiTempltReassigned) {
        this.notifiTempltReassigned = notifiTempltReassigned;
    }

    public String getSendEmailReassigned() {
        return sendEmailReassigned;
    }

    public void setSendEmailReassigned(String sendEmailReassigned) {
        this.sendEmailReassigned = sendEmailReassigned;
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

    public String getUsingCaTrace() {
        return usingCaTrace;
    }

    public void setUsingCaTrace(String usingCaTrace) {
        this.usingCaTrace = usingCaTrace;
    }

    public String getForceChangeDisposition() {
        return forceChangeDisposition;
    }

    public void setForceChangeDisposition(String forceChangeDisposition) {
        this.forceChangeDisposition = forceChangeDisposition;
    }

    public String getValidateAssignedToDueDateWp() {
        return validateAssignedToDueDateWp;
    }

    public void setValidateAssignedToDueDateWp(String validateAssignedToDueDateWp) {
        this.validateAssignedToDueDateWp = validateAssignedToDueDateWp;
    }

    public String getFlowOverSupplier() {
        return flowOverSupplier;
    }

    public void setFlowOverSupplier(String flowOverSupplier) {
        this.flowOverSupplier = flowOverSupplier;
    }

    public String getFlowOverPartNumber() {
        return flowOverPartNumber;
    }

    public void setFlowOverPartNumber(String flowOverPartNumber) {
        this.flowOverPartNumber = flowOverPartNumber;
    }

    public String getFlowOverContract() {
        return flowOverContract;
    }

    public void setFlowOverContract(String flowOverContract) {
        this.flowOverContract = flowOverContract;
    }

    public String getFlowOverProject() {
        return flowOverProject;
    }

    public void setFlowOverProject(String flowOverProject) {
        this.flowOverProject = flowOverProject;
    }

    public String getFlowOverPoNumber() {
        return flowOverPoNumber;
    }

    public void setFlowOverPoNumber(String flowOverPoNumber) {
        this.flowOverPoNumber = flowOverPoNumber;
    }

    public String getFlowOverProductGroup() {
        return flowOverProductGroup;
    }

    public void setFlowOverProductGroup(String flowOverProductGroup) {
        this.flowOverProductGroup = flowOverProductGroup;
    }

    public String getFlowOverProgramCode() {
        return flowOverProgramCode;
    }

    public void setFlowOverProgramCode(String flowOverProgramCode) {
        this.flowOverProgramCode = flowOverProgramCode;
    }

    public String getFlowOverPlanner() {
        return flowOverPlanner;
    }

    public void setFlowOverPlanner(String flowOverPlanner) {
        this.flowOverPlanner = flowOverPlanner;
    }

    public String getFlowOverCustomer() {
        return flowOverCustomer;
    }

    public void setFlowOverCustomer(String flowOverCustomer) {
        this.flowOverCustomer = flowOverCustomer;
    }

    public String getFlowOverProductSubGroup() {
        return flowOverProductSubGroup;
    }

    public void setFlowOverProductSubGroup(String flowOverProductSubGroup) {
        this.flowOverProductSubGroup = flowOverProductSubGroup;
    }

    public String getFlowOverManufacturerPartNumber() {
        return flowOverManufacturerPartNumber;
    }

    public void setFlowOverManufacturerPartNumber(String flowOverManufacturerPartNumber) {
        this.flowOverManufacturerPartNumber = flowOverManufacturerPartNumber;
    }

    public String getFlowOverPartCriticality() {
        return flowOverPartCriticality;
    }

    public void setFlowOverPartCriticality(String flowOverPartCriticality) {
        this.flowOverPartCriticality = flowOverPartCriticality;
    }

    public String getFlowOverSalesOrderNumber() {
        return flowOverSalesOrderNumber;
    }

    public void setFlowOverSalesOrderNumber(String flowOverSalesOrderNumber) {
        this.flowOverSalesOrderNumber = flowOverSalesOrderNumber;
    }

    public String getFlowOverSalesOrderLineNumber() {
        return flowOverSalesOrderLineNumber;
    }

    public void setFlowOverSalesOrderLineNumber(String flowOverSalesOrderLineNumber) {
        this.flowOverSalesOrderLineNumber = flowOverSalesOrderLineNumber;
    }

    public String getFlowOverSiteCode() {
        return flowOverSiteCode;
    }

    public void setFlowOverSiteCode(String flowOverSiteCode) {
        this.flowOverSiteCode = flowOverSiteCode;
    }

    public String getFlowOverBuyer() {
        return flowOverBuyer;
    }

    public void setFlowOverBuyer(String flowOverBuyer) {
        this.flowOverBuyer = flowOverBuyer;
    }

    public String getFlowOverPriority() {
        return flowOverPriority;
    }

    public void setFlowOverPriority(String flowOverPriority) {
        this.flowOverPriority = flowOverPriority;
    }

    public String getFlowOverReleaseNumber() {
        return flowOverReleaseNumber;
    }

    public void setFlowOverReleaseNumber(String flowOverReleaseNumber) {
        this.flowOverReleaseNumber = flowOverReleaseNumber;
    }

    public String getFlowOverPartRevision() {
        return flowOverPartRevision;
    }

    public void setFlowOverPartRevision(String flowOverPartRevision) {
        this.flowOverPartRevision = flowOverPartRevision;
    }

    public String getFlowOverCommodityCode() {
        return flowOverCommodityCode;
    }

    public void setFlowOverCommodityCode(String flowOverCommodityCode) {
        this.flowOverCommodityCode = flowOverCommodityCode;
    }

    public String getFlowOverSummary() {
        return flowOverSummary;
    }

    public void setFlowOverSummary(String flowOverSummary) {
        this.flowOverSummary = flowOverSummary;
    }

    public String getFlowOverEndUsePartModelNumber() {
        return flowOverEndUsePartModelNumber;
    }

    public void setFlowOverEndUsePartModelNumber(String flowOverEndUsePartModelNumber) {
        this.flowOverEndUsePartModelNumber = flowOverEndUsePartModelNumber;
    }

    public String getFlowOverPartDescription() {
        return flowOverPartDescription;
    }

    public void setFlowOverPartDescription(String flowOverPartDescription) {
        this.flowOverPartDescription = flowOverPartDescription;
    }

    public String getFlowOverPoLineNumber() {
        return flowOverPoLineNumber;
    }

    public void setFlowOverPoLineNumber(String flowOverPoLineNumber) {
        this.flowOverPoLineNumber = flowOverPoLineNumber;
    }

    public String getFlowOverChangeDescription() {
        return flowOverChangeDescription;
    }

    public void setFlowOverChangeDescription(String flowOverChangeDescription) {
        this.flowOverChangeDescription = flowOverChangeDescription;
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