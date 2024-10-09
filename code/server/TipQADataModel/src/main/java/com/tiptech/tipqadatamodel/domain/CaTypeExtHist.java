// LINT_TAG C04A620F62153DCB230F871F3779922B0D10969DC15C251A77D5F41A14C29AC
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

/**
 *
 * @author Ashfaqul
 */

public class CaTypeExtHist {
    private long caTypeHistPk;
    private String businessUnit;
    private String typeCode;
    private String useEmailForCa;
    private String notiTempltWarnUser;
    private String notiTempltReassigned;
    private String notiTempltEscalation;
    private long typeRev;
    private String reqTaskActionDueDate;
    private String statusForTaskEmail;
    private String sendTaskEmailAssigned;
    private String sendTaskEmailApproved;
    private String sendTaskEmailPrior;
    private String notiTempltAssigned;
    private String ownerValidate;
    private Long dfltEffectivenessDays;
    private String useDateEffectivenessDue;
    private String reqApprRejectComment;
    private String reqApprRejectReason;
    private String editOwnerWoReverse;
    private String forceActionDueDate;
    @JsonIgnore
    private CaTypeHist caTypeHist;
    private String discrepancyDesc;
    private String discrepancyDescTable;
    private String followUpDesc;
    private String followUpDescTable;
    private String tabOptForContainmentAction;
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
