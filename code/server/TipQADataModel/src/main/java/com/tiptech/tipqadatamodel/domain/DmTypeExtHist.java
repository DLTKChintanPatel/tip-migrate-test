// LINT_TAG 2B4E5D2349A6F0579FBF4E07A7283586F7D81992FC4E4D79D003DAB7F214E271

package com.tiptech.tipqadatamodel.domain;


import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "DM_TYPE_EXT_HIST")
public class DmTypeExtHist extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "DM_TYPE_HIST_PK")
    private long dmTypeHistPk;
    @Column(name = "DM_TYPE_PK", nullable = false)
    private long dmTypePk;
    @Column(name = "TYPE_REV", nullable = false)
    private long typeRev;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "DM_TYPE_CODE", nullable = false, length = 30)
    private String dmTypeCode;
    @Column(name = "USE_EMAIL_FOR_DM", length = 1)
    private String useEmailForDm;
    @Column(name = "NOTI_TEMPLT_WARN_USER", length = 100)
    private String notiTempltWarnUser;
    @Column(name = "NOTI_TEMPLT_REASSIGNED", length = 100)
    private String notiTempltReassigned;
    @Column(name = "NOTI_TEMPLT_ESCALATION", length = 100)
    private String notiTempltEscalation;
    @Column(name = "REQUIRE_COMPLETE_CM", nullable = false, length = 1)
    private String requireCompleteCm;
    @Column(name = "PROGRAM_VALIDATE", nullable = false, length = 1)
    private String programValidate;
    @Column(name = "REQ_APPR_REJECT_REASON", nullable = false, length = 1)
    private String reqApprRejectReason;
    @Column(name = "REQ_APPR_REJECT_COMMENT", nullable = false, length = 1)
    private String reqApprRejectComment;

    // one-to-one
    @JsonIgnore
    @Transient
    private DmTypeHist dmTypeHist;


    public DmTypeExtHist() {
        this.notiTempltWarnUser = "Default DM Escalation Template";
        this.notiTempltEscalation = "Default DM Escalation Template";
        this.notiTempltReassigned = "Default DM Notification Template";
        this.reqApprRejectReason = "N";
        this.reqApprRejectComment = "N";
    }

    public long getDmTypeHistPk() {
        return dmTypeHistPk;
    }

    public void setDmTypeHistPk(long dmTypeHistPk) {
        this.dmTypeHistPk = dmTypeHistPk;
    }

    public long getDmTypePk() {
        return dmTypePk;
    }

    public void setDmTypePk(long dmTypePk) {
        this.dmTypePk = dmTypePk;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getDmTypeCode() {
        return dmTypeCode;
    }

    public void setDmTypeCode(String dmTypeCode) {
        this.dmTypeCode = dmTypeCode;
    }

    public String getUseEmailForDm() {
        return useEmailForDm;
    }

    public void setUseEmailForDm(String useEmailForDm) {
        this.useEmailForDm = useEmailForDm;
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

    public DmTypeHist getDmTypeHist() {
        return dmTypeHist;
    }

    public void setDmTypeHist(DmTypeHist dmTypeHist) {
        this.dmTypeHist = dmTypeHist;
    }

    public String getRequireCompleteCm() {
        return requireCompleteCm;
    }

    public void setRequireCompleteCm(String requireCompleteCm) {
        this.requireCompleteCm = requireCompleteCm;
    }

    public String getProgramValidate() {
        return programValidate;
    }

    public void setProgramValidate(String programValidate) {
        this.programValidate = programValidate;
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
}