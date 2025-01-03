package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class CaConclusionPopup extends DomainBase {
    private long caConclusionPopupPk;
    private long casn;
    private String businessUnit;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private Long commentsMtsn;
    private long attachmentGrp;
    private long revision;
    private String validationRequired;
    private String verified;
    private String caEffectivityRequired;
    private String adverseEffectOnDevice;

    //non-DB field
    private String commentsText;
    private String isCommentsRevised;

    public CaConclusionPopup() {}

    public long getCaConclusionPopupPk() {
        return caConclusionPopupPk;
    }

    public void setCaConclusionPopupPk(long caConclusionPopupPk) {
        this.caConclusionPopupPk = caConclusionPopupPk;
    }

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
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

    public Long getRevision() {
        if(revision == 0) {
            return null;
        }
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getValidationRequired() {
        return validationRequired;
    }

    public void setValidationRequired(String validationRequired) {
        this.validationRequired = validationRequired;
    }

    public String getVerified() {
        return verified;
    }

    public void setVerified(String verified) {
        this.verified = verified;
    }

    public String getCaEffectivityRequired() {
        return caEffectivityRequired;
    }

    public void setCaEffectivityRequired(String caEffectivityRequired) {
        this.caEffectivityRequired = caEffectivityRequired;
    }

    public String getAdverseEffectOnDevice() {
        return adverseEffectOnDevice;
    }

    public void setAdverseEffectOnDevice(String adverseEffectOnDevice) {
        this.adverseEffectOnDevice = adverseEffectOnDevice;
    }

    public String getCommentsText() {
        return commentsText;
    }

    public void setCommentsText(String commentsText) {
        this.commentsText = commentsText;
    }

    public String getIsCommentsRevised() {
        return isCommentsRevised;
    }

    public void setIsCommentsRevised(String isCommentsRevised) {
        this.isCommentsRevised = isCommentsRevised;
    }
}