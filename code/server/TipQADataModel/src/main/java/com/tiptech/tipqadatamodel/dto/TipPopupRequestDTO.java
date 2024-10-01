package com.tiptech.tipqadatamodel.dto;

public class TipPopupRequestDTO extends BaseRequestDTO {

    private long popupId;
    private String letter;
    private long moduleSn;
    private String moduleName;
    private Boolean fromAuditTrail;
    private boolean fromReport;
    private Long lineNumber;
    private boolean isCheckingMustComplete;

    public TipPopupRequestDTO() {
    }

    public TipPopupRequestDTO(long popupId, long moduleSn, String letter, Boolean fromReport) {
        this.popupId = popupId;
        this.moduleSn = moduleSn;
        this.letter = letter;
        this.fromReport = fromReport;
    }

    public TipPopupRequestDTO(long popupId, long moduleSn, String letter, Boolean fromReport, Long lineNumber) {
        this.popupId = popupId;
        this.moduleSn = moduleSn;
        this.letter = letter;
        this.fromReport = fromReport;
        this.lineNumber = lineNumber;
    }

    public TipPopupRequestDTO(long popupId, long moduleSn, String letter, Boolean fromReport, String businessUnit) {
        this.popupId = popupId;
        this.moduleSn = moduleSn;
        this.letter = letter;
        this.fromReport = fromReport;
        this.lineNumber = lineNumber;
        super.setBusinessUnit(businessUnit);
    }

    public TipPopupRequestDTO(long popupId, long moduleSn, String letter, Boolean fromReport, String businessUnit, long lineNumber) {
        this.popupId = popupId;
        this.moduleSn = moduleSn;
        this.letter = letter;
        this.fromReport = fromReport;
        this.lineNumber = lineNumber;
        super.setBusinessUnit(businessUnit);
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

    public boolean isFromReport() {
        return fromReport;
    }

    public void setFromReport(boolean fromReport) {
        this.fromReport = fromReport;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public boolean isCheckingMustComplete() {
        return isCheckingMustComplete;
    }

    public void setCheckingMustComplete(boolean checkingMustComplete) {
        isCheckingMustComplete = checkingMustComplete;
    }
}
