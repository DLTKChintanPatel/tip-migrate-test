// LINT_TAG C04A620F62153DCB230F871F3779922B0D10969DC15C251A77D5F41A14C29AC
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author Ashfaqul
 */

@Entity
@Table(name = "CA_TYPE_EXT_HIST")
public class CaTypeExtHist {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CA_TYPE_HIST_PK")
    private long caTypeHistPk;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "TYPE_CODE", nullable = false, length = 2)
    private String typeCode;
    @Column(name = "USE_EMAIL_FOR_CA", length = 1)
    private String useEmailForCa;
    @Column(name = "NOTI_TEMPLT_WARN_USER", length = 100)
    private String notiTempltWarnUser;
    @Column(name = "NOTI_TEMPLT_REASSIGNED", length = 100)
    private String notiTempltReassigned;
    @Column(name = "NOTI_TEMPLT_ESCALATION", length = 100)
    private String notiTempltEscalation;
    @Column(name = "TYPE_REV", nullable = false)
    private long typeRev;
    @Column(name = "REQ_TASK_ACTION_DUE_DATE", nullable = false, length = 1)
    private String reqTaskActionDueDate;
    @Column(name = "STATUS_FOR_TASK_EMAIL", nullable = false, length = 1)
    private String statusForTaskEmail;
    @Column(name = "SEND_TASK_EMAIL_ASSIGNED", nullable = false, length = 1)
    private String sendTaskEmailAssigned;
    @Column(name = "SEND_TASK_EMAIL_APPROVED", nullable = false, length = 1)
    private String sendTaskEmailApproved;
    @Column(name = "SEND_TASK_EMAIL_PRIOR", nullable = false, length = 1)
    private String sendTaskEmailPrior;
    @Column(name = "NOTI_TEMPLT_ASSIGNED", length = 100)
    private String notiTempltAssigned;
    @Column(name = "OWNER_VALIDATE", nullable = false, length = 1)
    private String ownerValidate;
    @Column(name = "DFLT_EFFECTIVENESS_DAYS")
    private Long dfltEffectivenessDays;
    @Column(name = "USE_DATE_EFFECTIVENSS_DUE", length = 1)
    private String useDateEffectivenessDue;
    @Column(name = "REQ_APPR_REJECT_COMMENT", length = 1)
    private String reqApprRejectComment;
    @Column(name = "REQ_APPR_REJECT_REASON", length = 1)
    private String reqApprRejectReason;
    @Column(name = "EDIT_OWNER_WO_REVERSE", nullable = false, length = 1)
    private String editOwnerWoReverse;
    @Column(name = "FORCE_ACTION_DUE_DATE", nullable = false, length = 1)
    private String forceActionDueDate;
    @JsonIgnore
    @Transient
    private CaTypeHist caTypeHist;
    @Column(name = "DISCREPANCY_DESC", length = 40)
    private String discrepancyDesc;
    @Column(name = "DISCREPANCY_DESC_TABLE", length = 40)
    private String discrepancyDescTable;
    @Column(name = "FOLLOW_UP_DESC", length = 40)
    private String followUpDesc;
    @Column(name = "FOLLOW_UP_DESC_TABLE", length = 40)
    private String followUpDescTable;
    @Column(name = "TAB_OPT_FOR_CONTAINMENT_ACTION", nullable = false, length = 1)
    private String tabOptForContainmentAction;
    @Transient
    private String requireCommentOnDateExtended;

    public String getReqApprRejectReason() {
        return reqApprRejectReason;
    }

    public void setReqApprRejectReason(String reqApprRejectReason) {
        this.reqApprRejectReason = reqApprRejectReason;
    }

    public String getReqApprRejectComment() {
        return reqApprRejectComment;
    }

    public void setReqApprRejectComment(String reqApprRejectComment) {
        this.reqApprRejectComment = reqApprRejectComment;
    }

    public CaTypeExtHist() {
        this.notiTempltWarnUser = "Default CA Escalation Template";
        this.notiTempltEscalation = "Default CA Escalation Template";
        this.notiTempltReassigned = "Default CA Notification Template";
        this.notiTempltAssigned = "Default CA Escalation Template";
        this.reqTaskActionDueDate = "F";
        this.statusForTaskEmail = "P";
        this.sendTaskEmailAssigned = "T";
        this.sendTaskEmailApproved = "F";
        this.sendTaskEmailPrior = "F";
        this.ownerValidate = "O";
        this.reqApprRejectComment = "N";
        this.reqApprRejectReason = "N";
        this.editOwnerWoReverse = "F";
        this.forceActionDueDate = "F";
        this.useEmailForCa = "T";
    }

    public CaTypeExtHist(CaTypeHist caTypeHist) {
        this();
        this.setCaTypeHistPk(caTypeHist.getCaTypeHistPk());
        this.setTypeCode(caTypeHist.getType());
        this.setTypeRev(caTypeHist.getTypeRev());
        this.setBusinessUnit(caTypeHist.getBusinessUnit());
        this.setCaTypeHist(caTypeHist);
    }

    public String getUseDateEffectivenessDue() {
        return useDateEffectivenessDue;
    }

    public void setUseDateEffectivenessDue(String useDateEffectivenessDue) {
        this.useDateEffectivenessDue = useDateEffectivenessDue;
    }

    public Long getDfltEffectivenessDays() {
        return dfltEffectivenessDays;
    }

    public void setDfltEffectivenessDays(Long dfltEffectivenessDays) {
        this.dfltEffectivenessDays = dfltEffectivenessDays;
    }

    public long getCaTypeHistPk() {
        return caTypeHistPk;
    }

    public void setCaTypeHistPk(long caTypeHistPk) {
        this.caTypeHistPk = caTypeHistPk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getTypeCode() {
        return typeCode;
    }

    public void setTypeCode(String typeCode) {
        this.typeCode = typeCode;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public String getUseEmailForCa() {
        return useEmailForCa;
    }

    public void setUseEmailForCa(String useEmailForCa) {
        this.useEmailForCa = useEmailForCa;
    }

    public String getNotiTempltWarnUser() {
        return notiTempltWarnUser;
    }

    public void setNotiTempltWarnUser(String notiTempltWarnUser) {
        this.notiTempltWarnUser = notiTempltWarnUser;
    }

    public String getNotiTempltReassigned() {
        return notiTempltReassigned;
    }

    public void setNotiTempltReassigned(String notiTempltReassigned) {
        this.notiTempltReassigned = notiTempltReassigned;
    }

    public String getNotiTempltEscalation() {
        return notiTempltEscalation;
    }

    public void setNotiTempltEscalation(String notiTempltEscalation) {
        this.notiTempltEscalation = notiTempltEscalation;
    }

    public CaTypeHist getCaTypeHist() {
        return caTypeHist;
    }

    public void setCaTypeHist(CaTypeHist caTypeHist) {
        this.caTypeHist = caTypeHist;
    }

    public String getReqTaskActionDueDate() {
        return reqTaskActionDueDate;
    }

    public void setReqTaskActionDueDate(String reqTaskActionDueDate) {
        this.reqTaskActionDueDate = reqTaskActionDueDate;
    }

    public String getStatusForTaskEmail() {
        return statusForTaskEmail;
    }

    public void setStatusForTaskEmail(String statusForTaskEmail) {
        this.statusForTaskEmail = statusForTaskEmail;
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

    public String getNotiTempltAssigned() {
        return notiTempltAssigned;
    }

    public void setNotiTempltAssigned(String notiTempltAssigned) {
        this.notiTempltAssigned = notiTempltAssigned;
    }

    public String getOwnerValidate() {
        return ownerValidate;
    }

    public void setOwnerValidate(String ownerValidate) {
        this.ownerValidate = ownerValidate;
    }

    public String getEditOwnerWoReverse() {
        return editOwnerWoReverse;
    }

    public void setEditOwnerWoReverse(String editOwnerWoReverse) {
        this.editOwnerWoReverse = editOwnerWoReverse;
    }

    public String getDiscrepancyDesc() {
        return discrepancyDesc;
    }

    public void setDiscrepancyDesc(String discrepancyDesc) {
        this.discrepancyDesc = discrepancyDesc;
    }

    public String getDiscrepancyDescTable() {
        return discrepancyDescTable;
    }

    public void setDiscrepancyDescTable(String discrepancyDescTable) {
        this.discrepancyDescTable = discrepancyDescTable;
    }

    public String getFollowUpDesc() {
        return followUpDesc;
    }

    public void setFollowUpDesc(String followUpDesc) {
        this.followUpDesc = followUpDesc;
    }

    public String getFollowUpDescTable() {
        return followUpDescTable;
    }

    public void setFollowUpDescTable(String followUpDescTable) {
        this.followUpDescTable = followUpDescTable;
    }

    public String getForceActionDueDate() {
        return forceActionDueDate;
    }

    public void setForceActionDueDate(String forceActionDueDate) {
        this.forceActionDueDate = forceActionDueDate;
    }

    public String getTabOptForContainmentAction() {
        return tabOptForContainmentAction;
    }

    public void setTabOptForContainmentAction(String tabOptForContainmentAction) {
        this.tabOptForContainmentAction = tabOptForContainmentAction;
    }

    public String getRequireCommentOnDateExtended() {
        return requireCommentOnDateExtended;
    }

    public void setRequireCommentOnDateExtended(String requireCommentOnDateExtended) {
        this.requireCommentOnDateExtended = requireCommentOnDateExtended;
    }
}