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
@Table(name = "CA_CONCLUSION_POPUP")
public class CaConclusionPopup extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CA_CONCLUSION_POPUP_PK")
    private long caConclusionPopupPk;
    @Column(name = "CASN", nullable = false)
    private long casn;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "COMMENTS_MTSN")
    private Long commentsMtsn;
    @Column(name = "ATTACHMENT_GRP", nullable = false)
    private long attachmentGrp;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "VALIDATION_REQUIRED", length = 6)
    private String validationRequired;
    @Column(name = "VERIFIED", length = 6)
    private String verified;
    @Column(name = "CA_EFFECTIVITY_REQUIRED", length = 6)
    private String caEffectivityRequired;
    @Column(name = "ADVERSE_EFFECT_ON_DEVICE", length = 6)
    private String adverseEffectOnDevice;

    //non-DB field
    @Transient
    private String commentsText;
    @Transient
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