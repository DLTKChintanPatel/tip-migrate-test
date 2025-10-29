package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.interfaces.PopupReportData;

import java.util.List;

public class CaConclusionPopupReportDTO implements PopupReportData {
    private String whoModified;
    private String dateModified;
    private long revision;
    private String validationRequired;
    private String verified;
    private String caEffectivityRequired;
    private String adverseEffectOnDevice;
    private List<MemoTextForReportDTO> commentsContent;

    public CaConclusionPopupReportDTO() {}

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getDateModified() {
        return dateModified;
    }

    public void setDateModified(String dateModified) {
        this.dateModified = dateModified;
    }

    public long getRevision() {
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

    public List<MemoTextForReportDTO> getCommentsContent() {
        return commentsContent;
    }

    public void setCommentsContent(List<MemoTextForReportDTO> commentsContent) {
        this.commentsContent = commentsContent;
    }
}