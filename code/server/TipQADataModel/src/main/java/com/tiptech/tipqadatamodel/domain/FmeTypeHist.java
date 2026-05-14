// LINT_TAG E40E4426F6E35CA6F6D3BC8EE9A59B68AE28A75A0EB4FC4800750F77189699DD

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
@Table(name = "FME_TYPE_HIST")
public class FmeTypeHist extends DomainBase {
    @Column(name = "FME_TYPE_PK", nullable = false)
    private long fmeTypePk;
    @Column(name = "TYPE", nullable = false, length = 2)
    private String type;
    @Column(name = "TYPE_REV", nullable = false)
    private long typeRev;
    @Column(name = "TYPE_DESC", length = 30)
    private String typeDesc;
    @Column(name = "FME_STYLE", length = 50)
    private String fmeStyle;
//    private String approveAssignmnt;
//    private String waitClsAssignmnt;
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
    @Column(name = "SEND_EMAIL_REASSIGNED", nullable = false, length = 1)
    private String sendEmailReassigned;
    @Column(name = "NOTIFI_TEMPLT_REASSIGNED", length = 100)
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
    @Column(name = "NOTIFI_TEMPLT_WARN_USER", length = 100)
    private String notifiTempltWarnUser;
    @Column(name = "NOTIFI_TEMPLT_ESCALATION", length = 100)
    private String notifiTempltEscalation;
    @Column(name = "REQ_TASK_ACTION_DUE_DATE", nullable = false, length = 1)
    private String reqTaskActionDueDate;
    @Column(name = "SEND_TASK_EMAIL_ASSIGNED", nullable = false, length = 1)
    private String sendTaskEmailAssigned;
    @Column(name = "NOTI_TEMPLT_ASSIGNED", length = 100)
    private String notiTempltAssigned;
    @Column(name = "SEND_TASK_EMAIL_PRIOR", nullable = false, length = 1)
    private String sendTaskEmailPrior;
    @Column(name = "NOTIFI_TEMPLT_TASK_COMPLETED", length = 100)
    private String notifiTempltTaskCompleted;
    @Column(name = "COMMENTS_MTSN")
    private Long commentsMtsn;
    @Column(name = "ATTACHMENT_GRP", nullable = false)
    private long attachmentGrp;
    @Column(name = "FORCE_FME_SUMMARY", nullable = false, length = 1)
    private String forceFmeSummary;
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
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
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
    @Column(name = "USE_EMAIL_FOR_FME", nullable = false, length = 1)
    private String useEmailForFme;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "FME_TYPE_HIST_PK")
    private long fmeTypeHistPk;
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
    @Column(name = "SPECIFIED_RPN", nullable = false)
    private Long specifiedRpn;
    @Column(name = "REQ_ALL_LINKED_CA_CLS", nullable = false, length = 1)
    private String reqAllLinkedCaCls;
    @Column(name = "ALW_TASK_PLAN_COMPLETE_WO_CA", nullable = false, length = 1)
    private String alwTaskPlanCompleteWoCa;
    @Column(name = "REQ_CLS_CA_FOR_TASK_PLAN_COMP", nullable = false, length = 1)
    private String reqClsCaForTaskPlanComp;
    @Column(name = "TRANSFER_TEXT_FOR_CA", nullable = false, length = 1)
    private String transferTextForCa;
    @Column(name = "USE_FME_TYPE_TO_CA_TYPE_REL", nullable = false, length = 1)
    private String useFmeTypeToCaTypeRel;
    @Column(name = "DETECTION_CONTROL_VAL", nullable = false, length = 1)
    private String detectionControlVal;
    @Column(name = "PREVENTION_CONTROL_VAL", nullable = false, length = 1)
    private String preventionControlVal;
    @Column(name = "FAILURE_MODE_VAL", nullable = false, length = 1)
    private String failureModeVal;
    @Column(name = "USING_CA_TRACE", nullable = false, length = 1)
    private String usingCaTrace;
    @Column(name = "REQUIRE_COMMENT_ON_DATE_EXTENDED", nullable = false, length = 1)
    private String requireCommentOnDateExtended;
    @Column(name = "CUSTOMER_NAME_VALIDATE", length = 1)
    private String customerNameValidate;
    @Column(name = "LOCK_CUSTOMER_NAME", nullable = false, length = 1)
    private String lockCustomerName;

    public String getFailureModeVal() {
        return failureModeVal;
    }

    public void setFailureModeVal(String failureModeVal) {
        this.failureModeVal = failureModeVal;
    }

    public String getPreventionControlVal() {
        return preventionControlVal;
    }

    public void setPreventionControlVal(String preventionControlVal) {
        this.preventionControlVal = preventionControlVal;
    }

    public String getDetectionControlVal() {
        return detectionControlVal;
    }

    public void setDetectionControlVal(String detectionControlVal) {
        this.detectionControlVal = detectionControlVal;
    }

    public String getUseFmeTypeToCaTypeRel() {
        return useFmeTypeToCaTypeRel;
    }

    public void setUseFmeTypeToCaTypeRel(String useFmeTypeToCaTypeRel) {
        this.useFmeTypeToCaTypeRel = useFmeTypeToCaTypeRel;
    }

    public String getTransferTextForCa() {
        return transferTextForCa;
    }

    public void setTransferTextForCa(String transferTextForCa) {
        this.transferTextForCa = transferTextForCa;
    }

    public String getReqClsCaForTaskPlanComp() {
        return reqClsCaForTaskPlanComp;
    }

    public void setReqClsCaForTaskPlanComp(String reqClsCaForTaskPlanComp) {
        this.reqClsCaForTaskPlanComp = reqClsCaForTaskPlanComp;
    }

    public String getAlwTaskPlanCompleteWoCa() {
        return alwTaskPlanCompleteWoCa;
    }

    public void setAlwTaskPlanCompleteWoCa(String alwTaskPlanCompleteWoCa) {
        this.alwTaskPlanCompleteWoCa = alwTaskPlanCompleteWoCa;
    }

    public String getReqAllLinkedCaCls() {
        return reqAllLinkedCaCls;
    }

    public void setReqAllLinkedCaCls(String reqAllLinkedCaCls) {
        this.reqAllLinkedCaCls = reqAllLinkedCaCls;
    }

    public Long getSpecifiedRpn() {
        return specifiedRpn;
    }

    public void setSpecifiedRpn(Long specifiedRpn) {
        this.specifiedRpn = specifiedRpn;
    }

    public String getLimitTaskPlanComplete() {
        return limitTaskPlanComplete;
    }

    public void setLimitTaskPlanComplete(String limitTaskPlanComplete) {
        this.limitTaskPlanComplete = limitTaskPlanComplete;
    }

    public String getRiskPriorityExtrCaReq() {
        return riskPriorityExtrCaReq;
    }

    public void setRiskPriorityExtrCaReq(String riskPriorityExtrCaReq) {
        this.riskPriorityExtrCaReq = riskPriorityExtrCaReq;
    }

    public String getRiskPriorityHighCaReq() {
        return riskPriorityHighCaReq;
    }

    public void setRiskPriorityHighCaReq(String riskPriorityHighCaReq) {
        this.riskPriorityHighCaReq = riskPriorityHighCaReq;
    }

    public String getRiskPriorityMedCaReq() {
        return riskPriorityMedCaReq;
    }

    public void setRiskPriorityMedCaReq(String riskPriorityMedCaReq) {
        this.riskPriorityMedCaReq = riskPriorityMedCaReq;
    }

    public String getRiskPriorityLowCaReq() {
        return riskPriorityLowCaReq;
    }

    public void setRiskPriorityLowCaReq(String riskPriorityLowCaReq) {
        this.riskPriorityLowCaReq = riskPriorityLowCaReq;
    }

    public String getRiskPriorityExtrColor() {
        return riskPriorityExtrColor;
    }

    public void setRiskPriorityExtrColor(String riskPriorityExtrColor) {
        this.riskPriorityExtrColor = riskPriorityExtrColor;
    }

    public String getRiskPriorityHighColor() {
        return riskPriorityHighColor;
    }

    public void setRiskPriorityHighColor(String riskPriorityHighColor) {
        this.riskPriorityHighColor = riskPriorityHighColor;
    }

    public String getRiskPriorityMedColor() {
        return riskPriorityMedColor;
    }

    public void setRiskPriorityMedColor(String riskPriorityMedColor) {
        this.riskPriorityMedColor = riskPriorityMedColor;
    }

    public String getRiskPriorityLowColor() {
        return riskPriorityLowColor;
    }

    public void setRiskPriorityLowColor(String riskPriorityLowColor) {
        this.riskPriorityLowColor = riskPriorityLowColor;
    }

    public Long getRiskPriorityExtrThres() {
        return riskPriorityExtrThres;
    }

    public void setRiskPriorityExtrThres(Long riskPriorityExtrThres) {
        this.riskPriorityExtrThres = riskPriorityExtrThres;
    }

    public Long getRiskPriorityHighThres() {
        return riskPriorityHighThres;
    }

    public void setRiskPriorityHighThres(Long riskPriorityHighThres) {
        this.riskPriorityHighThres = riskPriorityHighThres;
    }

    public Long getRiskPriorityMedThres() {
        return riskPriorityMedThres;
    }

    public void setRiskPriorityMedThres(Long riskPriorityMedThres) {
        this.riskPriorityMedThres = riskPriorityMedThres;
    }

    public long getFmeTypePk() {
        return fmeTypePk;
    }

    public void setFmeTypePk(long fmeTypePk) {
        this.fmeTypePk = fmeTypePk;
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

    public String getFmeStyle() {
        return fmeStyle;
    }

    public void setFmeStyle(String fmeStyle) {
        this.fmeStyle = fmeStyle;
    }

//    public String getApproveAssignmnt() {
//        return approveAssignmnt;
//    }
//
//    public void setApproveAssignmnt(String approveAssignmnt) {
//        this.approveAssignmnt = approveAssignmnt;
//    }
//
//    public String getWaitClsAssignmnt() {
//        return waitClsAssignmnt;
//    }
//
//    public void setWaitClsAssignmnt(String waitClsAssignmnt) {
//        this.waitClsAssignmnt = waitClsAssignmnt;
//    }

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

    public String getSendEmailReassigned() {
        return sendEmailReassigned;
    }

    public void setSendEmailReassigned(String sendEmailReassigned) {
        this.sendEmailReassigned = sendEmailReassigned;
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

    public String getNotiTempltAssigned() {
        return notiTempltAssigned;
    }

    public void setNotiTempltAssigned(String notiTempltAssigned) {
        this.notiTempltAssigned = notiTempltAssigned;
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

    public String getForceFmeSummary() {
        return forceFmeSummary;
    }

    public void setForceFmeSummary(String forceFmeSummary) {
        this.forceFmeSummary = forceFmeSummary;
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

    public String getUseEmailForFme() {
        return useEmailForFme;
    }

    public void setUseEmailForFme(String useEmailForFme) {
        this.useEmailForFme = useEmailForFme;
    }

    public long getFmeTypeHistPk() {
        return fmeTypeHistPk;
    }

    public void setFmeTypeHistPk(long fmeTypeHistPk) {
        this.fmeTypeHistPk = fmeTypeHistPk;
    }

    public String getUsingCaTrace() {
        return usingCaTrace;
    }

    public void setUsingCaTrace(String usingCaTrace) {
        this.usingCaTrace = usingCaTrace;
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