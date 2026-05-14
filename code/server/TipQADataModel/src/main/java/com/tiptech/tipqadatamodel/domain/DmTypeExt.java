// LINT_TAG 2E6B69FA84B9FE300BC5E6AC52BF7BA61CEA715E61DE92545B42D55D2B9128FF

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
 * @author Muntasir
 */

@Entity
@Table(name = "DM_TYPE_EXT")
public class DmTypeExt extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "DM_TYPE_PK")
    private long dmTypePk;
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

    @JsonIgnore
    @Transient
    private DmType dmType;

    public DmTypeExt() {
        this.notiTempltWarnUser = "Default DM Escalation Template";
        this.notiTempltEscalation = "Default DM Escalation Template";
        this.notiTempltReassigned = "Default DM Notification Template";
        this.reqApprRejectReason = "N";
        this.reqApprRejectComment = "N";
    }

    public long getDmTypePk() {
        return dmTypePk;
    }

    public void setDmTypePk(long dmTypePk) {
        this.dmTypePk = dmTypePk;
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

    public String getRequireCompleteCm() {
        return requireCompleteCm;
    }

    public void setRequireCompleteCm(String requireCompleteCm) {
        this.requireCompleteCm = requireCompleteCm;
    }

    public DmType getDmType() {
        return dmType;
    }

    public void setDmType(DmType dmType) {
        this.dmType = dmType;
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