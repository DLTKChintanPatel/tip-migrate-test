// LINT_TAG D381E284FE6AE47C7A95DDA20FF9D5E9EE555FE2209F736136C6027397F523D9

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
@Table(name = "CH_TYPE_EXT")
public class ChTypeExt{
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CH_TYPE_PK")
    private long chTypePk;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "TYPE_CODE", nullable = false, length = 2)
    private String typeCode;
    @Column(name = "USE_EMAIL_FOR_CH", length = 1)
    private String useEmailForCh;
    @Column(name = "NOTI_TEMPLT_ESCALATION", length = 100)
    private String notiTempltEscalation;
    @Column(name = "NOTI_TEMPLT_WARN_USER", length = 100)
    private String notiTempltWarnUser;
    @Column(name = "NOTI_TEMPLT_REASSIGNED", length = 100)
    private String notiTempltReassigned;
    @Column(name = "TYPE_REV", nullable = false)
    private long typeRev;
    @Column(name = "ALLOW_ASSOCIATION_EXISTING_CA", length = 1)
    private String allowAssociationExistingCa;
    @Column(name = "REQ_APPR_REJECT_REASON", nullable = false, length = 1)
    private String reqApprRejectReason;
    @Column(name = "REQ_APPR_REJECT_COMMENT", nullable = false, length = 1)
    private String reqApprRejectComment;

    @JsonIgnore
    @Transient
    private ChType chType;

    public ChTypeExt() {
        this.reqApprRejectReason = "N";
        this.reqApprRejectComment = "N";
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public ChType getChType() {
        return chType;
    }

    public void setChType(ChType chType) {
        this.chType = chType;
    }

    public long getChTypePk() {
        return chTypePk;
    }

    public void setChTypePk(long chTypePk) {
        this.chTypePk = chTypePk;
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

    public String getUseEmailForCh() {
        return useEmailForCh;
    }

    public void setUseEmailForCh(String useEmailForCh) {
        this.useEmailForCh = useEmailForCh;
    }

    public String getNotiTempltEscalation() {
        return notiTempltEscalation;
    }

    public void setNotiTempltEscalation(String notiTempltEscalation) {
        this.notiTempltEscalation = notiTempltEscalation;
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

    public String getAllowAssociationExistingCa() {
        return allowAssociationExistingCa;
    }

    public void setAllowAssociationExistingCa(String allowAssociationExistingCa) {
        this.allowAssociationExistingCa = allowAssociationExistingCa;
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