// LINT_TAG 113FAA31434A9291BF08493FD95A2A2C4A4B9D5644C8512E23B8AF0D30B92FE6
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

/**
 *
 * @author Selva
 */

public class RskTypeExtHist {
    private long rskTypeHistPk;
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
    @JsonIgnore
    private RskTypeHist rskTypeHist;
    private String discrepancyDesc;
    private String discrepancyDescTable;
    private String followUpDesc;
    private String followUpDescTable;

    public long getRskTypeHistPk() {
        return rskTypeHistPk;
    }

    public void setRskTypeHistPk(long rskTypeHistPk) {
        this.rskTypeHistPk = rskTypeHistPk;
    }

    public RskTypeHist getRskTypeHist() {
        return rskTypeHist;
    }

    public void setRskTypeHist(RskTypeHist rskTypeHist) {
        this.rskTypeHist = rskTypeHist;
    }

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

    public RskTypeExtHist() {
        this.notiTempltWarnUser = "Default RSK Escalation Template";
        this.notiTempltEscalation = "Default RSK Escalation Template";
        this.notiTempltReassigned = "Default RSK Notification Template";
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
}
