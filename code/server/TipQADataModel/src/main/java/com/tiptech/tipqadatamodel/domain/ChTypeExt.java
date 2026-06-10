// LINT_TAG D381E284FE6AE47C7A95DDA20FF9D5E9EE555FE2209F736136C6027397F523D9

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;


public class ChTypeExt{
    private long chTypePk;
    private String businessUnit;
    private String typeCode;
    private String useEmailForCh;
    private String notiTempltEscalation;
    private String notiTempltWarnUser;
    private String notiTempltReassigned;
    private long typeRev;
    private String allowAssociationExistingCa;
    private String reqApprRejectReason;
    private String reqApprRejectComment;

    @JsonIgnore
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
