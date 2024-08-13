package com.tiptech.tipqadatamodel.dto;

public class TipPopupRequestDTO extends BaseRequestDTO {

    private long popupId;
    private String letter;
    private long moduleSn;
    private String moduleName;
    private Boolean fromAuditTrail;

    private Boolean fromReport;

    public TipPopupRequestDTO() {
    }

    public TipPopupRequestDTO(long popupId, long moduleSn, Boolean fromReport) {
        this.popupId = popupId;
        this.moduleSn = moduleSn;
        this.fromReport = fromReport;
    }

    public String getLetter() {
        return letter;
    }

    public void setLetter(String letter) {
        this.letter = letter;
    }

    public long getModuleSn() {
        return moduleSn;
    }

    public void setModuleSn(long moduleSn) {
        this.moduleSn = moduleSn;
    }

    public String getModuleName() {
        return moduleName;
    }

    public void setModuleName(String moduleName) {
        this.moduleName = moduleName;
    }

    public Boolean getFromAuditTrail() {
        return fromAuditTrail;
    }

    public void setFromAuditTrail(Boolean fromAuditTrail) {
        this.fromAuditTrail = fromAuditTrail;
    }

    public long getPopupId() {
        return popupId;
    }

    public void setPopupId(long popupId) {
        this.popupId = popupId;
    }

    public Boolean getFromReport() {
        return fromReport;
    }

    public void setFromReport(Boolean fromReport) {
        this.fromReport = fromReport;
    }
}
